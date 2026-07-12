import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email:    { type: String, required: true },
    phone:    { type: String, required: true },
    companyName:    { type: String, required: true },
    companyUrl:     { type: String, default: '' },
    region:         { type: String, required: true },
    services:       { type: [String], default: [] },
    projectDetails: { type: String, required: true },
    lookingForJob:  { type: String, enum: ['Yes', 'No'], default: 'No' },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Replied', 'Closed'],
      default: 'New',
    },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
