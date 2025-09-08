import { useState, useEffect, use } from "react";
import api from "../api";
import Note from "../components/Note";
function Home() {
    const [notes, setNotes] = useState([]);  // Notes are initialized as an empty list
    const [content, setContent] = useState(""); //initialized as an empty string
    const [title, setTitle] = useState(""); //initialized as an empty string


    useEffect(() => {
        getNotes(); //fetch notes when the component mounts
    }, []);

    const createNote = async (e) => {
        e.preventDefault(); //prevent the default form submission behavior
        api.post("/api/notes/", { title, content }).then((response) => {
            if (response.status === 201) {
                alert("Note created successfully");
                setTitle(""); //clear the title input
                setContent(""); //clear the content input
            } else {
                alert("Failed to create note");
            }
            getNotes(); //refresh the notes after creation
        }).catch((error) => {
            alert(error.response.data.detail);
        });
    }

    const getNotes = async () => {
        api.get("/api/notes/")
            .then((response) => response.data)
            .then((data) => { setNotes(data); console.log(data) })
            .catch((error) => alert("An error occurred while fetching."));
    }

    const deleteNote = async (id) => {
        api.delete(`/api/notes/${id}/`)
            .then(res => {
                if (res.status === 204) {
                    alert("Note deleted successfully");
                } else
                    alert("failed to delete note");
                getNotes(); //refresh the notes after deletion
            }).catch((error) => {
                alert(error.response.data.detail);
            });
    }




    return (
        <div className="max-w-2xl mx-auto p-6 bg-gray-50 rounded-xl shadow-md">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Notes</h1>

            <h2 className="text-xl font-semibold text-gray-700 mb-4">Create a note</h2>

            <form onSubmit={createNote} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-600 mb-1">
                        Title:
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        required
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-600 mb-1">
                        Content:
                    </label>
                    <textarea
                        id="content"
                        value={content}
                        required
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none h-28 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    Create Note
                </button>
            </form>

            <div className="mt-8 space-y-4">
                {notes.map((note) => (
                    <Note key={note.id} note={note} onDelete={deleteNote} />
                ))}
            </div>
        </div>

    )
}

export default Home;