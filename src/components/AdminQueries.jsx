import React, { useState } from 'react';
import SuggestionCard from './SuggestionCard';
import '../styles/AdminQueries.css';

const AdminQueries = () => {
  const [incomingSuggestions, setIncomingSuggestions] = useState([
    {
      id: 1,
      name: 'Operator A',
      role: 'Operator',
      type: 'Sensor Issue',
      description: 'Sensor #12 is giving inconsistent readings.',
    },
    {
      id: 2,
      name: 'Operator B',
      role: 'Operator',
      type: 'UI Feedback',
      description: 'The zone selector dropdown is hard to use on mobile.',
    },
  ]);

  const [reviewedSuggestions, setReviewedSuggestions] = useState([]);
  const [savedSuggestions, setSavedSuggestions] = useState([]);

  const handleReview = (id) => {
    const item = incomingSuggestions.find(s => s.id === id);
    setIncomingSuggestions(prev => prev.filter(s => s.id !== id));
    setReviewedSuggestions(prev => [item, ...prev]);
  };

  const handleSave = (id) => {
    const item = incomingSuggestions.find(s => s.id === id);
    setIncomingSuggestions(prev => prev.filter(s => s.id !== id));
    setSavedSuggestions(prev => [item, ...prev]);
  };

  return (
    <div className="admin-section">
      <h3>📥 Incoming Suggestions</h3>
      <div className="suggestion-list">
        {incomingSuggestions.length === 0 ? (
          <p>No new suggestions.</p>
        ) : (
          incomingSuggestions.map(s => (
            <SuggestionCard
              key={s.id}
              data={s}
              onReview={() => handleReview(s.id)}
              onSave={() => handleSave(s.id)}
            />
          ))
        )}
      </div>

      <h3>✅ Reviewed Suggestions</h3>
      <div className="suggestion-list">
        {reviewedSuggestions.map(s => (
          <SuggestionCard key={s.id} data={s} status="Reviewed" />
        ))}
      </div>

      <h3>📚 Saved for Reference</h3>
      <div className="suggestion-list">
        {savedSuggestions.map(s => (
          <SuggestionCard key={s.id} data={s} status="Saved" />
        ))}
      </div>
    </div>
  );
};

export default AdminQueries;
