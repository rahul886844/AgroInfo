import React from 'react';
import ManagerTopicForm from './ManagerTopicForm';

export default function ManagerEditTopic() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Edit Topic</h1>
      <ManagerTopicForm mode="edit" />
    </div>
  );
}


