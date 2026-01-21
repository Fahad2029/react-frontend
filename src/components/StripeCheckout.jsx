import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';
import { createPaymentIntent } from '../services/api';

console.log("VITE_STRIPE_KEY:", import.meta.env.VITE_STRIPE_KEY);
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function CheckoutForm({ amount, productId }) {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setMessage("");

    try {
      // 1️⃣ Create PaymentIntent on backend
      const { client_secret } = await createPaymentIntent(amount, productId);
      console.log("CLIENT SECRET →", client_secret);

      // 2️⃣ Confirm payment on frontend
      const result = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setMessage(result.error.message);
        console.error(result.error);
      } else if (result.paymentIntent.status === "succeeded") {
        setMessage("Payment successful! 🎉");
        console.log("PaymentIntent succeeded:", result.paymentIntent);
      }
    } catch (err) {
      console.error(err);
      setMessage("Payment failed!");
    } finally {
      setLoading(false); // ✅ stop processing spinner
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
      <CardElement />
      <button type="submit" disabled={loading || !stripe} style={{ marginTop: 10 }}>
        {loading ? "Processing..." : "Pay"}
      </button>
      {message && <p style={{ marginTop: 10 }}>{message}</p>}
    </form>
  );
}

export default function StripeCheckout({ amount, productId }) {
  console.log("STRIPE CHECKOUT PROPS →", amount, productId);
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm amount={amount} productId={productId} />
    </Elements>
  );
}
