import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home';
import TopicDetail from './Pages/TopicDetail';
import ManagerTopics from './Pages/ManagerTopics';
import ManagerNewTopic from './Pages/ManagerNewTopic';
import ManagerEditTopic from './Pages/ManagerEditTopic';
import SignIn from './Pages/SignIn';
import SignUp from './Pages/SignUp';
import { useAuth } from './context/AuthContext';
export default function App() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-green-700 text-white p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="font-semibold text-xl">AgriBlog</Link>
          <div className="flex items-center gap-4 text-sm">
            {!user ? (
              <>
                <Link to="/signin" className="underline">Sign In</Link>
                <Link to="/signup" className="underline">Sign Up</Link>
              </>
            ) : (
              <>
                <span>Hello, {user.name} ({user.role})</span>
                <button onClick={logout} className="underline">Logout</button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic/:slug" element={<TopicDetail />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/manager/topics" element={<ManagerTopics />} />
          <Route path="/manager/topics/new" element={<ManagerNewTopic />} />
          <Route path="/manager/topics/:slug/edit" element={<ManagerEditTopic />} />
        </Routes>
      </main>
    </div>
  );
}
