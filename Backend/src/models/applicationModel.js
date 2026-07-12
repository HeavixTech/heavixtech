import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    position: { type: String, required: true }, // Position title
    linkedin: { type: String, default: '' },
    message: { type: String, required: true }, // Cover letter
    status: {
      type: String,
      enum: ['Applied', 'Reviewed', 'Interviewing', 'Accepted', 'Rejected'],
      default: 'Applied',
    },
  },
  { timestamps: true }
);

export const Application = mongoose.model('Application', applicationSchema);
