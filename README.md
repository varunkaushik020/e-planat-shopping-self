
# Green Haven Houseplant E-Commerce

This is a React + Redux houseplant e-commerce site built with Vite. It features a landing page, product listing, shopping cart, and modern UI.

## Features

- Landing page with company name, background image, description, and Get Started button
- Product listing page with six unique houseplants, grouped into three categories
- Add to Cart button for each plant (disables after adding)
- Header with navigation and shopping cart icon showing total items
- Shopping cart page with:
  - List of plants in cart (thumbnail, name, unit price)
  - Increase/decrease quantity, delete, checkout, and continue shopping buttons
  - Total number of items and total cost
- State management with Redux Toolkit

## Getting Started

1. Install dependencies:
	```
	npm install
	```
2. Start the development server:
	```
	npm run dev
	```
3. Open your browser to the local address shown in the terminal (e.g., http://localhost:5173 or http://localhost:5174)

## Project Structure

- `src/pages/` — LandingPage, ProductListing, CartPage
- `src/components/` — Header
- `src/redux/` — Redux store and cart slice
- `public/plants/` — Placeholder images for houseplants

## Assignment Criteria

See assignment instructions for full grading breakdown and requirements.
