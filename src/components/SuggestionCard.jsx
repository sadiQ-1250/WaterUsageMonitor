import React, { useState } from 'react';
import ModalView from './ModalView';
import '../styles/AdminQueries.css';

const SuggestionCard = ({ data, onReview, onSave, status }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="suggestion-card" onClick={() => setShowModal(true)}>
        <strong>{data.name} ({data.role})</strong>
        <p><em>{data.type}</em></p>
        <p>{data.description}</p>
        {status && <span className="status-tag">{status}</span>}
      </div>

      {showModal && (
        <ModalView title="Suggestion Details" onClose={() => setShowModal(false)}>
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Role:</strong> {data.role}</p>
          <p><strong>Type:</strong> {data.type}</p>
          <p><strong>Description:</strong> {data.description}</p>

          {!status && (
            <div className="card-actions">
              <button className="review-btn" onClick={() => { onReview(); setShowModal(false); }}>
                Mark as Reviewed
              </button>
              <button className="save-btn" onClick={() => { onSave(); setShowModal(false); }}>
                Save for Reference
              </button>
            </div>
          )}
        </ModalView>
      )}
    </>
  );
};

export default SuggestionCard;
