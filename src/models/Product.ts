import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  category: string;
  provider: Types.ObjectId;
  status: string;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status:{
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: "pending",
  }
});

export default mongoose.model<IProduct>("Product", ProductSchema);
