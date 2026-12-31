export default function SizeGuidePage() {
  return (
    <section className="container-x min-h-[60vh] py-16 max-w-3xl">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Fit Spec</p>
      <h1 className="font-condensed mt-2 text-5xl uppercase">Size Guide</h1>
      <p className="mt-4 text-sm text-[var(--muted)]">GLORIVEST silhouettes are cut intentionally oversized. Size down for a closer fit.</p>
      <div className="mt-8 border border-[var(--line)] bg-[var(--surface)] font-mono-tech text-xs">
        <div className="grid grid-cols-3 border-b border-[var(--line)] p-3 text-[var(--lime)] uppercase"><span>Size</span><span>Chest (in)</span><span>Length (in)</span></div>
        <div className="grid grid-cols-3 border-b border-[var(--line)] p-3"><span>S</span><span>42–44</span><span>27</span></div>
        <div className="grid grid-cols-3 border-b border-[var(--line)] p-3"><span>M</span><span>44–46</span><span>28</span></div>
        <div className="grid grid-cols-3 border-b border-[var(--line)] p-3"><span>L</span><span>46–48</span><span>29</span></div>
        <div className="grid grid-cols-3 p-3"><span>XL</span><span>48–50</span><span>30</span></div>
      </div>
    </section>
  );
}
