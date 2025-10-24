import mongoose, { Document, Model, Schema } from "mongoose";


export interface IActivity extends Document {
title: string;
type: string;
location?: string;
startsAt: Date;
createdBy?: mongoose.Types.ObjectId;
participants: mongoose.Types.ObjectId[];
maxParticipants?: number;
}


const ActivitySchema = new Schema<IActivity>({
title: { type: String, required: true },
type: { type: String, required: true },
location: String,
startsAt: { type: Date, required: true },
createdBy: { type: Schema.Types.ObjectId, ref: "User" },
participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
maxParticipants: Number,
}, { timestamps: true });


const Activity: Model<IActivity> =
mongoose.models.Activity || mongoose.model<IActivity>("Activity", ActivitySchema);


export default Activity;