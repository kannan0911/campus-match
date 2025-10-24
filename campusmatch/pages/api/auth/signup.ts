import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { Resend } from 'resend';
import connectToDatabase from '../../../lib/mongodb';
import User from '../../../models/Users';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') return res.status(405).end("Method Not Allowed");

    await connectToDatabase();

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Missing fields' });
    }
    if (!email.endsWith('vitstudent.ac.in')) {
        return res.status(400).json({ success: false, message: 'Email must be a student email' });
    }
    const existing = await User.findOne({email});
    if (existing) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        verificationToken,
        universityVerified: false,
    });

    const verifyUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify?token=${verificationToken}`;

    try {
        await resend.emails.send({
            from: "CampusMatch <onboarding@resend.dev>",
            to: email,
            subject: "Verify your CampusMatch account",
            html: `<p>Hello ${name}, please verify your email by clicking this link:<a href="${verifyUrl}">${verifyUrl}</a></p>`,
        });
    } catch (err) {
        console.error("Resend error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to send verification email",
        });
    }

    res.status(201).json({
        success: true,
        message: "User created, please verify your email",
    });
}