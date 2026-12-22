import mongoose from 'mongoose';
import { PORTFOLIO_LINK_LABELS, publicProjectUrl } from '../config/portfolioProjectLink.js';

const projectLinkSchema = new mongoose.Schema({
  url: { type: String, required: true, validate: (url) => !!publicProjectUrl(url) },
  kind: { type: String, enum: Object.keys(PORTFOLIO_LINK_LABELS), required: true },
}, { _id: false });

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
    projectLink: { type: projectLinkSchema, default: undefined },
    tech: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
