import type { Metadata } from 'next';
import { XCircle } from 'lucide-react';
import { ArrowButton } from '@/components/revamp/ui';

export const metadata: Metadata = {
  title: 'Payment Unsuccessful | Aeroin EduTech',
  robots: { index: false, follow: false },
};

export default function PaymentFailedPage() {
  return (
    <div className="noise relative overflow-hidden">
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 pb-24 pt-36 text-center sm:px-6 sm:pt-44">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
          <XCircle className="h-12 w-12 text-red-500" />
        </div>

        <h1 className="font-display text-4xl font-semibold text-[#0A1640] sm:text-5xl">
          Payment Unsuccessful
        </h1>
        <p className="mt-4 max-w-lg text-lg text-[#0A1640]/70">
          Your payment could not be completed. Please try again.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ArrowButton href="/programs" testId="payment-failed-retry">
            Retry Payment
          </ArrowButton>
          <ArrowButton
            href="/programs"
            variant="ghost"
            testId="payment-failed-programs"
          >
            Back to Programs
          </ArrowButton>
          <ArrowButton
            href="/contact"
            variant="ghost"
            testId="payment-failed-contact"
          >
            Contact Support
          </ArrowButton>
        </div>
      </div>
    </div>
  );
}
