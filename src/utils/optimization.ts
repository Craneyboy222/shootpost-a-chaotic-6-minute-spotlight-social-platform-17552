import mongoose from 'mongoose';

// Database connection pooling
mongoose.connect('mongodb://localhost:27017/mydatabase', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  poolSize: 10 // Maintain up to 10 socket connections
});

// Indexing
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, index: true },
  createdAt: { type: Date, index: true }
});

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, index: true },
  createdAt: { type: Date, index: true }
});

// Lazy loading and code splitting example
import React, { Suspense, lazy } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

export const LazyLoadingExample = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <LazyComponent />
  </Suspense>
);