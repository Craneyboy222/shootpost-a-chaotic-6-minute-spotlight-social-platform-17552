import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-2 shadow-md">
      <ul className="flex space-x-4">
        <li><Link to="/" className="text-blue-600">Home</Link></li>
        <li><Link to="/explore" className="text-blue-600">Explore</Link></li>
        <li><Link to="/profile" className="text-blue-600">Profile</Link></li>
        <li><Link to="/search" className="text-blue-600">Search</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
