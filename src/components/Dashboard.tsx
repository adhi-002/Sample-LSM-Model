import { useState } from 'react';
import { User } from '../App';
import Sidebar from './Sidebar';
import AttendancePage from './AttendancePage';
import MarksPage from './MarksPage';
import TestsPage from './TestsPage';
import VideosPage from './VideosPage';
import Header from './Header';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export type Page = 'videos' | 'attendance' | 'marks' | 'tests';

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('videos');

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} userRole={user.role} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {currentPage === 'videos' && <VideosPage user={user} />}
          {currentPage === 'attendance' && <AttendancePage user={user} />}
          {currentPage === 'marks' && <MarksPage user={user} />}
          {currentPage === 'tests' && <TestsPage user={user} />}
        </main>
      </div>
    </div>
  );
}
