import Stripe from 'stripe';

/**
 * Payment service to handle Stripe payments.
 */
export class PaymentService {
  private static stripe = new Stripe('your_stripe_secret_key', { apiVersion: '2020-08-27' });

  /**
   * Create a payment intent.
   * @param amount Payment amount
   * @param currency Payment currency
   */
  public static async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount,
        currency,
      });
      return paymentIntent;
    } catch (error) {
      console.error('Error in PaymentService.createPaymentIntent:', error);
      throw new Error('Payment creation failed');
    }
  }
}