'use client';

import { useState, useEffect } from 'react';

type Notice = {
  _id: string;
  title: string;
  body: string;
  createdAt: string;
};

export default function NoticeManager() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 1. Fetch Notices (READ)
  const fetchNotices = async () => {
    const res = await fetch('/api/notice');
    const data = await res.json();
    setNotices(data);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // 2. Add or Update Notice (CREATE / UPDATE)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const method = editingId ? 'PUT' : 'POST';
    const payload = editingId ? { id: editingId, title, body } : { title, body };

    const res = await fetch('/api/notice', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setTitle('');
      setBody('');
      setEditingId(null);
      fetchNotices();
    }
    setLoading(false);
  };

  // 3. Delete Notice (DELETE)
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this notice?')) return;
    
    const res = await fetch(`/api/notice?id=${id}`, { method: 'DELETE' });
    if (res.ok) fetchNotices();
  };

  // Handle Edit Click
  const startEdit = (notice: Notice) => {
    setEditingId(notice._id);
    setTitle(notice.title);
    setBody(notice.body);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-green-800 mb-8 text-center">
          Madrasah Notice Management
        </h1>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-10 border-t-4 border-green-600">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            {editingId ? 'Edit Notice' : 'Post New Notice'}
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Notice Title"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Notice Details..."
              rows={4}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:bg-gray-400"
              >
                {loading ? 'Processing...' : editingId ? 'Update Notice' : 'Post Notice'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => { setEditingId(null); setTitle(''); setBody(''); }}
                  className="px-6 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>

        {/* List Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Notices</h2>
          {notices.length === 0 && <p className="text-gray-500 italic text-center">No notices found.</p>}
          
          {notices.map((notice) => (
            <div key={notice._id} className="bg-white p-5 rounded-lg shadow border-l-4 border-green-500 flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">{notice.title}</h3>
                <p className="text-gray-600 mt-1">{notice.body}</p>
                <span className="text-xs text-gray-400 mt-3 block">
                  {new Date(notice.createdAt).toLocaleDateString('en-GB', { 
                    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
                  })}
                </span>
              </div>
              <div className="flex flex-col gap-2 ml-4">
                <button 
                  onClick={() => startEdit(notice)}
                  className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded text-sm font-medium border border-blue-600"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(notice._id)}
                  className="text-red-600 hover:bg-red-50 px-3 py-1 rounded text-sm font-medium border border-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}