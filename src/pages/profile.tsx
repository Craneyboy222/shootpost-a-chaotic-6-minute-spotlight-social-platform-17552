import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { UserProfile, ProfileDecorations } from '../components';

const Profile: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="p-6">
      <UserProfile userId={id as string} />
      <ProfileDecorations userId={id as string} />
    </div>
  );
};

export default Profile;