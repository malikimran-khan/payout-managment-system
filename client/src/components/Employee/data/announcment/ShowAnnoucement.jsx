import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SEO from '../../../SEO';

export default function ShowAnnouncement() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/announcements/all');
      setAnnouncements(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load announcements. Please try again later.' , err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white px-4 py-10">
      <SEO title="Announcements | BroshTech Attendance System" description="Stay updated with the latest announcements from BroshTech. Company news, updates, and important information for employees and owners." />
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-[#c0e640] drop-shadow-lg">
          📢 Brosh<span className="text-white">Tech</span> Announcements
        </h1>
        <p className="text-gray-300 mt-2 text-sm">
          Stay informed with our latest <span className="text-[#c0e640]">updates</span> and <span className="text-[#c0e640]">events</span>
        </p>
      </header>

      {/* Content */}
      <div className="max-w-5xl mx-auto">
        {loading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#c0e640] mx-auto mb-4" />
            <p className="text-gray-300">Loading announcements...</p>
          </div>
        ) : error ? (
          <div className="text-center bg-white/10 border border-red-400 p-6 rounded-xl shadow-lg">
            <p className="text-red-300 font-semibold mb-2">❌ {error}</p>
            <button
              onClick={fetchAnnouncements}
              className="bg-[#c0e640] text-[#033a45] px-4 py-2 rounded-full font-semibold hover:bg-lime-300 transition"
            >
              Retry
            </button>
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center text-gray-300">No announcements available.</div>
        ) : (
          <div className="space-y-6">
            {announcements.map((a) => (
              <div
                key={a._id}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-md hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#c0e640] font-medium">
                    📅 {formatDate(a.createdAt)}
                  </span>
                </div>
                <p className="text-gray-200 whitespace-pre-line leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center mt-16 text-gray-400 text-sm border-t border-white/10 pt-6">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="text-[#c0e640] font-semibold">BroshTech</span>. All rights reserved.
        </p>
        <p className="mt-1 italic">Empowering teams with smart solutions ⚙️</p>
      </footer>
    </div>
  );
}
