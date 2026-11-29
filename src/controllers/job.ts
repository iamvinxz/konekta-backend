import type { EmploymentType, JobStatus } from "@/generated/prisma/enums.js";
import type {
  ApiResponseDTO,
  CreateJobDTO,
  JobDTO,
  EditJobDTO,
} from "@/lib/global.dto.js";
import { findUserCompanyModel } from "@/models/company.js";
import {
  createJobModel,
  deleteJobModel,
  findJobModel,
  findJobByIdModel,
  findJobPerCompanyModel,
  editJobModel,
} from "@/models/job.js";
import type { Request, Response } from "express-serve-static-core";

export const getAllJobs = async (
  req: Request<
    {},
    {},
    {},
    { status: JobStatus; employmentType: EmploymentType }
  >,
  res: Response<ApiResponseDTO<JobDTO[]>>,
) => {
  try {
    const { status, employmentType } = req.query;

    const jobs: JobDTO[] = await findJobModel({ status, employmentType });

    return res.status(200).send({
      success: true,
      message: "Retrieved jobs successfully!",
      data: jobs,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Something went wrong. Please try again later!",
    });
  }
};

export const getJobsPerCompany = async (
  req: Request<{ companyId: string }>,
  res: Response<ApiResponseDTO<JobDTO[]>>,
) => {
  try {
    const { companyId } = req.params;

    const jobs: JobDTO[] = await findJobPerCompanyModel(companyId);

    return res.status(200).send({
      success: true,
      message: "Job retrieves successfully",
      data: jobs,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Someting went wrong. Please try again later.",
    });
  }
};

export const getJobById = async (
  req: Request<{ jobId: string }>,
  res: Response<ApiResponseDTO<JobDTO>>,
) => {
  try {
    const { jobId } = req.params;

    const job = await findJobByIdModel(jobId);

    if (!job) {
      return res
        .status(404)
        .send({ success: false, message: "Job not found." });
    }

    return res.status(200).send({
      success: true,
      message: "Job found successfully.",
      data: job,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Something went wrong. Please try again later.",
    });
  }
};

export const createJob = async (
  req: Request<{ companyId: string }, {}, CreateJobDTO>,
  res: Response<ApiResponseDTO<JobDTO>>,
) => {
  try {
    const { companyId } = req.params;
    const company = await findUserCompanyModel({
      companyId,
      employerId: req.user.id,
    });

    if (!company) {
      return res
        .status(404)
        .send({ success: false, message: "Company profile not found." });
    }

    const job = await createJobModel({ ...req.body });

    return res.status(201).send({
      success: true,
      message: "Job created successfully.",
      data: job,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Something went wrong. Please try again later.",
    });
  }
};

export const deleteJob = async (
  req: Request<{ jobId: string }>,
  res: Response<ApiResponseDTO<{}>>,
) => {
  try {
    const { jobId } = req.params;

    const job = await findJobByIdModel(jobId);

    if (!job) {
      return res
        .status(404)
        .send({ success: false, message: "Job not found." });
    }

    if (job.company.employerId !== req.user.id) {
      return res.status(403).send({
        success: false,
        message: "You are not authorized to delete this job.",
      });
    }

    await deleteJobModel(jobId);

    return res
      .status(200)
      .send({ success: true, message: "Job deleted successfully." });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Something went wrong. Please try again later.",
    });
  }
};

export const editJob = async (
  req: Request<{ jobId: string }, {}, EditJobDTO>,
  res: Response<ApiResponseDTO<JobDTO>>,
) => {
  try {
    const { jobId } = req.params;

    const job = await findJobByIdModel(jobId);

    if (job?.company.employerId !== req.user.id) {
      return res.status(403).send({
        success: false,
        message: "You are unauthorized to edit this job.",
      });
    }

    const updatedJob: JobDTO = await editJobModel({ jobId, jobData: req.body });

    return res.status(200).send({
      success: true,
      message: "Job updated successfully.",
      data: updatedJob,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message:
        "Sorry for the inconvenience. Something went wrong. Please try again later.",
    });
  }
};
