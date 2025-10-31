import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTopics, deleteTopic } from '../api/topics';

export default function ManagerTopics() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    setLoading(true);
    fetchTopics()
      .then(res => { if (res.success) setTopics(res.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (slug) => {
    if (!confirm('Delete this topic?')) return;
    setDeleting(slug);
    try {
      await deleteTopic(slug);
      load();
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Manager: Topics</h1>
        <Link to="/manager/topics/new" className="px-3 py-2 bg-green-700 text-white rounded">New Topic</Link>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : topics.length === 0 ? (
        <div>No topics yet.</div>
      ) : (
        <div className="space-y-3">
          {topics.map(t => (
            <div key={t.slug} className="flex items-center justify-between bg-white p-3 rounded shadow">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-sm text-gray-600">{t.shortDescription}</div>
              </div>
              <div className="flex items-center gap-2">
                <Link to={`/topic/${t.slug}`} className="px-2 py-1 text-sm border rounded">View</Link>
                <Link to={`/manager/topics/${t.slug}/edit`} className="px-2 py-1 text-sm bg-blue-600 text-white rounded">Edit</Link>
                <button disabled={deleting===t.slug} onClick={() => handleDelete(t.slug)} className="px-2 py-1 text-sm bg-red-600 text-white rounded">{deleting===t.slug? 'Deleting...' : 'Delete'}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


