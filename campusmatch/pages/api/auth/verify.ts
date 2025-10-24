import type { NextApiRequest, NextApiResponse } from 'next';
import connectToDatabase from '../../../lib/mongodb';
import User from '../../../models/Users';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'GET') return res.status(405).end("Method Not Allowed");

    await connectToDatabase();
    const { token } = req.query;

    if (!token) return res.status(400).json({ success: false, message: 'Missing token' });

    const user = await User.findOne({verificationToken: token});
    if (!user) return res.status(400).json({ success: false, message: 'Invalid token' });

    user.universityVerified = true;
    user.verificationToken = '';
    await user.save();

    return res.status(200).json({ success: true, message: 'Email verified successfully' });
}