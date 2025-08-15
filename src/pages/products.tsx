import React from 'react';
import { NextPage } from 'next';
import { ProductList } from '../components';

const Products: NextPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Products</h1>
      <ProductList />
    </div>
  );
};

export default Products;