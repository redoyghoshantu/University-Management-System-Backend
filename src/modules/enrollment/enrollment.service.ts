import prisma from "../../config/db.js";
import stripe from "../../utils/stripe.js";
import AppError from "../../utils/AppError.js";

const createEnrollment = async (studentId: string, offeringId: string) => {
  return prisma.$transaction(async (tx) => {
    
    await tx.$queryRaw`SELECT id FROM "CourseOffering" WHERE id = ${offeringId} FOR UPDATE`;

    const offering = await tx.courseOffering.findFirst({
      where: { id: offeringId, deletedAt: null },
    });
    if (!offering) throw new AppError(404, "Course offering not found");

    const existing = await tx.enrollment.findUnique({
      where: { studentId_offeringId: { studentId, offeringId } },
    });
    if (existing && existing.status !== "CANCELLED") {
      throw new AppError(409, "You are already enrolled in this course offering");
    }

    const currentCount = await tx.enrollment.count({
      where: { offeringId, deletedAt: null, status: { in: ["PENDING", "CONFIRMED"] } },
    });
    if (currentCount >= offering.capacity) {
      throw new AppError(400, "This course offering is full");
    }

    if (existing) {
      return tx.enrollment.update({
        where: { id: existing.id },
        data: { status: "PENDING", paymentStatus: "PENDING" },
      });
    }
    return tx.enrollment.create({ data: { studentId, offeringId } });
  });
};

const getMyEnrollments = async (studentId: string) => {
  return prisma.enrollment.findMany({
    where: { studentId, deletedAt: null },
    include: {
      offering: {
        include: { course: true, semester: true, faculty: { select: { name: true } } },
      },
    },
  });
};

const getSingleEnrollment = async (id: string, user: { id: string; role: string }) => {
  const enrollment = await prisma.enrollment.findFirst({
    where: { id, deletedAt: null },
    include: { offering: { include: { course: true, semester: true } }, student: { select: { name: true, email: true } } },
  });
  if (!enrollment) throw new AppError(404, "Enrollment not found");

  const allowed =
    user.role === "ADMIN" ||
    enrollment.studentId === user.id ||
    enrollment.offering.facultyId === user.id;
  if (!allowed) throw new AppError(403, "You do not have permission to view this enrollment");

  return enrollment;
};

const cancelEnrollment = async (id: string, studentId: string) => {
  const enrollment = await prisma.enrollment.findFirst({ where: { id, studentId, deletedAt: null } });
  if (!enrollment) throw new AppError(404, "Enrollment not found");
  if (enrollment.paymentStatus === "PAID") {
    throw new AppError(400, "Cannot cancel a paid enrollment");
  }
  
  const pending = await prisma.payment.findMany({ where: { enrollmentId: id, status: "PENDING" } });
  for (const payment of pending) {
    if (payment.stripeSessionId) {
      await stripe.checkout.sessions.expire(payment.stripeSessionId).catch(() => {});
    }
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "FAILED" } });
  }

  return prisma.enrollment.update({ where: { id }, data: { status: "CANCELLED" } });
};

export const EnrollmentServices = {
  createEnrollment, getMyEnrollments, getSingleEnrollment, cancelEnrollment,
};