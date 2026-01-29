

import { Router } from "express";
const router = Router();

import { createJob, getAllJobs, getJobById, updateJob, deleteJob } from "../controllers/job.controller.js";

// ROUTES
router.post("/", createJob);
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

export default router;
