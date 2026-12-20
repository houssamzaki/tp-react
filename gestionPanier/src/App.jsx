import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, update, del } from "./actions";

const DISCOUNT_CODES = {
  PROMO10: 0.1,
  PROMO20: 0.2,
};

export default function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const items = useSelector((state) => state);
  const dispatch = useDispatch();

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );
  const total = subtotal * (1 - discount);

  function submitForm(e) {
    e.preventDefault();
    if (!name || !price || !quantity) return;
    if (editingId !== null) {
      dispatch(
        update(editingId, {
          name: name.trim(),
          price: Number(price),
          quantity: Number(quantity),
        })
      );
      setEditingId(null);
    } else {
      dispatch(
        add({
          name: name.trim(),
          price: Number(price),
          quantity: Number(quantity),
        })
      );
    }
    setName("");
    setPrice("");
    setQuantity("");
  }

  function applyDiscount(e) {
    e.preventDefault();
    const rate = DISCOUNT_CODES[promoCode.trim().toUpperCase()] ?? 0;
    setDiscount(rate);
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>{Number(item.price) * Number(item.quantity)}</td>
              <td>
                <button onClick={() => dispatch(del(item.id))}>Delete</button>
                <button
                  onClick={() => {
                    setEditingId(item.id);
                    setName(item.name);
                    setPrice(item.price);
                    setQuantity(item.quantity);
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={applyDiscount}>
        <input
          type="text"
          placeholder="Discount code (PROMO10, PROMO20)"
          onChange={(e) => setPromoCode(e.target.value)}
          value={promoCode}
        />
        <button>Apply</button>
      </form>

      <p>
        Total: {total.toFixed(2)}
        {discount > 0 ? ` (-${discount * 100}%)` : ""}
      </p>

      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <input
          type="number"
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
          value={price}
        />
        <input
          type="number"
          placeholder="Quantity"
          onChange={(e) => setQuantity(e.target.value)}
          value={quantity}
        />
        <button>Save</button>
      </form>
    </>
  );
}
