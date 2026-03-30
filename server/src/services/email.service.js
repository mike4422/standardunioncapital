// server/src/services/email.service.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Modern Verification Email (unchanged)
export const sendVerificationEmail = async (email, code) => {
  await transporter.sendMail({
    from: `"Standard Union Capital" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Verification Code - Standard Union Capital",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #005F9E;">Welcome to Standard Union Capital</h2>
        <p>Your 6-digit verification code is:</p>
        <h1 style="font-size: 42px; letter-spacing: 12px; color: #005F9E; margin: 20px 0;">${code}</h1>
        <p>This code will expire in 15 minutes.</p>
        <p style="color: #666; font-size: 14px;">If you did not request this, please ignore this email.</p>
      </div>
    `,
  });
};

// NEW: Clean, Modern & Professional Welcome Email
export const sendWelcomeEmail = async (user) => {
  await transporter.sendMail({
    from: `"Standard Union Capital" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: `Welcome to Standard Union Capital, ${user.fullName}!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #f8f9fc; padding: 30px 20px;">
        <div style="background: white; border-radius: 12px; padding: 40px 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
          
          <h1 style="color: #005F9E; text-align: center; margin: 0 0 10px;">Welcome, ${user.fullName}!</h1>
          <p style="text-align: center; color: #555; font-size: 16px;">Your account has been successfully created.</p>
          
          <div style="margin: 30px 0; padding: 25px; background: #f8f9fc; border-radius: 10px;">
            <h3 style="margin: 0 0 15px; color: #333;">Your Account Details</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
              <tr><td style="padding: 8px 0; color: #666;">Full Name</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.fullName}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.email}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Account Number</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.accountNumber}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Transfer PIN</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.transferPin}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Password</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.plainPassword}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Currency</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${user.currency}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Current Balance</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">$${user.balance}</td></tr>
            </table>
          </div>

          <p style="text-align: center; color: #555; font-size: 15px;">
            You can now log in using your email or account number.<br>
            Thank you for choosing <strong>Standard Union Capital</strong>.
          </p>
        </div>
      </div>
    `,
  });
};