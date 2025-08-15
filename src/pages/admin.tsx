import { useEffect } from 'react';
import { useRouter } from 'next/router';
import AdminNavigation from '../components/AdminNavigation';

const AdminDashboard = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the default admin page, e.g., Users Management
    router.push('/admin/users');
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <AdminNavigation />
    </div>
  );
};

export default AdminDashboard;