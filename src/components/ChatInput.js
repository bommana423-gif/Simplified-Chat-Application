import React, { useState } from 'react';
import PropTypes from 'prop-types';

function ChatInput({ onSend }) {
  const [text, setText] = useState('');

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (text.trim()) onSend(text);
        setText('');
      }}
    >
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-2 border rounded"
        placeholder="Type your message..."
      />
    </form>
  );
}

// ✅ Fix ESLint: Add validation
ChatInput.propTypes = {
  onSend: PropTypes.func.isRequired,
};

export default ChatInput;
