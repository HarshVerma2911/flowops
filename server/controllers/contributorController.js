import Contributor from "../models/Contributor.js";

/**
 * Create a new contributor
 */
export const createContributor = async (req, res) => {
  try {
    const { name, email, role, notes } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const contributor = await Contributor.create({
      name,
      email,
      role,
      notes,
      createdBy: req.user.userId
    });

    res.status(201).json(contributor);
  } catch (error) {
    res.status(500).json({ message: "Failed to create contributor" });
  }
};

/**
 * Get all contributors created by logged-in user
 */
export const getContributors = async (req, res) => {
  try {
    const contributors = await Contributor.find({
      createdBy: req.user.userId
    }).sort({ createdAt: -1 });

    res.json(contributors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch contributors" });
  }
};

/**
 * Update contributor
 */
export const updateContributor = async (req, res) => {
  try {
    const contributor = await Contributor.findOne({
      _id: req.params.id,
      createdBy: req.user.userId
    });

    if (!contributor) {
      return res.status(404).json({ message: "Contributor not found" });
    }

    Object.assign(contributor, req.body);
    await contributor.save();

    res.json(contributor);
  } catch (error) {
    res.status(500).json({ message: "Failed to update contributor" });
  }
};

/**
 * Delete contributor
 */
export const deleteContributor = async (req, res) => {
  try {
    const contributor = await Contributor.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.userId
    });

    if (!contributor) {
      return res.status(404).json({ message: "Contributor not found" });
    }

    res.json({ message: "Contributor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete contributor" });
  }
};
