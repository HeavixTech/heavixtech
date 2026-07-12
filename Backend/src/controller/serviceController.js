import { Service } from '../models/serviceModel.js';

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    return res.status(200).json(services);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching services', error: error.message });
  }
};

export const createService = async (req, res) => {
  try {
    const { title, image, link } = req.body;
    if (!title || !image) {
      return res.status(400).json({ message: 'Title and image are required' });
    }
    const service = new Service({ title, image, link });
    await service.save();
    return res.status(201).json(service);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating service', error: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, image, link } = req.body;
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    if (title) service.title = title;
    if (image) service.image = image;
    if (link !== undefined) service.link = link;
    await service.save();
    return res.status(200).json(service);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating service', error: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndDelete(id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    return res.status(200).json({ message: 'Service deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting service', error: error.message });
  }
};
