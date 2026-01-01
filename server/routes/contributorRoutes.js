import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createContributor,
  getContributors,
  updateContributor,
  deleteContributor
} from "../controllers/contributorController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createContributor);
router.get("/", getContributors);
router.put("/:id", updateContributor);
router.delete("/:id", deleteContributor);

export default router;
