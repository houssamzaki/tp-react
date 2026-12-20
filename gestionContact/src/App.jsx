import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, update, del } from "./action";

export default function App() {
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const contacts = useSelector((state) => state);
  const dispatch = useDispatch();

  function submitForm(e) {
    e.preventDefault();
    if (!name || !tel) return;
    if (editingId !== null) {
      dispatch(update(editingId, { name: name.trim(), tel: tel.trim(), email: email.trim() }));
      setEditingId(null);
    } else {
      dispatch(add({ name: name.trim(), tel: tel.trim(), email: email.trim() }));
    }
    setName("");
    setEmail("");
    setTel("");
  }
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Telephone</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.tel}</td>
              <td>{c.email}</td>
              <td>
                <button onClick={() => dispatch(del(c.id))}>Delete</button>
                <button
                  onClick={() => {
                    setEditingId(c.id);
                    setName(c.name);
                    setEmail(c.email);
                    setTel(c.tel);
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <input
          type="text"
          placeholder="tel"
          onChange={(e) => setTel(e.target.value)}
          value={tel}
        />
        <input
          type="text"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <button>Save</button>
      </form>
    </>
  );
}
