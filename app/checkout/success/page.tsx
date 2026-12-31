'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { formatNaira } from '@/lib/catalog/products';

type VerifyState =
  | { status: 'loading' }
  | { status: 'paid'; reference: string; amountNaira: number; email?: string }
  | { status: 'failed'; message: string };

function SuccessContent() {
  const params = useSearchParams();
  const reference = params.get('reference');
  const [state, setState] = useState<VerifyState>({ status: 'loading' });

  useEffect(() => {
    if (!reference) {
      setState({ status: 'failed', message: 'No payment reference found.' });
      return;
    }

    fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.verified) {
          localStorage.removeItem('glorivest_bag');
          setState({
            status: 'paid',
            reference: data.reference,
            amountNaira: data.amountNaira,
            email: data.email,
          });
        } else {
          setState({ status: 'failed', message: data.error || 'Payment not confirmed.' });
        }
      })
      .catch(() => setState({ status: 'failed', message: 'Could not verify payment.' }));
  }, [reference]);

  return (
    <section className="container-x min-h-[60vh] py-16">
      {state.status === 'loading' && (
        <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">Verifying payment with Paystack...</p>
      )}
      {state.status === 'paid' && (
        <div className="max-w-xl border border-[var(--lime)] bg-[var(--surface)] p-8">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Payment Confirmed</p>
          <h1 className="font-condensed mt-2 text-5xl uppercase">Order Locked In</h1>
          <div className="mt-6 space-y-2 border-y border-[var(--line)] py-4 font-mono-tech text-xs">
            <p>REF: <span className="text-white">{state.reference}</span></p>
            <p>AMOUNT: <span className="text-[var(--lime)]">{formatNaira(state.amountNaira)}</span></p>
            {state.email && <p>EMAIL: <span className="text-white">{state.email}</span></p>}
          </div>
          <Link href="/products" className="mt-6 inline-block bg-[var(--lime)] px-6 py-3 font-mono-tech text-[11px] font-bold text-black uppercase">
            Continue Shopping →
          </Link>
        </div>
      )}
      {state.status === 'failed' && (
        <div className="max-w-xl border border-[var(--signal)] bg-[var(--surface)] p-8">
          <p className="font-condensed text-3xl text-[var(--signal)] uppercase">Payment Failed</p>
          <p className="mt-3 text-sm text-[var(--muted)]">{state.message}</p>
          <Link href="/checkout" className="mt-6 inline-block bg-white px-6 py-3 font-mono-tech text-[11px] font-bold text-black uppercase">
            Try Again
          </Link>
        </div>
      )}
    </section>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="container-x py-20 font-mono-tech text-xs uppercase">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
