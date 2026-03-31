import React, { useState } from 'react'

const Note = () => {

  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [editIndex, setEditIndex] = useState(null)
  function addNote() {
    if (!title || !body) return;

    if (editIndex !== null) {
      const updatedNotes = [...notes]
      updatedNotes[editIndex] = { title, body }
      setNotes(updatedNotes)
      setEditIndex(null)
    } else {
      setNotes([...notes, { title, body }])
    }

    setTitle('')
    setBody('')
  }
  function deleteNote(index) {
    const filtered = notes.filter((_, i) => i !== index)
    setNotes(filtered)
  }
  function editNote(index) {
    setTitle(notes[index].title)
    setBody(notes[index].body)
    setEditIndex(index)
  }

  return (
    <section className='container-fluid'>
      <div className="row">
        <div className="col-4 mt-5">
          <div className="card">
            <div className="card-header text-center">
              <h3>{editIndex !== null ? "EDIT NOTE" : "ADD NOTE"}</h3>
            </div>
            <div className="card-body">
              <input type="text"className='form-control mb-2' placeholder='ENTER YOUR THOUGHT'value={title}onChange={(e) => setTitle(e.target.value)}/>
              <input type="text"className='form-control mb-2'placeholder='ENTER YOUR EXPLANATION'value={body} onChange={(e) => setBody(e.target.value)}/>
              <button className='btn bg-primary text-white' onClick={addNote}>{editIndex !== null ? "Update" : "Add"}</button>
            </div>
          </div>
        </div>
        <div className="col-8 mt-5">
          <div className="row">
            {
              notes.map((note, index) => (
                <div className="col-4 mb-3" key={index}>
                  <div className="card">
                    <div className="card-header">
                      <h5>{note.title}</h5>
                    </div>
                    <div className="card-body">
                      <p>{note.body}</p>
                      <button className='btn btn-warning btn-sm me-2' onClick={() => editNote(index)}>🧾</button>
                      <button  className='btn btn-danger btn-sm'onClick={() => deleteNote(index)}>❌</button>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

      </div>
    </section>
  )
}

export default Note