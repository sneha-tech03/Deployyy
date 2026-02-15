const API = "http://localhost:4000/api/notes";

async function fetchNotes() {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("notesList");
    list.innerHTML = "";

    data.forEach(note => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${note.text}
            <button onclick="deleteNote(${note.id})">X</button>
        `;
        list.appendChild(li);
    });
}

async function addNote() {
    const input = document.getElementById("noteInput");
    const text = input.value;

    if (!text) return;

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
    });

    input.value = "";
    fetchNotes();
}

async function deleteNote(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    fetchNotes();
}

fetchNotes();
