'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Inbox, LogOut, RefreshCw } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem('aeroin-admin-email');
    if (!session) {
      router.replace('/admin/login');
      return;
    }
    setEmail(session);
    setReady(true);
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem('aeroin-admin-email');
    router.push('/admin/login');
  };

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F5F6F2] text-[#0A1640]/60">
        Checking session…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6F2]" data-testid="admin-dashboard">
      <header className="border-b border-[#0A1640]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/">
            <Image
              src="/assets/logo-dark.png"
              alt="Aeroin EduTech"
              width={160}
              height={36}
              className="h-9 w-auto"
            />
          </Link>
          <div className="flex items-center gap-4">
            <span
              className="hidden text-sm text-[#0A1640]/70 sm:inline"
              data-testid="admin-user-email"
            >
              {email}
            </span>
            <button
              type="button"
              onClick={logout}
              data-testid="admin-logout-button"
              className="flex items-center gap-2 rounded-full border border-[#0A1640]/15 px-4 py-2 text-sm font-semibold text-[#0A1640] hover:bg-[#0A1640] hover:text-white"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <p className="eyebrow text-[#FF5A1F]">Mission control</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#0A1640]">
          Enquiries
        </h1>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-[#0A1640] p-5 text-white">
            <p className="text-xs text-white/70">Showing</p>
            <p
              className="font-display text-3xl font-semibold"
              data-testid="admin-total-count"
            >
              0
            </p>
          </div>
          {['new', 'contacted', 'closed'].map((status) => (
            <div
              key={status}
              className="rounded-2xl border border-[#0A1640]/10 bg-white p-5"
            >
              <p className="text-xs capitalize text-[#0A1640]/60">{status}</p>
              <p
                className="font-display text-3xl font-semibold text-[#0A1640]"
                data-testid={`admin-count-${status}`}
              >
                0
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <span className="rounded-full border border-[#0A1640]/15 bg-white px-4 py-2 text-sm text-[#0A1640]/70">
            All statuses
          </span>
          <button
            type="button"
            onClick={() => router.refresh()}
            data-testid="admin-refresh-button"
            className="flex items-center gap-2 rounded-full bg-[#0047FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0A1640]"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#0A1640]/10 bg-white">
          <table
            className="w-full text-left"
            data-testid="admin-enquiries-table"
          >
            <thead>
              <tr className="border-b border-[#0A1640]/10 text-xs uppercase tracking-wide text-[#0A1640]/55">
                <th className="p-4">Date</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Type / Program</th>
                <th className="p-4">Message</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5}>
                  <div
                    className="flex flex-col items-center gap-3 py-16 text-[#0A1640]/60"
                    data-testid="admin-empty-state"
                  >
                    <Inbox className="h-8 w-8" />
                    <p>No enquiries yet.</p>
                    <p className="max-w-md text-center text-xs text-[#0A1640]/45">
                      Enquiries submitted through the contact form are delivered
                      by email in this build. Connect an enquiries backend to
                      list them here.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
