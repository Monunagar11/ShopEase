// Cart.jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart, addToCart, removeFromCart } from '../Features/Cart/CartSlice';

function Cart() {
  const { items, status, error } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCart());
    console.log(dispatch(fetchCart()))
    
  }, [dispatch]);

  const handleAdd = () => {
    const product = { id: 4, name: 'Sample Product', quantity: 1 };
    dispatch(addToCart(product));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {status === 'loading' && <p>Loading cart...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.id} - Qty: {item.userId}
            <button onClick={() => handleRemove(item.id)}>Remove</button>
            {item.products.map((p, idx) => (
              <p key={idx}>
                Product ID: {p.productId}, Quantity: {p.quantity}
              </p>
            ))}
          </li>
        ))}
      </ul>
      <button onClick={handleAdd}>Add Sample Item</button>
    </div>
  );
}

export default Cart;
