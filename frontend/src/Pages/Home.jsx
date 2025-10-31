import React, { useEffect, useState } from 'react';
import TopicCard from '../components/TopicCard';
import { fetchTopics } from '../api/topics';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTopics()
      .then(res => { if (res.success) setTopics(res.data); })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center p-10">Loading...</div>;

  return (
    <div>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold mb-6">Topics</motion.h1>

      {topics.length === 0 ? (
        <div className="text-center p-10 text-gray-600">No topics yet.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map(t => <TopicCard key={t.slug} topic={t} />)}
        </div>
      )}

      {/* FAB for managers */}
      {user && user.role === 'manager' && (
        <button
          onClick={() => navigate('/manager/topics/new')}
          className="fixed right-6 bottom-6 h-12 w-12 rounded-full bg-green-700 text-white shadow-lg flex items-center justify-center text-2xl"
          title="Add Topic"
        >+
        </button>
      )}
    </div>
  );
}
