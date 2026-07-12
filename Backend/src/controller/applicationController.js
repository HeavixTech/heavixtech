import nodemailer from 'nodemailer';
import { Application } from '../models/applicationModel.js';

// Transporter logic
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

// HTML email template for job applications
const buildApplicationEmailHtml = (data) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>New Job Application — HeavixTech</title>
</head>
<body style="margin:0;padding:0;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:40px 16px;">
    <tr><td align="center">
      <table width="580" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;max-width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#0d9488,#0ea5e9);padding:32px 40px;">
            <p style="margin:0;font-size:24px;font-weight:900;color:#ffffff;">Heavix<span style="color:#ccfbf1;">Tech</span></p>
            <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.75);font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">
              New Job Application Received
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 40px;">
            <p style="margin:0 0 24px;font-size:15px;color:#374151;line-height:1.6;">
              A new candidate has submitted an application for an open position:
            </p>
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                ['Candidate Name',   data.fullName],
                ['Email Address',    data.email],
                ['Phone Number',     data.phone],
                ['Position Applied', data.position],
                ['LinkedIn URL',     data.linkedin || '—'],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;width:40%;vertical-align:top;">
                    <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;">${label}</span>
                  </td>
                  <td style="padding:10px 0 10px 16px;border-bottom:1px solid #f1f5f9;vertical-align:top;">
                    <span style="font-size:13px;font-weight:600;color:#1e293b;">${value}</span>
                  </td>
                </tr>
              `).join('')}
            </table>
            <div style="margin-top:24px;background:#f8fafc;border-left:4px solid #0d9488;border-radius:0 12px 12px 0;padding:20px 24px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#0d9488;">Candidate Message / Cover Letter</p>
              <p style="margin:0;font-size:14px;color:#374151;line-height:1.7;white-space:pre-wrap;">${data.message}</p>
            </div>
            <div style="margin-top:32px;text-align:center;">
              <a href="http://localhost:5173/admin/applications" style="display:inline-block;background:#0d9488;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:14px 32px;border-radius:50px;">
                Review in Application Portal →
              </a>
            </div>
          </td>
        </tr>
        <tr>
          <td style="background:#f8fafc;padding:24px 40px;border-top:1px solid #e2e8f0;text-align:center;">
            <p style="margin:0;font-size:11px;color:#94a3b8;line-height:1.6;">
              This is an automated recruitment system alert from HeavixTech.<br/>
              © ${new Date().getFullYear()} HeavixTech, Inc. All rights reserved.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
`;

export const getApplications = async (req, res) => {
  try {
    const apps = await Application.find().sort({ createdAt: -1 });
    return res.status(200).json(apps);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving applications', error: err.message });
  }
};

export const createApplication = async (req, res) => {
  try {
    const { fullName, email, phone, position, linkedin, message } = req.body;
    if (!fullName || !email || !phone || !position || !message) {
      return res.status(400).json({ message: 'Required fields are missing.' });
    }

    const app = new Application({
      fullName, email, phone, position,
      linkedin: linkedin || '',
      message,
    });
    await app.save();

    // Send email alert to admin (non-blocking)
    if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD && process.env.SMTP_PASSWORD !== 'your_gmail_app_password_here') {
      try {
        const transporter = createTransporter();
        await transporter.sendMail({
          from: `"HeavixTech Careers" <${process.env.SMTP_EMAIL}>`,
          to: process.env.NOTIFY_EMAIL || process.env.SMTP_EMAIL,
          replyTo: email,
          subject: `💼 New Job Application: ${fullName} for ${position}`,
          html: buildApplicationEmailHtml({ fullName, email, phone, position, linkedin, message }),
        });
        console.log(`📧 Candidate application email sent for: ${fullName}`);
      } catch (emailErr) {
        console.error('SMTP Error sending application alert:', emailErr.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully. Our recruitment team will contact you shortly!',
      app,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error submitting application', error: err.message });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const app = await Application.findByIdAndUpdate(id, { status }, { new: true });
    if (!app) return res.status(404).json({ message: 'Application not found' });
    return res.status(200).json(app);
  } catch (err) {
    return res.status(500).json({ message: 'Error updating status', error: err.message });
  }
};

export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const app = await Application.findByIdAndDelete(id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    return res.status(200).json({ message: 'Application deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting application', error: err.message });
  }
};
