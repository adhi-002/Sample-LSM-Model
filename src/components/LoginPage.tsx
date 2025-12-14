import { useState } from 'react';
import { User, UserRole } from '../App';
import { GraduationCap, Lock, Mail } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

// Mock users for demo
const mockUsers = {
  'student@school.com': {
    id: '1',
    name: 'Alex Johnson',
    email: 'student@school.com',
    role: 'student' as UserRole,
    isSubscribed: true,
  },
  'student2@school.com': {
    id: '2',
    name: 'Sarah Williams',
    email: 'student2@school.com',
    role: 'student' as UserRole,
    isSubscribed: false,
  },
  'teacher@school.com': {
    id: '3',
    name: 'Dr. Emily Chen',
    email: 'teacher@school.com',
    role: 'teacher' as UserRole,
  },
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = mockUsers[email as keyof typeof mockUsers];
    if (user && password === 'password') {
      onLogin(user);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-600 p-4 rounded-full mb-4">
            <GraduationCap className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-gray-900">EduPortal LMS</h1>
          <p className="text-gray-500 text-center mt-2">Sign in to access your courses</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-2">Demo Credentials:</p>
          <div className="space-y-1">
            <p className="text-gray-700">
              <strong>Student:</strong> student@school.com / password
            </p>
            <p className="text-gray-700">
              <strong>Student (No Sub):</strong> student2@school.com / password
            </p>
            <p className="text-gray-700">
              <strong>Teacher:</strong> teacher@school.com / password
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
