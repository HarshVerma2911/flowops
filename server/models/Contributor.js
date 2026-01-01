import mongoose from "mongoose";

const contributorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true
    },

    role: {
      type: String,
      required: true,
      enum: ["Researcher", "Reviewer", "Contributor"]
    },

    onboardingStatus: {
      type: String,
      enum: ["Invited", "Active", "Paused"],
      default: "Invited"
    },

    notes: {
      type: String
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Contributor", contributorSchema);
