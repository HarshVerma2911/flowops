import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createSubmission,
  getSubmissions,
  updateSubmission,
  deleteSubmission
} from "../controllers/submissionController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createSubmission);
router.get("/", getSubmissions);
router.put("/:id", updateSubmission);
router.delete("/:id", deleteSubmission);

export default router;
