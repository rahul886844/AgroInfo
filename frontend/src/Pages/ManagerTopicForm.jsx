import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createTopic, fetchTopicBySlug, updateTopic } from '../api/topics';

export default function ManagerTopicForm({ mode }) {
  const isEdit = mode === 'edit';
  const { slug } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', shortDescription: '', content: '' });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && slug) {
      setLoading(true);
      fetchTopicBySlug(slug)
        .then(res => { if (res.success) {
          setForm({ title: res.data.title, shortDescription: res.data.shortDescription, content: res.data.content });
        }})
        .finally(() => setLoading(false));
    }
  }, [isEdit, slug]);

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const onFiles = (e) => setFiles(Array.from(e.target.files || []));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) {
        await updateTopic(slug, { ...form, images: files });
      } else {
        await createTopic({ ...form, images: files });
      }
      navigate('/manager/topics');
    } catch (err) {
      console.error(err);
      alert('Error saving topic');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={onChange}
          className="w-full border border-gray-300 rounded p-2 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Short Description</label>
        <textarea
          name="shortDescription"
          value={form.shortDescription}
          onChange={onChange}
          className="w-full border border-gray-300 rounded p-2 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
          rows={2}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Content (HTML supported)</label>
        <textarea
          name="content"
          value={form.content}
          onChange={onChange}
          className="w-full border border-gray-300 rounded p-2 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
          rows={8}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Images</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={onFiles}
          className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
        />
        <div className="text-xs text-gray-600 mt-1">Selecting files will {isEdit ? 'replace' : 'set'} images.</div>
      </div>
      <div className="flex gap-2">
        <button disabled={saving} type="submit" className="px-4 py-2 bg-green-700 text-white rounded">{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  );
}


