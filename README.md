# 🌱 Farmers Marketplace

A full-stack online marketplace that connects farmers directly with customers, allowing farmers to list and manage agricultural products while customers can browse products, manage their shopping carts, and purchase products securely through Stripe.

Built with Next.js, TypeScript, MongoDB, and Stripe, the platform provides role-based access, server-side rendering, secure authentication, and an intuitive shopping experience.

## 🌐 Live Demo

**Live Website URL:** [Visit Farmers Marketplace](https://farmers-marketplace-k4o5.vercel.app)

Explore the deployed application and experience the marketplace.

## 🚀 Features

### Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication using HTTP-only cookies.
- Role-based access control for buyers and farmers.
- Protected routes and API endpoints.

### Product Management
- Farmers can create, update, and delete their products.
- Product information includes name, description, price, quantity, category, and location.
- Product listings with category, location, and price filters.
- Individual product detail pages.
- Farmers can manage their own product listings.

### Shopping Cart
- Add products to cart.
- Update product quantities.
- Remove products from cart.
- Real-time cart count synchronization across components.
- Stock availability validation.

### Orders & Payments
- Secure checkout using Stripe Checkout.
- Payment verification through Stripe webhooks.
- Automatic order creation after checkout initiation.
- Automatic inventory updates after successful payment.
- Order history for buyers.
- Order management for farmers.

### Farmer Dashboard
- View total products.
- Monitor customer orders.
- Track sales.
- View pending orders.
- Update order fulfillment status.

### User Interface
- Responsive design using Tailwind CSS and DaisyUI.
- Server-side rendering with Next.js.
- Dynamic product listings.
- Reusable React components.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Full-stack React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| DaisyUI | UI components |
| MongoDB Atlas | Database |
| Mongoose | ODM |
| Node.js | Server-side runtime |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Stripe | Payment processing |
| Socket.io | Real-time communication (planned) |

## 📂 Project Structure

```text
farmers-marketplace/
│
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   │
│   ├── (main)/
│   │   ├── products/
│   │   │   └── [id]/
│   │   ├── orders/
│   │   └── dashboard/
│   │
│   ├── api/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── webhook/
│   │
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│
├── lib/
│   ├── auth.ts
│   ├── server-auth.ts
│   ├── db.ts
│   └── stripe.ts
│
├── models/
│   ├── User.ts
│   ├── Product.ts
│   ├── Cart.ts
│   └── Order.ts
│
├── public/
│
├── .env.local
├── next.config.ts
├── package.json
└── tsconfig.json
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HUMAIDV/freelancer-time-tracker
cd farmers-marketplace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

STRIPE_SECRET_KEY=your_stripe_secret_key

STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace the placeholder values with your actual credentials.

### 4. Configure MongoDB

- Create a MongoDB Atlas account.
- Create a database cluster.
- Configure database access and network access.
- Copy your MongoDB connection string into `MONGODB_URI`.

### 5. Configure Stripe

- Create a Stripe account.
- Obtain your Stripe secret key.
- Add it to `STRIPE_SECRET_KEY`.

For local webhook testing, install the Stripe CLI and authenticate it.

Run:

```bash
stripe login
```

Start the webhook listener:

```bash
stripe listen --events checkout.session.completed --forward-to localhost:3000/api/webhook
```

Copy the generated webhook signing secret into:

```env
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

Restart the development server after updating environment variables.

### 6. Run the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 💳 Payment Testing

For testing Stripe Checkout, use the following test card:

| Field | Value |
|---|---|
| Card Number | 4242 4242 4242 4242 |
| Expiry Date | Any future date |
| CVC | Any 3 digits |
| ZIP | Any valid ZIP code |

Use Stripe test mode credentials for local development.

## 🔐 Security Implementation

- Passwords are hashed using bcrypt before storage.
- JWTs are stored in HTTP-only cookies.
- Authentication and authorization are validated on the server.
- Role-based access restricts buyer and farmer operations.
- Product ownership is verified before editing or deleting products.
- Product stock is validated before adding items to carts and processing orders.
- Stripe webhook signatures are verified before processing payment events.
- Payment confirmation is handled server-side rather than trusting frontend redirects.

## 🧠 Key Technical Concepts

This project demonstrates practical implementation of:

- Next.js App Router and Server Components.
- Client and Server Component integration.
- REST API development using Next.js Route Handlers.
- MongoDB schema design and Mongoose relationships.
- JWT authentication and role-based authorization.
- HTTP-only cookie management.
- Server-side rendering and dynamic data fetching.
- React state management and custom browser events.
- Stripe Checkout integration.
- Webhook-based payment verification.
- MongoDB transactions for inventory updates.
- Protected routes and resource ownership validation.

## 🔮 Future Improvements

- Real-time notifications using Socket.io.
- Persistent notification system.
- Individual fulfillment management for multi-farmer orders.
- Product reviews and ratings.
- Product image upload and cloud storage.
- Advanced search and filtering.
- Pagination and improved product discovery.
- Enhanced order tracking.
- Admin dashboard and platform management.

## 👨‍💻 Author

**Humaid Valsadwala**

Full Stack Developer

---

⭐ If you find this project interesting, consider giving the repository a star!