import mongoose, {Schema, Document} from "mongoose";

export interface IUser extends Document {
  username: string;
  password: string;
  role: string;
}

const UserSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "customer" }
});

export default mongoose.model<IUser>("User", UserSchema);