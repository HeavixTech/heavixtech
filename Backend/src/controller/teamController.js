import { Team } from '../models/teamModel.js';

export const getTeam = async (req, res) => {
  try {
    const team = await Team.find().sort({ createdAt: 1 });
    return res.status(200).json(team);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching team', error: error.message });
  }
};

export const createTeamMember = async (req, res) => {
  try {
    const { name, role, image } = req.body;
    if (!name || !role || !image) {
      return res.status(400).json({ message: 'Name, role, and image are required' });
    }
    const member = new Team({ name, role, image });
    await member.save();
    return res.status(201).json(member);
  } catch (error) {
    return res.status(500).json({ message: 'Error creating team member', error: error.message });
  }
};

export const updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, image } = req.body;
    const member = await Team.findById(id);
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    if (name) member.name = name;
    if (role) member.role = role;
    if (image) member.image = image;
    await member.save();
    return res.status(200).json(member);
  } catch (error) {
    return res.status(500).json({ message: 'Error updating team member', error: error.message });
  }
};

export const deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await Team.findByIdAndDelete(id);
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    return res.status(200).json({ message: 'Team member deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting team member', error: error.message });
  }
};
