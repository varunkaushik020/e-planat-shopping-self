import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, remove, clear } from '../redux/cartSlice';
import Header from '../components/Header';
import './CartPage.css';
import { Link } from 'react-router-dom';

const CartPage = () => {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalCost = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

    return (
        <>
            <Header />
            <div className="cart-page">
                <h2>Shopping Cart</h2>
                {cartItems.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <>
                        <table className="cart-table">
                            <thead>
                                <tr>
                                    <th>Plant</th>
                                    <th>Unit Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <img src={item.image} alt={item.name} className="cart-thumb" />
                                            <span>{item.name}</span>
                                        </td>
                                        <td>${item.price}</td>
                                        <td>
                                            <button onClick={() => dispatch(decrease(item.id))} disabled={item.quantity === 1}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => dispatch(increase(item.id))}>+</button>
                                        </td>
                                        <td>${item.price * item.quantity}</td>
                                        <td>
                                            <button onClick={() => dispatch(remove(item.id))}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="cart-summary">
                            <p>Total Items: {totalItems}</p>
                            <p>Total Cost: ${totalCost}</p>
                        </div>
                        <div className="cart-actions">
                            <button onClick={() => alert('Coming Soon!')}>Checkout</button>
                            <Link to="/products"><button>Continue Shopping</button></Link>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default CartPage;
