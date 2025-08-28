// This is a template file. Copy this to stripe.ts and add your real API keys.
// Never commit the real stripe.ts file with API keys!

export const STRIPE_CONFIG = {
  publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'YOUR_PUBLISHABLE_KEY_HERE',
  backendUrl: process.env.BACKEND_URL || 'YOUR_BACKEND_URL_HERE',
  createPaymentIntentEndpoint: '/create-payment-intent',
  updateSubscriptionEndpoint: '/update-subscription',
  currency: 'usd',
  testCards: {
    success: '4242 4242 4242 4242',
    decline: '4000 0000 0000 0002',
    insufficientFunds: '4000 0000 0000 9995',
  }
};
