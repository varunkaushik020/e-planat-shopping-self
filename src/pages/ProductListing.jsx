
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import Header from '../components/Header';
import './ProductListing.css';

const plants = [
    { id: 1, name: 'Monstera', price: 25, image: '/plants/monstera.jpg', category: 'Tropical' },
    { id: 2, name: 'Snake Plant', price: 18, image: '/plants/snake.jpg', category: 'Succulent' },
    { id: 3, name: 'Peace Lily', price: 22, image: '/plants/peace.jpg', category: 'Flowering' },
    { id: 4, name: 'ZZ Plant', price: 20, image: '/plants/zz.jpg', category: 'Tropical' },
    { id: 5, name: 'Aloe Vera', price: 15, image: '/plants/aloe.jpg', category: 'Succulent' },
    { id: 6, name: 'Orchid', price: 30, image: '/plants/orchid.jpg', category: 'Flowering' },
    { id: 7, name: 'Fiddle Leaf Fig', price: 28, image: '/plants/monstera.jpg', category: 'Tropical' },
    { id: 8, name: 'Jade Plant', price: 16, image: '/plants/snake.jpg', category: 'Succulent' },
    { id: 9, name: 'Anthurium', price: 24, image: '/plants/peace.jpg', category: 'Flowering' },
    { id: 10, name: 'Bird of Paradise', price: 35, image: '/plants/zz.jpg', category: 'Tropical' },
    { id: 11, name: 'Haworthia', price: 14, image: '/plants/aloe.jpg', category: 'Succulent' },
    { id: 12, name: 'Bromeliad', price: 27, image: '/plants/orchid.jpg', category: 'Flowering' },
    { id: 13, name: 'Calathea', price: 23, image: '/plants/monstera.jpg', category: 'Tropical' },
    { id: 14, name: 'Echeveria', price: 13, image: '/plants/snake.jpg', category: 'Succulent' },
    { id: 15, name: 'African Violet', price: 19, image: '/plants/peace.jpg', category: 'Flowering' },
    { id: 16, name: 'Parlor Palm', price: 21, image: '/plants/zz.jpg', category: 'Tropical' },
    { id: 17, name: 'Panda Plant', price: 17, image: '/plants/aloe.jpg', category: 'Succulent' },
    { id: 18, name: 'Amaryllis', price: 26, image: '/plants/orchid.jpg', category: 'Flowering' },
    { id: 19, name: 'Areca Palm', price: 29, image: '/plants/monstera.jpg', category: 'Tropical' },
    { id: 20, name: 'Burro’s Tail', price: 15, image: '/plants/snake.jpg', category: 'Succulent' },
    { id: 21, name: 'Begonia', price: 20, image: '/plants/peace.jpg', category: 'Flowering' },
    { id: 22, name: 'Kentia Palm', price: 32, image: '/plants/zz.jpg', category: 'Tropical' },
    { id: 23, name: 'String of Pearls', price: 18, image: '/plants/aloe.jpg', category: 'Succulent' },
    { id: 24, name: 'Cyclamen', price: 21, image: '/plants/orchid.jpg', category: 'Flowering' },
    { id: 25, name: 'Dracaena', price: 24, image: '/plants/monstera.jpg', category: 'Tropical' },
    { id: 26, name: 'Cactus', price: 12, image: '/plants/snake.jpg', category: 'Succulent' },
    { id: 27, name: 'Kalanchoe', price: 19, image: '/plants/peace.jpg', category: 'Flowering' },
    { id: 28, name: 'Majesty Palm', price: 31, image: '/plants/zz.jpg', category: 'Tropical' },
    { id: 29, name: 'Sedum', price: 16, image: '/plants/aloe.jpg', category: 'Succulent' },
    { id: 30, name: 'Gloxinia', price: 22, image: '/plants/orchid.jpg', category: 'Flowering' },
];

const categories = ['Tropical', 'Succulent', 'Flowering'];


const ProductListing = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const [disabled, setDisabled] = useState({});
    const [search, setSearch] = useState("");

    const handleAdd = (plant) => {
        dispatch(addToCart(plant));
        setDisabled(prev => ({ ...prev, [plant.id]: true }));
    };

    // Filter plants by search
    const filteredPlants = plants.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
            <Header search={search} setSearch={setSearch} showSearch={true} />
            <div className="product-listing" style={{ paddingTop: '6.5rem' }}>
                {categories.map(cat => (
                    <div key={cat} className="category-group">
                        <h2>{cat}</h2>
                        <div className="plant-row">
                            {filteredPlants.filter(p => p.category === cat).map(plant => (
                                <div key={plant.id} className="plant-card">
                                    <img src={plant.image} alt={plant.name} />
                                    <h3>{plant.name}</h3>
                                    <p>${plant.price}</p>
                                    <button
                                        onClick={() => handleAdd(plant)}
                                        disabled={!!cartItems.find(i => i.id === plant.id) || disabled[plant.id]}
                                    >Add to Cart</button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default ProductListing;
