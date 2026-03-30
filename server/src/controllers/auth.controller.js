// server/src/controllers/auth.controller.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { sendVerificationEmail, sendWelcomeEmail } from '../services/email.service.js';

const prisma = new PrismaClient();

// Updated: 10-digit account number starting with "12"
const generateAccountNumber = () => {
  const randomPart = Math.floor(10000000 + Math.random() * 90000000); // 8 random digits
  return '12' + randomPart.toString();
};

const generateTransferPin = () => Math.floor(1000 + Math.random() * 9000).toString();

export const signup = async (req, res) => {
  try {
    const {
      fullName, email, phone, dateOfBirth, ssn, passport, address, city,
      state, zipCode, country, employmentStatus, nextOfKinName,
      nextOfKinRelationship, nextOfKinPhone, accountType, isUSResident, password
    } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 12);
    const transferPin = generateTransferPin();
    const accountNumber = generateAccountNumber();

    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        phone,
        dateOfBirth: new Date(dateOfBirth),
        isUSResident: Boolean(isUSResident),
        ssn,
        passport,
        address,
        city,
        state,
        zipCode,
        country,
        employmentStatus,
        nextOfKinName,
        nextOfKinRelationship,
        nextOfKinPhone,
        accountType: accountType.toUpperCase(),
        password: hashedPassword,
        accountNumber,
        transferPin,
        currency: "USD",
        balance: 0.00,
      }
    });

    // Send verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    await prisma.user.update({
      where: { id: user.id },
      data: {
        verificationCode: code,
        verificationExpires: new Date(Date.now() + 15 * 60 * 1000)
      }
    });

    await sendVerificationEmail(email, code);

    // Send modern welcome email with plain password
    await sendWelcomeEmail({
      ...user,
      plainPassword: password   // pass plain password for welcome email only
    });

    res.status(201).json({
      message: "Account created successfully. Please check your email for verification code and welcome details.",
      userId: user.id,
      email: user.email
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { emailOrAccount, password } = req.body;

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: emailOrAccount },
          { accountNumber: emailOrAccount }
        ]
      }
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "Please verify your email first" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await prisma.user.update({
      where: { id: user.id },
      data: {
        verificationCode: otp,
        verificationExpires: new Date(Date.now() + 10 * 60 * 1000)
      }
    });

    await sendVerificationEmail(user.email, otp);

    res.json({
      message: "Verification code sent to your email",
      userId: user.id,
      email: user.email
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { userId, code } = req.body;

    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user || user.verificationCode !== code || user.verificationExpires < new Date()) {
      return res.status(400).json({ message: "Invalid or expired code" });
    }

    await prisma.user.update({
      where: { id: userId },
      data: { isVerified: true, verificationCode: null, verificationExpires: null }
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ 
      token, 
      user: { 
        id: user.id, 
        fullName: user.fullName, 
        email: user.email, 
        accountNumber: user.accountNumber 
      } 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        fullName: true,
        email: true,
        accountNumber: true,
        profilePictureUrl: true,
        // Add any other fields you want to show in topbar
      }
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getNotifications = async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const markAllAsRead = async (req, res) => {
  try {
    await prisma.notification.updateMany({
      where: { userId: req.user.id, unread: true },
      data: { unread: false }
    });
    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};