import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Case Study', 'Blogs'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: '',
    },
    bg: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
