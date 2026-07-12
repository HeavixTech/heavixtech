import { Portfolio } from '../models/portfolioModel.js';

export const getPortfolios = async (req, res) => {
  try {
    const portfolios = await Portfolio.find().sort({ createdAt: -1 });
    return res.status(200).json(portfolios);
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving portfolio items', error: error.message });
  }
};

export const createPortfolio = async (req, res) => {
  try {
    const { type, category, title, description, image, stats, tech } = req.body;
    if (!type || !category || !title || !description || !image || !stats) {
      return res.status(400).json({ message: 'Type, category, title, description, image and stats are required' });
    }
    const item = new Portfolio({
      type,
      category,
      title,
      description,
      image,
      stats,
      tech: Array.isArray(tech) ? tech : [],
    });
    await item.save();
    return res.status(201).json(item);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating portfolio item', error: error.message });
  }
};

export const updatePortfolio = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, category, title, description, image, stats, tech } = req.body;
    const item = await Portfolio.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }
    if (type) item.type = type;
    if (category) item.category = category;
    if (title) item.title = title;
    if (description) item.description = description;
    if (image) item.image = image;
    if (stats) item.stats = stats;
    if (tech !== undefined) item.tech = Array.isArray(tech) ? tech : [];
    await item.save();
    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating portfolio item', error: error.message });
  }
};

export const deletePortfolio = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Portfolio.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }
    return res.status(200).json({ message: 'Portfolio item deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting portfolio item', error: error.message });
  }
};
