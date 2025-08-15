import mongoose, { Schema, Document } from 'mongoose';

interface ICategory extends Document {
  name: string;
  createdAt: Date;
}

const CategorySchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

CategorySchema.index({ name: 1 });

export default mongoose.model<ICategory>('Category', CategorySchema);