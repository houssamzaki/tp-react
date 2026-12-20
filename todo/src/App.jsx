import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, edit } from "./actions";

export default function TodoComp() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [showForm, setShowForm] = useState("");
  const todos = useSelector((state) => state);
  const dispatch = useDispatch();
  function submitForm(e) {
    e.preventDefault();
    if (!title) return;
    dispatch(add({ title: title.trim(), desc: desc.trim(), completed: false }));
    setTitle("");
    setDesc("");
  }

  return (
    <>
      {todos.map((t) => (
        <details key={t.id}>
          <summary>{t.title}</summary>
          <p>{t.desc}</p>
          <button
            onClick={() =>
              dispatch(edit({ id: t.id, completed: !t.completed }))
            }
          >
            {t.completed ? "completed" : "complet"}
          </button>
          <button
            onClick={() => {
              setTitle(t.title);
              setDesc(t.desc);
              setShowForm(true);
            }}
          >
            Edit
          </button>
        </details>
      ))}

      <button
        onClick={() => {
          showForm == true ? setShowForm(false) : setShowForm(true);
        }}
      >
        Add A ToDo
      </button>
      {showForm && (
        <form onSubmit={submitForm}>
          <input
            type="text"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
          <br />
          <input
            type="text"
            placeholder="Description"
            onChange={(e) => setDesc(e.target.value)}
            value={desc}
          />
          <br />
          <button>Submit</button>
        </form>
      )}
    </>
  );
}
