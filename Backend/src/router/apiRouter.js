import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { getSettings, updateSettings } from '../controller/settingsController.js';
import { getServices, createService, updateService, deleteService } from '../controller/serviceController.js';
import { getCaseStudies, createCaseStudy, updateCaseStudy, deleteCaseStudy } from '../controller/caseStudyController.js';
import { getTeam, createTeamMember, updateTeamMember, deleteTeamMember } from '../controller/teamController.js';
import { getPortfolios, createPortfolio, updatePortfolio, deletePortfolio } from '../controller/portfolioController.js';
import { getInquiries, createInquiry, updateInquiryStatus, deleteInquiry } from '../controller/inquiryController.js';
import { getJobs, createJob, updateJob, deleteJob } from '../controller/jobController.js';
import { getApplications, createApplication, updateApplicationStatus, deleteApplication } from '../controller/applicationController.js';


const router = express.Router();

// Multer Storage Configuration for File Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './src/uploads';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // limit file size to 10MB
});

import cloudinary from '../utils/cloudinary.js';

// Single image upload route
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Check if Cloudinary is configured
    const isCloudinaryConfigured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    if (isCloudinaryConfigured) {
      try {
        // Upload file to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'heavixtech_portfolio',
          use_filename: true,
          unique_filename: true,
        });

        // Clean up the local temp file after upload
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }

        // Return the Cloudinary URL
        return res.status(200).json({ url: result.secure_url });
      } catch (cloudinaryError) {
        console.error('Cloudinary Upload Error, falling back to local storage:', cloudinaryError);
        // Fallback to local storage if Cloudinary upload fails
        const fileUrl = `/uploads/${req.file.filename}`;
        return res.status(200).json({ url: fileUrl });
      }
    } else {
      // Fallback if Cloudinary config is missing
      const fileUrl = `/uploads/${req.file.filename}`;
      return res.status(200).json({ url: fileUrl });
    }
  } catch (error) {
    // If an error happens, try to clean up local file if it exists
    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error('Error cleaning up local file:', err);
      }
    }
    return res.status(500).json({ message: 'Error uploading file', error: error.message });
  }
});

// Auth route
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'heavixtech@tech.com' && password === 'heavixtech.123') {
    return res.status(200).json({
      success: true,
      token: 'heavixtech-admin-super-token-12345',
      user: {
        email: 'heavixtech@tech.com',
        role: 'Administrator'
      }
    });
  }
  return res.status(401).json({
    success: false,
    message: 'Invalid credentials'
  });
});

// Settings routes
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

// Services routes
router.get('/services', getServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Case Studies / Blogs routes
router.get('/case-studies', getCaseStudies);
router.post('/case-studies', createCaseStudy);
router.put('/case-studies/:id', updateCaseStudy);
router.delete('/case-studies/:id', deleteCaseStudy);

// Team members routes
router.get('/team', getTeam);
router.post('/team', createTeamMember);
router.put('/team/:id', updateTeamMember);
router.delete('/team/:id', deleteTeamMember);

// Portfolio routes
router.get('/portfolios', getPortfolios);
router.post('/portfolios', createPortfolio);
router.put('/portfolios/:id', updatePortfolio);
router.delete('/portfolios/:id', deletePortfolio);

// Inquiry / Contact Form routes
router.get('/inquiries', getInquiries);
router.post('/inquiries', createInquiry);
router.patch('/inquiries/:id/status', updateInquiryStatus);
router.delete('/inquiries/:id', deleteInquiry);

// Job openings routes
router.get('/jobs', getJobs);
router.post('/jobs', createJob);
router.put('/jobs/:id', updateJob);
router.delete('/jobs/:id', deleteJob);

// Job applications routes
router.get('/applications', getApplications);
router.post('/applications', createApplication);
router.patch('/applications/:id/status', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);

export default router;
