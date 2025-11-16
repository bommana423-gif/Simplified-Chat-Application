// frontend/src/components/AnswerFeedback.js
import React from 'react';
import PropTypes from 'prop-types';

export default function AnswerFeedback({ onFeedback }) {
  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => onFeedback('like')} className="px-2 py-1 border rounded">
        👍
      </button>

      <button
        type="button"
        onClick={() => onFeedback('dislike')}
        className="px-2 py-1 border rounded"
      >
        👎
      </button>
    </div>
  );
}

// ✅ Fix ESLint: Add prop validation
AnswerFeedback.propTypes = {
  onFeedback: PropTypes.func.isRequired,
};
