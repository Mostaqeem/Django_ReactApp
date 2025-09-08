import React from "react";

function Note({ note, onDelete }) {
    const formattedDate = new Date(note.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    return (
        <div className="note-container bg-white shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
            <h3 className="note-title text-lg font-semibold text-gray-800 mb-2">
                {note.title}
            </h3>
            <p className="note-content text-gray-600 mb-3">
                {note.content}
            </p>
            <p className="note-date text-sm text-gray-400 mb-4">
                {formattedDate}
            </p>
            <button
                className="delete-button bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-colors duration-200"
                onClick={() => onDelete(note.id)}
            >
                Delete
            </button>
        </div>

    );
}

export default Note;
