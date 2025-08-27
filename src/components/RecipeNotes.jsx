import { useState } from 'react';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

function RecipeNotes({ recipeId, notes, onNotesChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [noteText, setNoteText] = useState(notes || '');

  const handleSave = () => {
    onNotesChange(recipeId, noteText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNoteText(notes || '');
    setIsEditing(false);
  };

  const handleDelete = () => {
    setNoteText('');
    onNotesChange(recipeId, '');
    setIsEditing(false);
  };

  return (
    <div className="recipe-notes">
      <div className="notes-header">
        <h4>My Notes</h4>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="btn-icon-small">
            <PencilIcon className="icon-small" />
          </button>
        )}
      </div>
      
      {isEditing ? (
        <div className="notes-editor">
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add your personal notes, modifications, or cooking tips..."
            className="notes-textarea"
            rows={4}
          />
          <div className="notes-actions">
            <button onClick={handleSave} className="btn btn-primary btn-small">
              Save
            </button>
            <button onClick={handleCancel} className="btn btn-secondary btn-small">
              Cancel
            </button>
            {notes && (
              <button onClick={handleDelete} className="btn btn-outline btn-small">
                <TrashIcon className="btn-icon" />
                Delete
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="notes-display">
          {notes ? (
            <p className="notes-text">{notes}</p>
          ) : (
            <p className="notes-placeholder">Click to add your personal notes...</p>
          )}
        </div>
      )}
    </div>
  );
}

export default RecipeNotes;