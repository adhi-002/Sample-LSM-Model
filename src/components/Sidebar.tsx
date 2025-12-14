import { Page } from './Dashboard';
import { GraduationCap, Video, ClipboardCheck, Award, FileText } from 'lucide-react';
import { UserRole } from '../App';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  userRole: UserRole;
}

export default function Sidebar({ currentPage, onPageChange, userRole }: SidebarProps) {
  const menuItems = [
    { id: 'videos' as Page, label: 'Videos', icon: Video },
    { id: 'attendance' as Page, label: 'Attendance', icon: ClipboardCheck },
    { id: 'marks' as Page, label: 'Marks', icon: Award },
    { id: 'tests' as Page, label: 'Tests', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900">EduPortal</h1>
            <p className="text-gray-500">Learning Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-4 text-white">
          <p className="mb-2">Need Help?</p>
          <p className="text-indigo-100 mb-3">Contact your administrator for support</p>
          <button className="w-full bg-white text-indigo-600 py-2 rounded-lg hover:bg-indigo-50 transition">
            Get Support
          </button>
        </div>
      </div>
    </aside>
  );
}
