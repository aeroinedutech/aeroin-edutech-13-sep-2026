'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const expectedEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
    const expectedPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (!expectedEmail || !expectedPassword) {
      setError(
        'Admin console is not configured. Contact the site administrator.',
      );
      setLoading(false);
      return;
    }

    if (email === expectedEmail && password === expectedPassword) {
      sessionStorage.setItem('aeroin-admin-email', email);
      router.push('/admin');
      return;
    }

    setError('Invalid email or password.');
    setLoading(false);
  };

  return (
    <div
      className="noise relative grid min-h-screen place-items-center overflow-hidden bg-[#0A1640] px-6"
      data-testid="admin-login-page"
    >
      <div className="blueprint-dark absolute inset-0" />
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-[1.8rem] bg-white p-8 sm:p-10"
        data-testid="admin-login-form"
      >
        <Link href="/">
          <Image
            src="/assets/logo-dark.png"
            alt="Aeroin EduTech"
            width={180}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        <p className="eyebrow mt-10 flex items-center gap-2 text-[#FF5A1F]">
          <Lock className="h-3.5 w-3.5" /> Admin console
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#0A1640]">
          Sign in
        </h1>

        <div className="mt-8 space-y-4">
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 w-full rounded-xl border border-[#0A1640]/15 bg-white px-4 text-sm text-[#0A1640] outline-none placeholder:text-[#0A1640]/40 focus:border-[#0047FF]"
            data-testid="admin-email-input"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-12 w-full rounded-xl border border-[#0A1640]/15 bg-white px-4 text-sm text-[#0A1640] outline-none placeholder:text-[#0A1640]/40 focus:border-[#0047FF]"
            data-testid="admin-password-input"
          />
        </div>

        {error && (
          <p
            className="mt-4 text-sm font-medium text-red-600"
            data-testid="admin-login-error"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          data-testid="admin-login-submit"
          className="mt-6 h-12 w-full rounded-full bg-[#0047FF] font-semibold text-white transition-colors hover:bg-[#0A1640] disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="mt-5 text-center text-xs text-[#0A1640]/55">
          Authorized personnel only.
        </p>
      </form>
    </div>
  );
}
