import React, { useState } from 'react';
import SuggestionForm from './SuggestionForm';

const OperationQueries = () => {
  const [showForm, setShowForm] = useState(false);
  const [submittedQueries, setSubmittedQueries] = useState([]);

  const handleSubmit = (query) => {
    setSubmittedQueries(prev => [query, ...prev]);
    setShowForm(false);
  };

  return (
    <div className="admin-section">
      <h3>❓ Queries & Suggestions</h3>
      <button className="raise-btn" onClick={() => setShowForm(true)}>Raise a Suggestion</button>

      {showForm && <SuggestionForm onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}

      <div className="query-list">
        {submittedQueries.length === 0 ? (
          <p>No suggestions submitted yet.</p>
        ) : (
          submittedQueries.map((q, idx) => (
            <div key={idx} className="query-card">
              <strong>{q.name} ({q.role})</strong>
              <p><em>{q.type}</em>: {q.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OperationQueries;
