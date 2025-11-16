import React from 'react';
import TableResponse from './TableResponse';

function ChatWindow({ messages, isLoading }) {
  return (
    <div className="flex flex-col space-y-4 p-4">
      {messages.map(m => (
        <div key={m.id} className={`max-w-3xl ${m.role === 'user' ? 'ml-auto text-right' : ''}`}>
          {/* TEXT MESSAGE */}
          {m.type === 'text' && (
            <div
              className={`inline-block p-3 rounded ${
                m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              {m.content}
            </div>
          )}

          {/* TABLE MESSAGE */}
          {m.structured && (
            <div className="mt-2">
              <TableResponse columns={m.structured.columns} rows={m.structured.rows} />
            </div>
          )}
        </div>
      ))}

      {/* LOADER */}
      {isLoading && (
        <div className="text-gray-500 dark:text-gray-300 animate-pulse">Thinking...</div>
      )}
    </div>
  );
}

export default ChatWindow;
