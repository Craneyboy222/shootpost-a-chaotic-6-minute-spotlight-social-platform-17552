import React, { useEffect, useState } from 'react';
import { NextPage } from 'next';
import axios from 'axios';
import { SpotlightPost, Loading, Error } from '../components';

const Home: NextPage = () => {
  const [spotlightPost, setSpotlightPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSpotlightPost = async () => {
      try {
        const response = await axios.get('/api/posts/spotlight');
        setSpotlightPost(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSpotlightPost();
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message="Failed to load spotlight post." />;

  return (
    <div className="h-screen flex items-center justify-center">
      <SpotlightPost post={spotlightPost} />
    </div>
  );
};

export default Home;