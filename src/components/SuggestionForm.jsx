  import React, { useState } from 'react';
  import '../styles/SuggestionForm.css';

  const SuggestionForm = ({ onSubmit, onClose }) => {
    const [type, setType] = useState('');
    const [description, setDescription] = useState('');

    const user = {
      name: 'Operator A',
      role: 'Operator',
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (type && description) {
        onSubmit({ ...user, type, description });
      }
    };

    return (
      <div className="form-overlay">
        <div className="form-box">
          <h4>Raise a Suggestion</h4>
          <form onSubmit={handleSubmit}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Role:</strong> {user.role}</p>

            <label>Type of Suggestion</label>
            <input type="text" value={type} onChange={e => setType(e.target.value)} required />

            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} required />

            <div className="form-actions">
              <button type="submit">Submit</button>
              <button type="button" onClick={onClose}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  export default SuggestionForm;
// import React, { useState } from 'react';
// import '../styles/SuggestionForm.css';

// const OperatorSuggestions = () => {
//   const [showForm, setShowForm] = useState(false);
//   const [type, setType] = useState('');
//   const [description, setDescription] = useState('');
//   const [submittedSuggestions, setSubmittedSuggestions] = useState([]);

//   const user = {
//     name: 'Operator A',
//     role: 'Operator',
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (type && description) {
//       const newSuggestion = { ...user, type, description };
//       setSubmittedSuggestions([...submittedSuggestions, newSuggestion]);
//       setType('');
//       setDescription('');
//       setShowForm(false);
//     }
//   };

//   return (
//     <div className="admin-section">
//       <h3>💡 Suggestions</h3>

//       {!showForm && (
//         <button className="raise-btn" onClick={() => setShowForm(true)}>
//           Raise a Suggestion
//         </button>
//       )}

//       {showForm && (
//         <div className="form-overlay">
//           <div className="form-box">
//             <h4>Raise a Suggestion</h4>
//             <form onSubmit={handleSubmit}>
//               <p><strong>Name:</strong> {user.name}</p>
//               <p><strong>Role:</strong> {user.role}</p>

//               <label>Type of Suggestion</label>
//               <input
//                 type="text"
//                 value={type}
//                 onChange={(e) => setType(e.target.value)}
//                 required
//               />

//               <label>Description</label>
//               <textarea
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 required
//               />

//               <div className="form-actions">
//                 <button type="submit">Submit</button>
//                 <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       <div className="query-list">
//         {submittedSuggestions.map((sug, index) => (
//           <div key={index} className="query-card">
//             <p><strong>{sug.type}</strong></p>
//             <p>{sug.description}</p>
//             <p><em>By {sug.name} ({sug.role})</em></p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OperatorSuggestions;
