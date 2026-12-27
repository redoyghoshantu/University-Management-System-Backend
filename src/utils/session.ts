import prisma from "../config/db.js";


export const isLoggedOut = async (userId: string, issuedAt = 0) => {
  const lastLogout = await prisma.auditLog.findFirst({
    where: { userId, action: "LOGOUT" },
    orderBy: { createdAt: "desc" },
  });
  return !!lastLogout && issuedAt <= Math.floor(lastLogout.createdAt.getTime() / 1000);
};