
import { Schema, model } from "mongoose";

const JobSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    skills: { type: String, required: true },
    Opening: { type: Number, required: true },
    experience: { type: String, default: "Fresher" },
    salary: { type: String, required: true },
  },
  { timestamps: true }
);

export default model("Job", JobSchema);
