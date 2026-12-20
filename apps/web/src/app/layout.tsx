import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fit For You | סטייל שמתאים לך",
  description: "גלו רעיונות ללבוש וחפשו פריטים שמתאימים לסגנון שלכם.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip-link" href="#main">
          דלגו לתוכן
        </a>
        <header className="site-header">
          <div className="shell nav-row">
            <Link className="wordmark" href="/" aria-label="Fit For You, עמוד הבית">
              FIT <span>FOR</span> YOU<span className="wordmark-dot">.</span>
            </Link>
            <nav className="nav-links" aria-label="ניווט ראשי">
              <Link href="/#how-it-works">איך זה עובד</Link>
              <Link href="/discover">גילוי פריטים</Link>
            </nav>
            <Link className="nav-cta" href="/discover">
              למצוא את הסגנון שלי <span aria-hidden="true">←</span>
            </Link>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-row">
            <span>FIT FOR YOU · 2026</span>
            <span>רעיונות ללבוש, בדרך שלך.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
