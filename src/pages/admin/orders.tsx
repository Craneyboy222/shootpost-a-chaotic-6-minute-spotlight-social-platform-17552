import { useEffect, useState } from 'react';
import axios from 'axios';
import { Order } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import OrderList from '../../components/OrderList';

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/admin/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Failed to load orders.');
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Order Management</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrders;