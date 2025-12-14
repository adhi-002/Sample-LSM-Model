import { useState } from 'react';
import { User } from '../App';
import { Calendar, Check, X, Users } from 'lucide-react';

interface AttendanceRecord {
  date: string;
  subject: string;
  status: 'present' | 'absent' | 'late';
}

interface StudentAttendance {
  studentId: string;
  studentName: string;
  date: string;
  subject: string;
  status: 'present' | 'absent' | 'late';
}

const mockStudentAttendance: AttendanceRecord[] = [
  { date: '2024-12-14', subject: 'Mathematics', status: 'present' },
  { date: '2024-12-14', subject: 'Physics', status: 'present' },
  { date: '2024-12-13', subject: 'Mathematics', status: 'late' },
  { date: '2024-12-13', subject: 'Chemistry', status: 'present' },
  { date: '2024-12-12', subject: 'Biology', status: 'present' },
  { date: '2024-12-12', subject: 'Physics', status: 'absent' },
  { date: '2024-12-11', subject: 'Mathematics', status: 'present' },
  { date: '2024-12-11', subject: 'English', status: 'present' },
];

const mockTeacherAttendance: StudentAttendance[] = [
  { studentId: '1', studentName: 'Alex Johnson', date: '2024-12-14', subject: 'Mathematics', status: 'present' },
  { studentId: '2', studentName: 'Sarah Williams', date: '2024-12-14', subject: 'Mathematics', status: 'present' },
  { studentId: '3', studentName: 'Michael Brown', date: '2024-12-14', subject: 'Mathematics', status: 'late' },
  { studentId: '4', studentName: 'Emma Davis', date: '2024-12-14', subject: 'Mathematics', status: 'absent' },
  { studentId: '5', studentName: 'James Wilson', date: '2024-12-14', subject: 'Mathematics', status: 'present' },
];

interface AttendancePageProps {
  user: User;
}

export default function AttendancePage({ user }: AttendancePageProps) {
  const [selectedDate, setSelectedDate] = useState('2024-12-14');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-700';
      case 'absent':
        return 'bg-red-100 text-red-700';
      case 'late':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <Check className="w-4 h-4" />;
      case 'absent':
        return <X className="w-4 h-4" />;
      default:
        return null;
    }
  };

  if (user.role === 'student') {
    const totalClasses = mockStudentAttendance.length;
    const presentCount = mockStudentAttendance.filter((r) => r.status === 'present').length;
    const attendancePercentage = Math.round((presentCount / totalClasses) * 100);

    return (
      <div>
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">My Attendance</h1>
          <p className="text-gray-600">Track your class attendance and statistics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Overall Attendance</p>
                <p className="text-gray-900">{attendancePercentage}%</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Check className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Classes Attended</p>
                <p className="text-gray-900">{presentCount} / {totalClasses}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Classes Missed</p>
                <p className="text-gray-900">
                  {mockStudentAttendance.filter((r) => r.status === 'absent').length}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <X className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Attendance History</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Date</th>
                  <th className="px-6 py-3 text-left text-gray-600">Subject</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockStudentAttendance.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">
                      {new Date(record.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{record.subject}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${getStatusColor(
                          record.status
                        )}`}
                      >
                        {getStatusIcon(record.status)}
                        {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Teacher view
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Attendance Management</h1>
        <p className="text-gray-600">Mark and track student attendance</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Select Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-indigo-600" />
            <h2 className="text-gray-900">Student Attendance - {selectedSubject}</h2>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Save Attendance
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Student Name</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTeacherAttendance.map((record) => (
                <tr key={record.studentId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{record.studentName}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {getStatusIcon(record.status)}
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition">
                        Present
                      </button>
                      <button className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200 transition">
                        Late
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition">
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
