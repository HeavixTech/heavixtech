import { CaseStudy } from '../models/caseStudyModel.js';

export const getCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find().sort({ createdAt: -1 });
    return res.status(200).json(caseStudies);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching insights', error: error.message });
  }
};

export const createCaseStudy = async (req, res) => {
  try {
    const { type, title, image, bg } = req.body;
    if (!type || !title) {
      return res.status(400).json({ message: 'Type and title are required' });
    }
    const caseStudy = new CaseStudy({ type, title, image, bg });
    await caseStudy.save();
    return res.status(201).json(caseStudy);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating insight', error: error.message });
  }
};

export const updateCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, title, image, bg } = req.body;
    const caseStudy = await CaseStudy.findById(id);
    if (!caseStudy) {
      return res.status(404).json({ message: 'Insight not found' });
    }
    if (type) caseStudy.type = type;
    if (title) caseStudy.title = title;
    if (image !== undefined) caseStudy.image = image;
    if (bg !== undefined) caseStudy.bg = bg;
    await caseStudy.save();
    return res.status(200).json(caseStudy);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating insight', error: error.message });
  }
};

export const deleteCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;
    const caseStudy = await CaseStudy.findByIdAndDelete(id);
    if (!caseStudy) {
      return res.status(404).json({ message: 'Insight not found' });
    }
    return res.status(200).json({ message: 'Insight deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting insight', error: error.message });
  }
};
