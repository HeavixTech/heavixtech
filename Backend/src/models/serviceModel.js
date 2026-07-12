import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
