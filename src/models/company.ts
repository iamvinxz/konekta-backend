import type { UserCompany } from "@/lib/global.dto.js";
import { prisma } from "@/lib/prisma.js";

export const findUserCompanyModel = async ({
  companyId,
  employerId,
}: UserCompany) => {
  return await prisma.company.findUnique({
    where: { id: companyId, employerId },
  });
};
