import mongoose from "mongoose";

const RequirementSchema = new mongoose.Schema(
  {
    eventName: String,
    eventType: String,
    date: String,
    endDate: String,
    location: String,
    venue: String,

    category: {
      type: String,
      enum: ["planner", "performer", "crew"],
    },

    details: {
      type: Object,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Requirement ||
  mongoose.model("Requirement", RequirementSchema);
