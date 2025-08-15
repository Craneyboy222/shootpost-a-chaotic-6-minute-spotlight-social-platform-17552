import React from 'react';
import { NextPage } from 'next';
import { DashboardSidebar, PostList, FriendList } from '../components';

const Dashboard: NextPage = () => {
  return (
    <div className="flex h-screen">
      <DashboardSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <PostList />
        <FriendList />
      </main>
    </div>
  );
};

export default Dashboard;