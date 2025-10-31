import React from 'react';
import ManagerTopicForm from './ManagerTopicForm';

export default function ManagerNewTopic() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Create Topic</h1>
      <ManagerTopicForm mode="new" />
    </div>
  );
}


