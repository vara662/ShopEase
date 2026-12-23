Shopease – E-Commerce Development Plan


1. Project Overview

Shopease is a responsive e-commerce web application that enables users to create an account, log in, browse products, filter categories, inspect product details, manage a shopping cart, and complete checkout.

2. Pages & Main Features

• Login / Sign Up (login.html): User authentication page featuring a Login/Sign Up tab toggle, email and password inputs, password visibility toggle, "Remember me" option, "Forgot Password" link, and redirect back to the user's previous page or checkout.
• Home (index.html): Storefront landing page featuring global navigation (with Login/Profile link), search bar, hero banner with primary CTA, featured category bento grid, trending product showcase, and global footer.
• Product List (products.html): Product catalog page with breadcrumb navigation, category checkboxes, price range slider, sort dropdown (price, popularity), paginated product grid, and quick-add buttons.
• Product Detail (product-detail.html): Individual item view with main image + thumbnail switcher, title, price, stock badge, size/color variant buttons, quantity stepper, "Add to Cart" and "Buy Now" actions, tabbed description/reviews section, and related products.
• Cart (cart.html): Shopping bag view displaying line items, quantity +/- controls, item removal, promo code validation input, dynamic cost breakdown (subtotal, shipping, tax, total), and checkout navigation.
• Checkout (checkout.html): Authenticated order completion page with step progress bar, shipping address form, delivery options, payment method selector (Card, UPI, Cash on Delivery), final order review card, and order placement trigger.

3. Reusable UI Components

• Navbar (header): Brand logo, category navigation links, live search input, Login/User Account button, and cart icon with dynamic item counter badge.
• Auth Form Card: Centered form container supporting Login and Sign Up states with inline validation messages.
• Product Card: Square product image container, product title, formatted price, star rating, and "Add to Cart" button.
• Quantity Stepper: Decrement (-), numeric display, and increment (+) control bounded by 1 and available stock.
• Order Summary Box: Reusable pricing breakdown widget shared between Cart and Checkout.
• Footer (footer): Brand summary, quick links, customer support links, and newsletter subscription form.

4. Navigation & User Flow

1. Users can click Login from the header at any time (Home ↔ Login / Sign Up).
2. Shoppers browse via Home → Product List → Product Detail (or jump directly from Home → Product Detail) and click Add to Cart to view Cart.
3. Clicking Proceed to Checkout on Cart checks authentication status: unauthenticated users are routed to Login / Sign Up and automatically redirected to Checkout once signed in.
4. On Checkout, users fill out shipping and payment details and click Place Order to complete their purchase.

5. Functional Requirements & Form Validations

• Authentication & Session State: Store mock registered user credentials and active session token in localStorage so the header updates dynamically from "Login" to the user's name/profile icon.
• Login / Sign Up Form Validation:
	• Full Name (Sign Up only): Required, minimum 2 characters.
	• Email: Required, must match valid email pattern (name@domain.com).
	• Password: Required, minimum 8 characters with at least one number.
	• Confirm Password (Sign Up only): Must match the Password field.
• Checkout Auth Guard: Redirect unauthenticated users visiting checkout.html to login.html?redirect=checkout.html.
• Cart State Persistence: Store cart items, quantities, and applied discount codes in localStorage across sessions.
• Checkout Form Validation:
	• Shipping Fields: Validate full name, valid email, 10-digit numeric phone number, street address, and 6-digit PIN/postal code.
	• Payment Details: Validate 16-digit card number, future expiry date (MM/YY), and 3-digit CVV for Card payments, or valid UPI ID (user@bank) for UPI payments.
• Empty Cart Guard: Disable "Proceed to Checkout" on cart.html if the cart has 0 items.

6. Suggested Project Folder Structure

Show Code
Download diagram SVG

7. Technologies Required

• Design & Prototyping: Figma (Low-fidelity wireframes)
• Frontend Structure & Styling: HTML5, CSS3 (Flexbox & CSS Grid)
• Client-Side Logic & State: Vanilla JavaScript (ES6+) with localStorage
• Version Control: Git & GitHub

8. Development & Testing Order

1. Setup & Shared Layout: Create repository structure, mock product JSON (data.js), global CSS variables, header, and footer.
2. Authentication (login.html): Implement Login/Sign Up UI, form validation, localStorage session handling, and redirect query parameter support.
3. Home & Product List: Build index.html and products.html with dynamic product card rendering, search, and category/price filtering.
4. Product Detail: Build product-detail.html with URL query parameter parsing (?id=...), variant selection, and "Add to Cart" event handlers.
5. Cart & State Management: Implement cart.js with localStorage sync, quantity updates, promo code calculation, and header badge updates.
6. Checkout & Validation: Build checkout.html with auth guard, client-side input validation, error messaging, and order confirmation state.
7. Testing & QA: Verify responsive layouts (desktop & mobile), test edge cases (invalid login, empty cart, unauthenticated checkout redirect, stock limits), and cross-check all navigation links.