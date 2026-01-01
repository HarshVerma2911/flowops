import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    contributorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contributor",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ["Research", "Dataset", "Content"],
      required: true
    },

    status: {
      type: String,
      enum: ["Submitted", "In Review", "Approved", "Rejected"],
      default: "Submitted"
    },

    remarks: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
