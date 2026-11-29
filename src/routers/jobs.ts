import {
  deleteJob,
  editJob,
  getAllJobs,
  getJobById,
} from "@/controllers/job.js";
import { authenticate } from "@/middlewares/auth.js";
import employerPage from "@/middlewares/rolecheck.js";
import { Router } from "express";

const router = Router();

router.get("/", authenticate, getAllJobs);
router.get("/:jobId", authenticate, getJobById);
router.delete("/:jobId", authenticate, employerPage, deleteJob);
router.patch("/:jobId", authenticate, employerPage, editJob);

export default router;
