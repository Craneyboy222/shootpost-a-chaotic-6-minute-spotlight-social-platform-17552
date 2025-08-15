import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { ProductDetail } from '../../components';

const ProductDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="p-6">
      <ProductDetail productId={id as string} />
    </div>
  );
};

export default ProductDetailPage;