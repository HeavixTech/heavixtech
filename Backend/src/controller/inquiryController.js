import nodemailer from 'nodemailer';
import { Inquiry } from '../models/inquiryModel.js';

// ─── Nodemailer transporter ────────────────────────────────────────────────────
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

// ─── HTML email template ───────────────────────────────────────────────────────
const buildEmailHtml = (data) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Inquiry — HeavixTech</title>
</head>
<body style="margin:0;padding:0;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:40px 16px;">
    <tr><td align="center">
      <table width="580" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;max-width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#1e40af,#0ea5e9);padding:32px 40px;">
            <p style="margin:0;font-size:24px;font-weight:900;color:#ffffff;letter-spacing:-0.5px;">
              Heavix<span style="color:#7dd3fc;">Tech</span>
            </p>
            <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.75);font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">
              New Client Inquiry Received
            </p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:36px 40px;">
            <p style="margin:0 0 24px;font-size:15px;color:#374151;line-height:1.6;">
              A new inquiry has been submitted through the HeavixTech website contact form. Here are the full details:
            </p>

            <!-- Info Grid -->
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                ['Full Name',       data.fullName],
                ['Email Address',   data.email],
                ['Phone Number',    data.phone],
                ['Company Name',    data.companyName],
                ['Company URL',     data.companyUrl || '—'],
                ['Region',          data.region],
                ['Looking For Job', data.lookingForJob],
                ['Services Needed', (data.services || []).join(', ') || '—'],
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

            <!-- Project Details -->
            <div style="margin-top:24px;background:#f8fafc;border-left:4px solid #0ea5e9;border-radius:0 12px 12px 0;padding:20px 24px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#0ea5e9;">Project Details</p>
              <p style="margin:0;font-size:14px;color:#374151;line-height:1.7;white-space:pre-wrap;">${data.projectDetails}</p>
            </div>

            <!-- CTA -->
            <div style="margin-top:32px;text-align:center;">
              <a href="http://localhost:5173/admin/enquiries" style="display:inline-block;background:#1e40af;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:14px 32px;border-radius:50px;letter-spacing:0.02em;">
                View in Admin Portal →
              </a>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;padding:24px 40px;border-top:1px solid #e2e8f0;">
            <p style="margin:0;font-size:11px;color:#94a3b8;text-align:center;line-height:1.6;">
              This is an automated notification from HeavixTech Admin Portal.<br/>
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

// ─── Controllers ───────────────────────────────────────────────────────────────

export const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return res.status(200).json(inquiries);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving inquiries', error: err.message });
  }
};

export const createInquiry = async (req, res) => {
  try {
    const { fullName, email, phone, companyName, companyUrl, region, services, projectDetails, lookingForJob } = req.body;

    if (!fullName || !email || !phone || !companyName || !region || !projectDetails) {
      return res.status(400).json({ message: 'Required fields are missing.' });
    }

    // 1. Save to MongoDB
    const inquiry = new Inquiry({
      fullName, email, phone, companyName,
      companyUrl: companyUrl || '',
      region,
      services: Array.isArray(services) ? services : [],
      projectDetails,
      lookingForJob: lookingForJob || 'No',
    });
    await inquiry.save();

    // 2. Send email notification (non-blocking — don't fail the request if email fails)
    if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD && process.env.SMTP_PASSWORD !== 'your_gmail_app_password_here') {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: `"HeavixTech Portal" <${process.env.SMTP_EMAIL}>`,
        to: process.env.NOTIFY_EMAIL || process.env.SMTP_EMAIL,
        replyTo: email,
        subject: `🔔 New Inquiry from ${fullName} — ${companyName}`,
        html: buildEmailHtml({ fullName, email, phone, companyName, companyUrl, region, services, projectDetails, lookingForJob }),
      });
      console.log(`📧 Inquiry email sent for: ${fullName}`);
    } else {
      console.log('⚠️  Email skipped: SMTP credentials not configured in .env');
    }

    return res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully. We will get back to you shortly!',
      inquiry,
    });
  } catch (err) {
    console.error('Inquiry error:', err);
    return res.status(500).json({ message: 'Error submitting inquiry', error: err.message });
  }
};

export const updateInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(id, { status }, { new: true });
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    return res.status(200).json(inquiry);
  } catch (err) {
    return res.status(500).json({ message: 'Error updating status', error: err.message });
  }
};

export const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const inquiry = await Inquiry.findByIdAndDelete(id);
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    return res.status(200).json({ message: 'Inquiry deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting inquiry', error: err.message });
  }
};
