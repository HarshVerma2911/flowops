import Submission from "../models/Submission.js";
import Contributor from "../models/Contributor.js";

/**
 * Create a submission
 */
export const createSubmission = async (req, res) => {
  try {
    const { contributorId, title, type, remarks } = req.body;

    if (!contributorId || !title || !type) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // Ensure contributor belongs to logged-in user
    const contributor = await Contributor.findOne({
      _id: contributorId,
      createdBy: req.user.userId
    });

    if (!contributor) {
      return res.status(404).json({ message: "Contributor not found" });
    }

    const submission = await Submission.create({
      contributorId,
      title,
      type,
      remarks
    });

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: "Failed to create submission" });
  }
};

/**
 * Get submissions (with search & filters)
 */
export const getSubmissions = async (req, res) => {
  try {
    const { status, type, search } = req.query;

    let query = {};

    if (status) query.status = status;
    if (type) query.type = type;
    if (search) query.title = { $regex: search, $options: "i" };

    const submissions = await Submission.find(query)
      .populate("contributorId", "name email")
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch submissions" });
  }
};

/**
 * Update submission status or remarks
 */
export const updateSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    Object.assign(submission, req.body);
    await submission.save();

    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: "Failed to update submission" });
  }
};

/**
 * Delete submission
 */
export const deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findByIdAndDelete(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    res.json({ message: "Submission deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete submission" });
  }
};
