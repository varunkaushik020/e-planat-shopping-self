import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

const Header = ({ search, setSearch, showSearch }) => {
    const cartItems = useSelector(state => state.cart.items);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const location = useLocation();

    return (
        <header className="main-header">
            <div className="logo">
                <Link to="/products">Green Haven</Link>
            </div>
            {showSearch && (
                <div className="header-search">
                    <input
                        type="text"
                        placeholder="Search plants by name..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            )}
            <nav>
                <Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>Products</Link>
                                <Link to="/cart" className={`cart-link${location.pathname === '/cart' ? ' active' : ''}`}>
                                    <span className="cart-icon">🛒</span>
                                    <span>Cart</span>
                                    <span className="cart-count">{totalCount}</span>
                                </Link>
            </nav>
        </header>
    );
};

export default Header;
