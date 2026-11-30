# FoodRush

FoodRush is a full-stack food ordering app built with Next.js. Customers browse restaurants, choose menu items, manage a shared cart, pay for checkout, and follow restaurant-wise order progress. Vendors manage their restaurant and incoming orders, while admins review vendor applications and manage the platform.

**Live app:** [foodrush-nu.vercel.app](https://foodrush-nu.vercel.app)

## Product flow

```text
Browse restaurants → choose menu items → review cart → pay once
                                                   ↓
                         one parent order with restaurant-wise orders
```

A cart can contain items from multiple restaurants. One payment covers the checkout; FoodRush then records the order items under separate restaurant orders so each vendor can manage their own part.

## Features

- Restaurant discovery with search, cuisine, rating, and open status filters
- Restaurant menus, cart controls, and multi-restaurant checkout
- Razorpay checkout with payment records and webhook handling
- Customer profiles, order history, and live order tracking with Server-Sent Events
- Restaurant reviews and ratings
- Vendor applications, admin approval, vendor dashboards, menu management, and order status updates
- Admin tools for restaurants, vendor applications, warnings, and orders
- Responsive layouts, loading states, error states, and page metadata

## Tech stack

- **Frontend:** Next.js App Router, React, Tailwind CSS, lucide-react
- **Backend:** Next.js Server Components, Server Actions, and Route Handlers
- **Database:** MySQL with Prisma ORM and the MariaDB driver adapter
- **Authentication:** NextAuth.js with email/password and Google sign-in
- **Payments:** Razorpay
- **Images:** Cloudinary and Next.js Image
- **Hosting:** Vercel

## Architecture at a glance

- `app/` contains route pages, layouts, server actions, and API handlers.
- `components/` contains reusable UI and client-side interactions.
- `lib/` contains shared database queries and service integrations.
- `context/` and `hooks/` contain client-side state and reusable React logic.
- `prisma/` contains the data model, migrations, and seed data.

The app uses server-side database access for customer, vendor, and admin features. Access-sensitive queries scope records to the authenticated user or the user’s restaurant. Payment webhooks verify Razorpay signatures before updating payment and order status.

## Run locally

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create a `.env` file in the project root and add the values required by the integrations you want to use:

   ```env
   DATABASE_URL="mariadb://USER:PASSWORD@HOST:PORT/DATABASE"
   DATABASE_CA_CERT="-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----"
   DATABASE_CONNECTION_LIMIT="2"

   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-long-random-secret"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"

   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"

   RAZORPAY_KEY_ID="your-razorpay-key-id"
   RAZORPAY_KEY_SECRET="your-razorpay-key-secret"
   RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"
   ```

   Use your database provider’s current connection details. For a local MySQL instance, follow that provider’s URL and TLS requirements. Keep `.env` and all credentials out of Git.

3. Generate Prisma Client and prepare the database schema:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

   If you are setting up a fresh development database and need to create migrations, use the Prisma workflow documented in your local development notes.

4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

The build script generates Prisma Client before building the Next.js application. Production deployments also need the required environment variables configured in the hosting provider.

## Project status

FoodRush’s core V1 flows and the planned Phase 1 improvements are implemented. The current roadmap focuses on product polish and additional features such as animations, saved addresses, promo codes, and notifications.
