# AI University

A fully online AI university landing page with Stripe payment integration.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Stripe Payment Link

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/payment-links)
2. Click **Create payment link**
3. Configure your product (name, price, etc.)
4. Optionally set success/cancel URLs
5. Copy the payment link URL

### 3. Configure environment

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and paste your Stripe Payment Link:

```
NEXT_PUBLIC_STRIPE_PAYMENT_LINK=https://buy.stripe.com/your-actual-link
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## Deployment

Deploy to [Vercel](https://vercel.com):

```bash
npx vercel
```

Make sure to add the `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` environment variable in your Vercel project settings.

## Tech Stack

- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Stripe Payment Links](https://stripe.com/docs/payment-links) - Payments
