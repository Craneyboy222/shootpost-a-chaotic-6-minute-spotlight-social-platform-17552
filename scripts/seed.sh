#!/bin/bash

# Database seeding script
echo "Seeding database..."

# Example seeding script
node -e "
const mongoose = require('mongoose');
const User = require('./models/User'); // assuming models are defined
const Post = require('./models/Post');

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await User.deleteMany({});
    await Post.deleteMany({});

    const user = new User({
      username: 'admin',
      password: 'securepassword',
      profileDecorations: [],
      friendsList: [],
      createdAt: new Date()
    });
    await user.save();

    const post = new Post({
      userId: user._id,
      content: 'Welcome to the platform!',
      contentType: 'text',
      createdAt: new Date(),
      views: 0,
      comments: []
    });
    await post.save();

    console.log('Database seeding complete.');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error(`Database error: ${err}`);
    process.exit(1);
  });
"
