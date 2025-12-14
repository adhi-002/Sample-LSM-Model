import { User } from '../App';
import { Award, TrendingUp, BookOpen } from 'lucide-react';

interface Mark {
  subject: string;
  exam: string;
  score: number;
  totalMarks: number;
  grade: string;
  date: string;
}

interface StudentMarks {
  studentId: string;
  studentName: string;
  subject: string;
  score: number;
  totalMarks: number;
  grade: string;
}

const mockStudentMarks: Mark[] = [
  { subject: 'Mathematics', exam: 'Mid-Term', score: 85, totalMarks: 100, grade: 'A', date: '2024-11-15' },
  { subject: 'Physics', exam: 'Mid-Term', score: 78, totalMarks: 100, grade: 'B+', date: '2024-11-16' },
  { subject: 'Chemistry', exam: 'Mid-Term', score: 92, totalMarks: 100, grade: 'A+', date: '2024-11-17' },
  { subject: 'Biology', exam: 'Mid-Term', score: 88, totalMarks: 100, grade: 'A', date: '2024-11-18' },
  { subject: 'English', exam: 'Mid-Term', score: 81, totalMarks: 100, grade: 'A-', date: '2024-11-19' },
  { subject: 'Mathematics', exam: 'Quiz 1', score: 18, totalMarks: 20, grade: 'A', date: '2024-10-05' },
  { subject: 'Physics', exam: 'Quiz 1', score: 16, totalMarks: 20, grade: 'B+', date: '2024-10-06' },
];

const mockTeacherMarks: StudentMarks[] = [
  { studentId: '1', studentName: 'Alex Johnson', subject: 'Mathematics', score: 85, totalMarks: 100, grade: 'A' },
  { studentId: '2', studentName: 'Sarah Williams', subject: 'Mathematics', score: 92, totalMarks: 100, grade: 'A+' },
  { studentId: '3', studentName: 'Michael Brown', subject: 'Mathematics', score: 76, totalMarks: 100, grade: 'B+' },
  { studentId: '4', studentName: 'Emma Davis', subject: 'Mathematics', score: 88, totalMarks: 100, grade: 'A' },
  { studentId: '5', studentName: 'James Wilson', subject: 'Mathematics', score: 94, totalMarks: 100, grade: 'A+' },
];

interface MarksPageProps {
  user: User;
}

export default function MarksPage({ user }: MarksPageProps) {
  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-700';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-700';
    if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  if (user.role === 'student') {
    const totalMarks = mockStudentMarks.reduce((sum, mark) => sum + mark.score, 0);
    const totalPossible = mockStudentMarks.reduce((sum, mark) => sum + mark.totalMarks, 0);
    const averagePercentage = Math.round((totalMarks / totalPossible) * 100);
    const averageGrade = averagePercentage >= 90 ? 'A+' : averagePercentage >= 85 ? 'A' : averagePercentage >= 80 ? 'A-' : averagePercentage >= 75 ? 'B+' : 'B';

    return (
      <div>
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">My Marks</h1>
          <p className="text-gray-600">View your exam scores and grades</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Average Score</p>
                <p className="text-gray-900">{averagePercentage}%</p>
              </div>
              <div className="bg-indigo-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Average Grade</p>
                <p className="text-gray-900">{averageGrade}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Exams</p>
                <p className="text-gray-900">{mockStudentMarks.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Exam Results</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Subject</th>
                  <th className="px-6 py-3 text-left text-gray-600">Exam</th>
                  <th className="px-6 py-3 text-left text-gray-600">Score</th>
                  <th className="px-6 py-3 text-left text-gray-600">Grade</th>
                  <th className="px-6 py-3 text-left text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockStudentMarks.map((mark, index) => {
                  const percentage = Math.round((mark.score / mark.totalMarks) * 100);
                  
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{mark.subject}</td>
                      <td className="px-6 py-4 text-gray-700">{mark.exam}</td>
                      <td className="px-6 py-4 text-gray-900">
                        {mark.score} / {mark.totalMarks}
                        <span className="text-gray-500 ml-2">({percentage}%)</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full ${getGradeColor(mark.grade)}`}>
                          {mark.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(mark.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  );
                })}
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
        <h1 className="text-gray-900 mb-2">Marks Management</h1>
        <p className="text-gray-600">Enter and manage student marks</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">Select Subject</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="English">English</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Select Exam</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="Mid-Term">Mid-Term Examination</option>
              <option value="Final">Final Examination</option>
              <option value="Quiz 1">Quiz 1</option>
              <option value="Quiz 2">Quiz 2</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-gray-900">Student Marks - Mathematics</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Save Marks
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Student Name</th>
                <th className="px-6 py-3 text-left text-gray-600">Score</th>
                <th className="px-6 py-3 text-left text-gray-600">Total Marks</th>
                <th className="px-6 py-3 text-left text-gray-600">Grade</th>
                <th className="px-6 py-3 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTeacherMarks.map((mark) => {
                const percentage = Math.round((mark.score / mark.totalMarks) * 100);
                
                return (
                  <tr key={mark.studentId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{mark.studentName}</td>
                    <td className="px-6 py-4">
                      <input
                        type="number"
                        defaultValue={mark.score}
                        min="0"
                        max={mark.totalMarks}
                        className="w-20 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </td>
                    <td className="px-6 py-4 text-gray-700">{mark.totalMarks}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full ${getGradeColor(mark.grade)}`}>
                        {mark.grade} ({percentage}%)
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-700">
                        Update
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
