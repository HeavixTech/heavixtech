import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title:            { type: String, required: true },
    department:       { type: String, required: true },
    location:         { type: String, required: true },
    type:             { type: String, required: true }, // Full-time, Part-time, Contract, Internship
    description:      { type: String, default: '' },   // Overview paragraph
    responsibilities: { type: [String], default: [] }, // Bullet-point list
  },
  { timestamps: true }
);

export const Job = mongoose.model('Job', jobSchema);
