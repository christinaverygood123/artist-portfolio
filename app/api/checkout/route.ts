import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getProductById } from '@/lib/products';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

export async function POST(req: NextRequest) {
  // Initialize inside handler so env vars are available at runtime, not build time
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const { productId } = await req.json();

  const product = getProductById(productId);
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  // Stripe requires absolute URLs for product images — skip local SVG paths
  const images = product.imageUrl.startsWith('http') ? [product.imageUrl] : [];

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: `${product.category} · ${product.dimensions} · ${product.year}`,
            images,
          },
          unit_amount: product.price * 100, // Stripe works in cents
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}&product_id=${product.id}`,
    cancel_url: `${BASE_URL}/works/${product.id}`,
  });

  return NextResponse.json({ url: session.url });
}
