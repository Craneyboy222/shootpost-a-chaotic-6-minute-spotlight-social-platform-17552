import React from 'react';
import { NextPage } from 'next';
import { OrderList } from '../components';

const Orders: NextPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Orders</h1>
      <OrderList />
    </div>
  );
};

export default Orders;