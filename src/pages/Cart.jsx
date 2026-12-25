
function Cart({ cart, increase, decrease, remove }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (cart.length === 0) {
    return <h2>Your cart is empty. Go shopping!</h2>;
  }

  return (
    <div className="container">
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />
          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
            <button onClick={() => decrease(item.id)}>-</button>
            <span> {item.quantity} </span>
            <button onClick={() => increase(item.id)}>+</button>
            <button onClick={() => remove(item.id)}>Remove</button>
            <p>Item Total: ${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
      ))}

      <h2>Grand Total: ${total.toFixed(2)}</h2>
    </div>
  );
}

export default Cart;
