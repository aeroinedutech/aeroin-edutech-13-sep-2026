'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Clock,
  CreditCard,
  IndianRupee,
} from 'lucide-react';
import { ArrowButton } from '@/components/revamp/ui';
import { formatINR } from '@/lib/pricing';

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#0A1640]/10 py-3 last:border-0">
      <span className="flex items-center gap-2 text-sm text-[#0A1640]/60">
        <span className="text-[#0047FF]">{icon}</span>
        {label}
      </span>
      <span className="max-w-[60%] break-words text-right text-sm font-semibold text-[#0A1640]">
        {value}
      </span>
    </div>
  );
}

function SuccessContent() {
  const params = useSearchParams();
  const paymentId = params.get('pid') || 'N/A';
  const courseName = params.get('course') || 'N/A';
  const duration = params.get('duration') || 'N/A';
  const amountPaise = Number(params.get('amount') || 0);
  const amountRupees = amountPaise / 100;

  return (
    <div className="noise relative overflow-hidden">
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 pb-24 pt-36 text-center sm:px-6 sm:pt-44">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15">
          <CheckCircle2 className="h-12 w-12 text-emerald-600" />
        </div>

        <h1 className="font-display text-4xl font-semibold text-[#0A1640] sm:text-5xl">
          Payment Successful!
        </h1>
        <p className="mt-3 text-lg font-medium text-[#0047FF]">
          Thank You for Enrolling with Aeroin EduTech
        </p>
        <p className="mt-4 max-w-lg text-[#0A1640]/70">
          Your payment has been successfully completed.
        </p>

        <div className="mt-8 w-full rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-6 text-left sm:p-8">
          <h2 className="eyebrow mb-2 text-[#FF5A1F]">Payment Details</h2>
          <div className="space-y-3">
            <DetailRow
              icon={<BookMarked className="h-4 w-4" />}
              label="Program Name"
              value={courseName}
            />
            <DetailRow
              icon={<Clock className="h-4 w-4" />}
              label="Selected Program Duration"
              value={duration}
            />
            <DetailRow
              icon={<IndianRupee className="h-4 w-4" />}
              label="Amount Paid"
              value={formatINR(amountRupees)}
            />
            <DetailRow
              icon={<CreditCard className="h-4 w-4" />}
              label="Razorpay Payment ID"
              value={paymentId}
            />
          </div>
        </div>

        <p className="mt-6 max-w-lg text-sm text-[#0A1640]/70">
          Your payment has been received successfully. Please check the contact
          information or instructions provided after payment for the next steps.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ArrowButton href="/" testId="payment-success-home">
            Back to Home
          </ArrowButton>
          <ArrowButton
            href="/programs"
            variant="ghost"
            testId="payment-success-programs"
          >
            Explore More Programs
          </ArrowButton>
        </div>

        <Link
          href="/contact"
          className="mt-6 text-sm font-semibold text-[#0047FF] underline underline-offset-4"
        >
          Contact Aeroin EduTech
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F2]" />}>
      <SuccessContent />
    </Suspense>
  );
}
