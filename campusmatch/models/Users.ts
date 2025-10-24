import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    universityVerified: boolean;
    verificationToken: string;
    year?: string;
    department?: string;
    avatarUrl?: string;
}
const UserSchema: Schema<IUser> = new Schema({
    name:String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    universityVerified: { type: Boolean, default: false },
    verificationToken: String,
    year: String,
    department: String,
    avatarUrl: String,
}, {timestamps: true});

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
