import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enrollment Confirmed | Aeroin EduTech',
  robots: { index: false, follow: false },
};

export default function PaymentSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
