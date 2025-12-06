import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const { login, isAuthenticated } = useAppContext();
  const navigate = useNavigate();

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Super simple mock auth
    if (password === 'admin') {
      login();
      navigate('/admin');
    } else {
      alert('Invalid password (hint: admin)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300 px-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-ndica-green">Admin Access</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-ndica-green outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter admin password"
            />
          </div>
          <button type="submit" className="w-full bg-ndica-green text-white py-2 rounded font-bold hover:bg-green-900 transition-colors">
            Login
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-4">Hint: use "admin"</p>
        
        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-ndica-green dark:text-gray-400 dark:hover:text-white transition-colors">
             <ArrowLeft size={16} /> Back to Home Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
