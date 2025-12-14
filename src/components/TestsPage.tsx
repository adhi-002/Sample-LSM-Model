import { useState } from "react";
import { User } from "../App";
import {
  FileText,
  Clock,
  Calendar,
  Plus,
  CheckCircle,
} from "lucide-react";

interface Test {
  id: string;
  title: string;
  subject: string;
  date: string;
  duration: string;
  totalMarks: number;
  status: "upcoming" | "completed" | "graded";
  score?: number;
}

const mockStudentTests: Test[] = [
  {
    id: "1",
    title: "Algebra Final Exam",
    subject: "Mathematics",
    date: "2024-12-20",
    duration: "2 hours",
    totalMarks: 100,
    status: "upcoming",
  },
  {
    id: "2",
    title: "Mechanics Quiz",
    subject: "Physics",
    date: "2024-12-18",
    duration: "30 minutes",
    totalMarks: 20,
    status: "upcoming",
  },
  {
    id: "3",
    title: "Organic Chemistry Test",
    subject: "Chemistry",
    date: "2024-12-10",
    duration: "1.5 hours",
    totalMarks: 50,
    status: "graded",
    score: 42,
  },
  {
    id: "4",
    title: "Cell Biology Exam",
    subject: "Biology",
    date: "2024-12-08",
    duration: "2 hours",
    totalMarks: 100,
    status: "graded",
    score: 88,
  },
  {
    id: "5",
    title: "Literature Analysis",
    subject: "English",
    date: "2024-12-05",
    duration: "1 hour",
    totalMarks: 50,
    status: "graded",
    score: 41,
  },
];

const mockTeacherTests: Test[] = [
  {
    id: "1",
    title: "Algebra Final Exam",
    subject: "Mathematics",
    date: "2024-12-20",
    duration: "2 hours",
    totalMarks: 100,
    status: "upcoming",
  },
  {
    id: "2",
    title: "Trigonometry Quiz",
    subject: "Mathematics",
    date: "2024-12-15",
    duration: "30 minutes",
    totalMarks: 20,
    status: "completed",
  },
  {
    id: "3",
    title: "Calculus Mid-Term",
    subject: "Mathematics",
    date: "2024-11-15",
    duration: "2 hours",
    totalMarks: 100,
    status: "graded",
  },
];

interface TestsPageProps {
  user: User;
}

export default function TestsPage({ user }: TestsPageProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTest, setNewTest] = useState({
    title: "",
    subject: "Mathematics",
    date: "",
    duration: "",
    totalMarks: 100,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-yellow-100 text-yellow-700";
      case "graded":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Test "${newTest.title}" created successfully!`);
    setShowCreateModal(false);
    setNewTest({
      title: "",
      subject: "Mathematics",
      date: "",
      duration: "",
      totalMarks: 100,
    });
  };

  if (user.role === "student") {
    const upcomingTests = mockStudentTests.filter(
      (t) => t.status === "upcoming",
    );
    const gradedTests = mockStudentTests.filter(
      (t) => t.status === "graded",
    );
    const averageScore =
      gradedTests.length > 0
        ? Math.round(
            gradedTests.reduce(
              (sum, test) =>
                sum +
                ((test.score || 0) / test.totalMarks) * 100,
              0,
            ) / gradedTests.length,
          )
        : 0;

    return (
      <div>
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Tests & Exams</h1>
          <p className="text-gray-600">
            View your scheduled tests and results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">
                  Upcoming Tests
                </p>
                <p className="text-gray-900">
                  {upcomingTests.length}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">
                  Completed Tests
                </p>
                <p className="text-gray-900">
                  {gradedTests.length}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">
                  Average Score
                </p>
                <p className="text-gray-900">{averageScore}%</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {upcomingTests.length > 0 && (
          <div className="mb-6">
            <h2 className="text-gray-900 mb-4">
              Upcoming Tests
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingTests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-gray-900">
                      {test.title}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${getStatusColor(test.status)}`}
                    >
                      {test.status.charAt(0).toUpperCase() +
                        test.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {test.subject}
                  </p>
                  <div className="flex items-center gap-4 text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(test.date).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{test.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>{test.totalMarks} marks</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">All Tests</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Test
                  </th>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Subject
                  </th>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-gray-600">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockStudentTests.map((test) => (
                  <tr
                    key={test.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-gray-900">
                      {test.title}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {test.subject}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(test.date).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {test.duration}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full ${getStatusColor(test.status)}`}
                      >
                        {test.status.charAt(0).toUpperCase() +
                          test.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      {test.score !== undefined
                        ? `${test.score} / ${test.totalMarks}`
                        : "-"}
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">
            Tests Management
          </h1>
          <p className="text-gray-600">
            Create and manage tests for your students
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus className="w-5 h-5" />
          Create Test
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-gray-900">All Tests</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">
                  Test
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Total Marks
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTeacherTests.map((test) => (
                <tr key={test.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">
                    {test.title}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {test.subject}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(test.date).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {test.duration}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {test.totalMarks}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full ${getStatusColor(test.status)}`}
                    >
                      {test.status.charAt(0).toUpperCase() +
                        test.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-indigo-600 hover:text-indigo-700">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Test Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-gray-900 mb-4">
              Create New Test
            </h2>

            <form
              onSubmit={handleCreateTest}
              className="space-y-4"
            >
              <div>
                <label className="block text-gray-700 mb-2">
                  Test Title
                </label>
                <input
                  type="text"
                  value={newTest.title}
                  onChange={(e) =>
                    setNewTest({
                      ...newTest,
                      title: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Subject
                </label>
                <select
                  value={newTest.subject}
                  onChange={(e) =>
                    setNewTest({
                      ...newTest,
                      subject: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="Mathematics">
                    Mathematics
                  </option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={newTest.date}
                  onChange={(e) =>
                    setNewTest({
                      ...newTest,
                      date: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  value={newTest.duration}
                  onChange={(e) =>
                    setNewTest({
                      ...newTest,
                      duration: e.target.value,
                    })
                  }
                  placeholder="e.g., 2 hours"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Total Marks
                </label>
                <input
                  type="number"
                  value={newTest.totalMarks}
                  onChange={(e) =>
                    setNewTest({
                      ...newTest,
                      totalMarks: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Create Test
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}