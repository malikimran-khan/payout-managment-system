import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaClock, FaCalendarAlt } from 'react-icons/fa';
import SEO from '../../../SEO';

export default function ShowEvent() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/events/all');
        setEvents(res.data);
        setError('');
      } catch (err) {
        setError('Failed to load events. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white px-4 py-10">
      <SEO title="Events | BroshTech Attendance System" description="Discover upcoming events at BroshTech. Stay informed about company events, workshops, and meetings with BroshTech attendance system." />
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#c0e640] drop-shadow-lg">
            🗓️ Brosh<span className="text-white">Tech</span> Events
          </h1>
          <p className="text-sm text-gray-300 mt-2">
            Get the latest updates on all our <span className="text-[#c0e640]">events</span> and <span className="text-[#c0e640]">announcements</span>.
          </p>
        </header>

        {loading ? (
          <div className="text-center">
            <div className="animate-spin h-10 w-10 border-t-2 border-b-2 border-[#c0e640] rounded-full mx-auto mb-4" />
            <p className="text-gray-300">Loading events...</p>
          </div>
        ) : error ? (
          <div className="text-center bg-white/10 border border-red-400 p-6 rounded-xl shadow-lg">
            <p className="text-red-300 font-semibold mb-2">❌ {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[#c0e640] text-[#033a45] px-4 py-2 rounded-full font-semibold hover:bg-lime-300 transition"
            >
              Retry
            </button>
          </div>
        ) : events.length === 0 ? (
          <p className="text-center text-gray-300">No events found.</p>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white/10 border border-white/20 p-6 rounded-2xl shadow-md hover:shadow-lg transition backdrop-blur-sm flex flex-col md:flex-row md:items-center md:justify-between"
              >
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#c0e640] mb-1">{event.title}</h2>
                  <p className="text-gray-200 mb-2">{event.description}</p>
                </div>
                <div className="text-sm text-gray-300 mt-4 md:mt-0 md:text-right md:min-w-[220px]">
                  <div className="flex items-center md:justify-end mb-1">
                    <FaCalendarAlt className="mr-2 text-[#c0e640]" />
                    {formatDate(event.updatedAt)}
                  </div>
                  <div className="flex items-center md:justify-end">
                    <FaClock className="mr-2 text-[#c0e640]" />
                    {formatTime(event.updatedAt)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <footer className="text-center mt-16 text-gray-400 text-sm border-t border-white/10 pt-6">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="text-[#c0e640] font-semibold">BroshTech</span>. All rights reserved.
          </p>
          <p className="italic mt-1">Empowering future with technology 🚀</p>
        </footer>
      </div>
    </div>
  );
}
