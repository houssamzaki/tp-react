import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { create, edit, del } from "./actions";

export default function App() {
  const [nom, setNom] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  const users = useSelector((state) => state);
  const dispatch = useDispatch();



  function submitForm(e) {
    e.preventDefault();
    if (!nom || !username) return;
    if (editingId !== null) {
      dispatch(
        edit(editingId, {
          nom: nom.trim(),
          username: username.trim(),
          email: email.trim(),
        })
      );
      setEditingId(null);
    } else {
      dispatch(
        create({
          nom: nom.trim(),
          username: username.trim(),
          email: email.trim(),
        })
      );
    }
    setNom("");
    setUsername("");
    setEmail("");
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Nom d&apos;utilisateur</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.nom}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => dispatch(del(u.id))}>Delete</button>
                <button
                  onClick={() => {
                    setEditingId(u.id);
                    setNom(u.nom);
                    setUsername(u.username);
                    setEmail(u.email);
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
          placeholder="Nom"
          onChange={(e) => setNom(e.target.value)}
          value={nom}
        />
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          onChange={(e) => setUsername(e.target.value)}
          value={username}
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
