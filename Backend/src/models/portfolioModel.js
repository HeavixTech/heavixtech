import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Case Study', 'Insights'],
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    stats: {
      type: String,
      required: true,
    },
    tech: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
