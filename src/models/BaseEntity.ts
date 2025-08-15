import mongoose, { Document } from 'mongoose';

interface IBaseEntity extends Document {
  createdAt: Date;
  updatedAt: Date;
}

export default IBaseEntity;