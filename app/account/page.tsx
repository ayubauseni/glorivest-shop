'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import { formatNaira } from '@/lib/catalog/products';

type OrderItem = { product_name: string; quantity: number; line_total_minor: number };
type Order = {
  id: string;
  order_number: string;
  status: string;
  total_minor: number;
  created_at: string;
  order_items?: OrderItem[];
};

export default function AccountPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const supabase = createSupabaseBrowserClient();
      supabase.auth.getUser().then(({ data }) => {
        setUser(data.user);
        if (data.user) {
          fetch('/api/account/orders')
            .then((r) => r.json())
            .then((d) => setOrders(d.orders || []))
            .catch(() => {});
        }
      });
      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });
      return () => sub.subscription.unsubscribe();
    } catch {
      setError('Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.');
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const supabase = createSupabaseBrowserClient();
      if (mode === 'signup') {
        const { error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (signUpErr) throw signUpErr;
        fetch('/api/email/welcome', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, fullName }),
        }).catch(() => {});
        setMessage('Account created! Check your email to confirm your address.');
      } else {
        const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
        if (signInErr) throw signInErr;
        setMessage('Signed in.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    setUser(null);
    setOrders([]);
  }

  if (user) {
    return (
      <section className="container-x min-h-[65vh] py-14">
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Member Profile</p>
        <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-6xl">
          Welcome, {user.user_metadata?.full_name || user.email?.split('@')[0]}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="h-fit border border-[var(--line)] bg-[var(--surface)] p-6 space-y-4">
            <p className="font-mono-tech text-xs text-[var(--muted)] uppercase">EMAIL: <span className="text-[var(--ink)]">{user.email}</span></p>
            <p className="font-mono-tech text-xs text-[var(--muted)] uppercase">STATUS: <span className="text-[var(--lime)]">ACTIVE MEMBER</span></p>
            <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--line)]">
              <Link href="/products" className="bg-[var(--lime)] px-5 py-2.5 font-mono-tech text-[11px] font-bold text-black uppercase">
                Shop Drops →
              </Link>
              <button onClick={handleSignOut} className="border border-[var(--line)] px-5 py-2.5 font-mono-tech text-[11px] uppercase hover:border-[var(--signal)] hover:text-[var(--signal)]">
                Sign Out
              </button>
            </div>
          </div>

          <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase">My Orders ({orders.length})</p>
            {orders.length === 0 ? (
              <p className="mt-6 font-mono-tech text-xs text-[var(--muted)] uppercase">No orders yet.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {orders.map((o) => (
                  <div key={o.id} className="border border-[var(--line)] bg-[var(--bg)] p-4">
                    <div className="flex flex-wrap justify-between gap-2 font-mono-tech text-xs">
                      <span className="text-[var(--lime)]">{o.order_number}</span>
                      <span className="uppercase">{o.status}</span>
                    </div>
                    <p className="mt-2 font-mono-tech text-sm">{formatNaira((o.total_minor || 0) / 100)}</p>
                    {o.order_items && o.order_items.length > 0 && (
                      <div className="mt-3 border-t border-[var(--line)] pt-2 space-y-1 font-mono-tech text-[11px] text-[var(--muted)]">
                        {o.order_items.map((item, idx) => (
                          <p key={idx}>{item.quantity}× {item.product_name}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container-x min-h-[65vh] py-16">
      <div className="mx-auto max-w-md border border-[var(--line)] bg-[var(--surface)] p-8">
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">GLORIVEST ID</p>
        <h1 className="font-condensed mt-2 text-4xl uppercase">{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
        <div className="mt-6 grid grid-cols-2 border border-[var(--line)]">
          <button type="button" onClick={() => { setMode('login'); setError(''); setMessage(''); }} className={`py-2.5 font-mono-tech text-[11px] uppercase ${mode === 'login' ? 'bg-[var(--lime)] font-bold text-black' : 'text-[var(--muted)]'}`}>Login</button>
          <button type="button" onClick={() => { setMode('signup'); setError(''); setMessage(''); }} className={`py-2.5 font-mono-tech text-[11px] uppercase ${mode === 'signup' ? 'bg-[var(--lime)] font-bold text-black' : 'text-[var(--muted)]'}`}>Sign Up</button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="FULL NAME" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
          )}
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="EMAIL ADDRESS" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
          <div className="relative">
            <input required type={showPassword ? 'text' : 'password'} minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="PASSWORD (MIN 6 CHARS)" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 pr-11 font-mono-tech text-xs outline-none focus:border-[var(--lime)] placeholder:uppercase" />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--lime)]">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {error && <p className="font-mono-tech text-[11px] text-[var(--signal)]">{error}</p>}
          {message && <p className="font-mono-tech text-[11px] text-[var(--lime)]">{message}</p>}
          <button type="submit" disabled={loading} className="w-full bg-[var(--lime)] py-3.5 font-mono-tech text-xs font-bold tracking-[0.14em] text-black uppercase hover:bg-[var(--ink)] hover:text-[var(--bg)] disabled:opacity-50">
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
          </button>
        </form>
      </div>
    </section>
  );
}
