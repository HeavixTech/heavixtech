import { Settings } from '../models/settingsModel.js';

export const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      // Seed default settings if none exist
      settings = new Settings();
      await settings.save();
    }
    return res.status(200).json(settings);
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving settings', error: error.message });
  }
};

export const updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    await settings.save();
    return res.status(200).json(settings);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating settings', error: error.message });
  }
};
