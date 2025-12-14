import { useState } from 'react';
import { User } from '../App';
import { Video, Upload, Lock, Play, Clock } from 'lucide-react';

interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  subscribersOnly: boolean;
  uploadedBy: string;
  uploadedAt: string;
}

interface VideosPageProps {
  user: User;
}

const mockVideos: VideoItem[] = [
  {
    id: '1',
    title: 'Introduction to Algebra',
    description: 'Learn the basics of algebraic expressions and equations',
    duration: '24:30',
    thumbnail: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400',
    subscribersOnly: false,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '2 days ago',
  },
  {
    id: '2',
    title: 'Advanced Calculus - Derivatives',
    description: 'Deep dive into derivative concepts and applications',
    duration: '45:15',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
    subscribersOnly: true,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '1 week ago',
  },
  {
    id: '3',
    title: 'Chemistry: Periodic Table',
    description: 'Understanding elements and their properties',
    duration: '32:45',
    thumbnail: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400',
    subscribersOnly: false,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '3 days ago',
  },
  {
    id: '4',
    title: 'Physics: Quantum Mechanics',
    description: 'Introduction to quantum theory and applications',
    duration: '56:20',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400',
    subscribersOnly: true,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '5 days ago',
  },
  {
    id: '5',
    title: 'Biology: Cell Structure',
    description: 'Explore the building blocks of life',
    duration: '28:10',
    thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400',
    subscribersOnly: false,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '1 day ago',
  },
  {
    id: '6',
    title: 'Advanced Programming Concepts',
    description: 'Master data structures and algorithms',
    duration: '1:12:30',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
    subscribersOnly: true,
    uploadedBy: 'Dr. Emily Chen',
    uploadedAt: '4 days ago',
  },
];

export default function VideosPage({ user }: VideosPageProps) {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    subscribersOnly: false,
  });

  const canViewVideo = (video: VideoItem) => {
    if (!video.subscribersOnly) return true;
    if (user.role === 'teacher') return true;
    return user.isSubscribed;
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock upload - in real app would upload to server
    alert(`Video "${newVideo.title}" uploaded successfully!`);
    setShowUploadModal(false);
    setNewVideo({ title: '', description: '', subscribersOnly: false });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Video Library</h1>
          <p className="text-gray-600">
            {user.role === 'teacher'
              ? 'Manage and upload course videos'
              : 'Access your course materials'}
          </p>
        </div>
        
        {user.role === 'teacher' && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Upload className="w-5 h-5" />
            Upload Video
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockVideos.map((video) => {
          const canView = canViewVideo(video);
          
          return (
            <div
              key={video.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {video.duration}
                </div>
                {video.subscribersOnly && (
                  <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Premium
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="text-gray-900 mb-2">{video.title}</h3>
                <p className="text-gray-600 mb-3 line-clamp-2">{video.description}</p>
                
                <div className="flex items-center justify-between text-gray-500 mb-3">
                  <span>{video.uploadedBy}</span>
                  <span>{video.uploadedAt}</span>
                </div>
                
                {canView ? (
                  <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                    <Play className="w-4 h-4" />
                    Watch Video
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full flex items-center justify-center gap-2 bg-gray-300 text-gray-500 py-2 rounded-lg cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4" />
                    Premium Only
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-gray-900 mb-4">Upload New Video</h2>
            
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Video Title</label>
                <input
                  type="text"
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  value={newVideo.description}
                  onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Video File</label>
                <input
                  type="file"
                  accept="video/*"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="subscribersOnly"
                  checked={newVideo.subscribersOnly}
                  onChange={(e) => setNewVideo({ ...newVideo, subscribersOnly: e.target.checked })}
                  className="w-4 h-4 text-indigo-600"
                />
                <label htmlFor="subscribersOnly" className="text-gray-700">
                  Premium subscribers only
                </label>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
