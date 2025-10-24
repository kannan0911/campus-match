import type { NextApiRequest, NextApiResponse } from "next";
import connectToDatabase from "../../../lib/mongodb";
import Activity, { IActivity } from "../../../models/Activity";


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
await connectToDatabase();


if (req.method === "GET") {
const activities: IActivity[] = await Activity.find().sort({ startsAt: 1 }).limit(200).lean();
return res.status(200).json({ success: true, data: activities });
}


if (req.method === "POST") {
try {
const { title, type, location, startsAt, maxParticipants } = req.body;
if (!title || !type || !startsAt) {
return res.status(400).json({ success: false, message: "Missing fields" });
}


const created = await Activity.create({
title,
type,
location,
startsAt: new Date(startsAt),
maxParticipants,
});


return res.status(201).json({ success: true, data: created });
} catch (err) {
console.error(err);
return res.status(500).json({ success: false, message: "Server error" });
}
}


res.setHeader("Allow", ["GET", "POST"]);
res.status(405).end(`Method ${req.method} Not Allowed`);
}