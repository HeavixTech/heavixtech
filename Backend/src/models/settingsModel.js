import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    heroBadge: {
      type: String,
      default: 'Building at the Speed of AI',
    },
    heroTitle: {
      type: String,
      default: 'We help companies scale with premium technological development',
    },
    heroSubtitle: {
      type: String,
      default: 'Designing and delivering high-performance digital systems for global enterprises across North America, the Middle East, Africa, and Asia Pacific.',
    },
    servicesSubtitle: {
      type: String,
      default: 'OUR SERVICES',
    },
    servicesTitle: {
      type: String,
      default: 'Transform Your Business',
    },
    caseStudySubtitle: {
      type: String,
      default: 'FEATURED INSIGHTS',
    },
    caseStudyTitle: {
      type: String,
      default: 'Stories of our transformations across Services and Industries',
    },
    caseStudyDesc: {
      type: String,
      default: 'From Concept to Completion',
    },
    teamSubtitle: {
      type: String,
      default: 'OUR MINDS',
    },
    teamTitle: {
      type: String,
      default: 'Meet the Engineers & Innovators',
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model('Settings', settingsSchema);
