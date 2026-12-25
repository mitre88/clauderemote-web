import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{
        background: "#0D0A05",
        borderTop: "1px solid rgba(255, 140, 0, 0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">🦊</span>
              <span
                className="font-black text-xl"
                style={{
                  background: "linear-gradient(135deg, #FF8C00, #FFB347)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ClaudeRemote
              </span>
            </div>
            <p className="text-text-muted text-sm text-center md:text-left">
              Built with 🧡 for the Claude Code community
            </p>
            <p className="text-text-muted text-xs">
              By{" "}
              <a
                href="https://twitter.com/dralexmitre"
                className="transition-colors hover:text-brand-orange"
                style={{ color: "#A0896A" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Dr. Alex Mitre
              </a>
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6 justify-center" aria-label="Footer navigation">
            <a
              href="https://twitter.com/dralexmitre"
              className="text-text-muted hover:text-brand-orange transition-colors text-sm flex items-center gap-1.5"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Twitter / X
            </a>
            <Link
              href="/privacy-policy"
              className="text-text-muted hover:text-brand-orange transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-text-muted hover:text-brand-orange transition-colors text-sm"
            >
              Terms of Service
            </Link>
            <Link
              href="/support"
              className="text-text-muted hover:text-brand-orange transition-colors text-sm"
            >
              Support
            </Link>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
        >
          <p className="text-xs text-text-muted">
            Copyright 2026 ClaudeRemote. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Not affiliated with Anthropic. ClaudeRemote is an independent open-source project.
          </p>
        </div>
      </div>
    </footer>
  );
}
