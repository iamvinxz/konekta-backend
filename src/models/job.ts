import { prisma } from "@/lib/prisma.js";
import type {
  CreateJobDTO,
  editJobModelParams,
  JobQueryParams,
} from "@/lib/global.dto.js";

export const findJobModel = async ({
  employmentType,
  status,
}: JobQueryParams) => {
  return await prisma.job.findMany({ where: { status, employmentType } });
};

export const findJobByIdModel = async (jobId: string) => {
  return await prisma.job.findUnique({
    where: { id: jobId },
    include: { company: true },
  });
};

export const findJobPerCompanyModel = async (companyId: string) => {
  return await prisma.job.findMany({ where: { companyId } });
};

export const createJobModel = async (job: CreateJobDTO) => {
  return await prisma.job.create({
    data: {
      ...job,
      status: "open",
    },
  });
};

export const deleteJobModel = async (jobId: string) => {
  return await prisma.job.delete({ where: { id: jobId } });
};

export const editJobModel = async ({ jobId, jobData }: editJobModelParams) => {
  return await prisma.job.update({ where: { id: jobId }, data: jobData });
};
