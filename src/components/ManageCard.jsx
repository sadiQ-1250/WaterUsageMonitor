import React from 'react';

import '../styles/ManageContent.css';



const ManageCard = ({ title, icon, description }) => (
  <div className="manage-card">
    <div className="manage-card-icon">{icon}</div>
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
);

export default ManageCard;
