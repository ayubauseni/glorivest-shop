export default function ShippingPage() {
  return (
    <section className="container-x min-h-[60vh] py-16 max-w-3xl">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Dispatch Info</p>
      <h1 className="font-condensed mt-2 text-5xl uppercase">Shipping</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[var(--muted)] border-t border-[var(--line)] pt-6">
        <p><strong className="text-[var(--ink)]">Abuja &amp; Lagos:</strong> Same-day / 24–48 hour courier dispatch on all in-stock drops.</p>
        <p><strong className="text-[var(--ink)]">Nationwide Nigeria:</strong> 2–5 business days via vetted express partners.</p>
        <p><strong className="text-[var(--ink)]">International:</strong> 5–10 business days via DHL Express. Duties and import taxes are calculated by destination.</p>
      </div>
    </section>
  );
}
