import { Job } from '../models/jobModel.js';

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    return res.status(200).json(jobs);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving job openings', error: err.message });
  }
};

export const createJob = async (req, res) => {
  try {
    const { title, department, location, type, description, responsibilities } = req.body;
    if (!title || !department || !location || !type) {
      return res.status(400).json({ message: 'Title, department, location, and type are required' });
    }

    // responsibilities can arrive as a newline-separated string or an array
    const respArray = Array.isArray(responsibilities)
      ? responsibilities
      : (responsibilities || '').split('\n').map(r => r.trim()).filter(Boolean);

    const job = new Job({ title, department, location, type, description: description || '', responsibilities: respArray });
    await job.save();
    return res.status(201).json(job);
  } catch (err) {
    return res.status(500).json({ message: 'Error creating job opening', error: err.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, department, location, type, description, responsibilities } = req.body;
    const job = await Job.findById(id);
    if (!job) return res.status(404).json({ message: 'Job opening not found' });

    if (title)      job.title      = title;
    if (department) job.department = department;
    if (location)   job.location   = location;
    if (type)       job.type       = type;
    if (description !== undefined) job.description = description;
    if (responsibilities !== undefined) {
      job.responsibilities = Array.isArray(responsibilities)
        ? responsibilities
        : (responsibilities || '').split('\n').map(r => r.trim()).filter(Boolean);
    }

    await job.save();
    return res.status(200).json(job);
  } catch (err) {
    return res.status(500).json({ message: 'Error updating job opening', error: err.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findByIdAndDelete(id);
    if (!job) return res.status(404).json({ message: 'Job opening not found' });
    return res.status(200).json({ message: 'Job opening deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting job opening', error: err.message });
  }
};
