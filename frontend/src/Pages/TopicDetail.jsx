import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchTopicBySlug, deleteTopic } from '../api/topics';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function TopicDetail() {
  const { slug } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTopicBySlug(slug)
      .then(res => { if (res.success) setTopic(res.data); })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="text-center p-10">Loading...</div>;
  if (!topic) return <div className="text-center p-10">Topic not found</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="inline-block mb-4 text-sm text-green-700">← Back to topics</Link>

      <motion.h1 initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-2xl font-bold mb-3">{topic.title}</motion.h1>

      {topic.images && topic.images.length > 0 && (
        <div className="space-y-4 mb-6">
          {topic.images.map((src, idx) => (
            <motion.img
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              src={src}
              alt={`${topic.title}-${idx}`}
              className="w-full rounded-lg shadow-md object-cover"
            />
          ))}
        </div>
      )}

      <div className="prose max-w-none">
        {/* content may be HTML; render safely if you control content.
            For now we render as HTML trusting backend content. */}
        <div dangerouslySetInnerHTML={{ __html: topic.content }} />
      </div>

      {user && user.role === 'manager' && (
        <div className="mt-6 flex gap-3">
          <button
            className="px-3 py-2 bg-blue-600 text-white rounded"
            onClick={() => navigate(`/manager/topics/${slug}/edit`)}
          >Edit</button>
          <button
            className="px-3 py-2 bg-red-600 text-white rounded"
            onClick={async ()=>{
              if (!confirm('Delete this topic?')) return;
              await deleteTopic(slug);
              navigate('/');
            }}
          >Delete</button>
        </div>
      )}
    </div>
  );
}
