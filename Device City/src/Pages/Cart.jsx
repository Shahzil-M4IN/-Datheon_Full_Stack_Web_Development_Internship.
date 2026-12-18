import { useCart } from '../Contexts/CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Your cart is empty</h2>
        <Link to="/store">
          <button>Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Shopping Cart</h1>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Device</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Price</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Quantity</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Subtotal</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <Link to={`/device/${item.id}`} style={{textDecoration: 'none' }}>
                <td style={{ padding: '0.5rem' }}>{item.title}</td>
              </Link>
              <td style={{ padding: '0.5rem' }}>${item.price}</td>
              <td style={{ padding: '0.5rem' }}>
                <button onClick={
                  () => {
                    updateQuantity(item.id, item.quantity - 1);
                    alert('Removed from cart!');
                  }
                }>-</button>
                <span style={{ margin: '0 0.5rem' }}>{item.quantity}</span>
                <button onClick={
                  () => {
                    updateQuantity(item.id, item.quantity + 1);
                    alert('Added to cart!');
                  }
                }>+</button>
              </td>
              <td style={{ padding: '0.5rem' }}>${(item.price * item.quantity).toFixed(2)}</td>
              <td style={{ padding: '0.5rem' }}>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '2rem', textAlign: 'right' }}>
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
        <button onClick={clearCart} style={{ marginRight: '1rem' }}>Clear Cart</button>
        <button onClick={() => alert('Order placed! (Demo)')}>Checkout</button>
      </div>
      
      <Link to="/store">
        <button style={{ marginTop: '1rem' }}>← Continue Shopping</button>
      </Link>
    </div>
  );
}

export default Cart;