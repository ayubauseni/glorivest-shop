export default function ReturnsPage() {
  return (
    <section className="container-x min-h-[60vh] py-16 max-w-3xl">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Policy</p>
      <h1 className="font-condensed mt-2 text-5xl uppercase">Returns &amp; Exchanges</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[var(--muted)] border-t border-[var(--line)] pt-6">
        <p>Unworn pieces with original tags intact may be exchanged or returned within <strong className="text-[var(--ink)]">7 days</strong> of delivery.</p>
        <p>To initiate a return or size swap, reply to your order confirmation email with your order reference (<span className="font-mono-tech text-[var(--lime)]">GV-...</span>).</p>
      </div>
    </section>
  );
}
