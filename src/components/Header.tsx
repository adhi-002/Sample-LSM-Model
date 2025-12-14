import { User } from '../App';
import { LogOut, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

export default function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">
            Welcome back, {user.name}!
          </h2>
          <p className="text-gray-500 mt-1">
            {user.role === 'teacher' ? 'Teacher Dashboard' : 'Student Dashboard'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
            <UserIcon className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-900">{user.name}</p>
              <p className="text-gray-500">
                {user.role === 'teacher' ? 'Teacher' : user.isSubscribed ? 'Premium Student' : 'Free Student'}
              </p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
