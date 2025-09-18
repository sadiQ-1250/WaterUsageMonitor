import React from 'react';
import '../styles/ModalAlerts.css';

const ModalView = ({ title, children, onClose }) => (
  <div className="modal-overlay">
    <div className="modal-box">
      <div className="modal-header">
        <h4>{title}</h4>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="modal-body">{children}</div>
    </div>
  </div>
);

export default ModalView;
