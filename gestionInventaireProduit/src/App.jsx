import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { create, edit, del } from "./actions";

export default function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editingId, setEditingId] = useState(null);
  const products = useSelector((state) => state);
  const dispatch = useDispatch();

  function submitForm(e) {
    e.preventDefault();
    if (!name || !price) return;
    if (editingId !== null) {
      dispatch(edit(editingId, { name: name.trim(), price: price.trim(), quantity: quantity.trim() }));
      setEditingId(null);
    } else {
      dispatch(create({ name: name.trim(), price: price.trim(), quantity: quantity.trim() }));
    }
    setName("");
    setQuantity("");
    setPrice("");
  }
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => dispatch(del(p.id))}>Delete</button>
                <button
                  onClick={() => {
                    setEditingId(p.id);
                    setName(p.name);
                    setQuantity(p.quantity);
                    setPrice(p.price);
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
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
          value={price}
        />
        <input
          type="text"
          placeholder="Quantity"
          onChange={(e) => setQuantity(e.target.value)}
          value={quantity}
        />
        <button>Save</button>
      </form>
    </>
  );
}
