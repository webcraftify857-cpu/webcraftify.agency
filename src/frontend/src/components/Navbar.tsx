export default function Navbar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full"
      style={{
        background: "rgba(10, 10, 10, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(0, 240, 255, 0.08)",
      }}
      data-ocid="navbar.section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center gap-3">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group"
          aria-label="Web Craftify — go to top"
          data-ocid="navbar.logo_link"
        >
          <img
            src="/assets/logo.png"
            alt="Web Craftify logo"
            className="object-contain w-auto flex-shrink-0"
            style={{ height: "clamp(28px, 4vw, 38px)" }}
          />
          {/* Brand name */}
          <span
            className="font-semibold tracking-tight leading-none select-none whitespace-nowrap"
            style={{ fontSize: "clamp(15px, 2.2vw, 18px)" }}
          >
            <span className="text-white">Web </span>
            <span
              style={{
                color: "#00F0FF",
                textShadow: "0 0 12px rgba(0, 240, 255, 0.45)",
              }}
            >
              Craftify
            </span>
          </span>
        </a>
      </div>
    </header>
  );
}
