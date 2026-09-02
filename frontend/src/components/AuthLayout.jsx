function AuthLayout({ title, subtitle, children }) {
    return (
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left — brand side */}
        <div className="hidden lg:flex flex-col justify-between bg-ink p-12 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-25 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
  
          <div className="relative">
            <span className="font-display text-2xl font-semibold text-paper">
              <span className="text-teal">Skill</span>
              <span className="text-amber">Swap</span>
            </span>
          </div>
  
          <div className="relative">
            <h1 className="font-display text-4xl font-semibold text-paper mb-3 leading-tight">
              {title}
            </h1>
            <p className="text-paper/60 text-lg max-w-sm">{subtitle}</p>
          </div>
  
          <div className="relative font-mono text-xs text-paper/30 uppercase tracking-widest">
            One skill in, one skill out
          </div>
        </div>
  
        {/* Right — form side */}
        <div className="flex items-center justify-center p-8 bg-paper">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    );
  }
  
  export default AuthLayout;