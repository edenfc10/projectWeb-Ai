import Link from "next/link";

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> פחות לחפש. יותר למצוא את עצמך.
          </p>
          <h1>
            הסטייל שלך
            <br />
            <em>מתחיל כאן.</em>
          </h1>
          <p className="hero-description">
            לא צריך להכיר את כל החנויות כדי למצוא משהו שמתאים לך. ספרו לנו לאן יוצאים ומה אתם
            אוהבים, וקבלו כיוון ברור לפריטים שאפשר לחפש אצל חנויות אחרות.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/discover">
              נתחיל לגלות <span aria-hidden="true">←</span>
            </Link>
            <a className="text-link" href="#how-it-works">
              איך זה עובד?
            </a>
          </div>
          <p className="small-note">ללא חשבון · ללא תשלום · קישורים לחנויות חיצוניות</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-back" />
          <div className="art-card art-card-top">
            <span>01 / THE MOOD</span>
            <strong>
              מה מרגיש
              <br />
              בדיוק אני?
            </strong>
          </div>
          <div className="art-ring" />
          <div className="art-card art-card-main">
            <span className="art-sun">✳</span>
            <strong>
              YOUR STYLE
              <br />
              YOUR RULES.
            </strong>
            <span className="art-card-footer">
              make it yours <span>↗</span>
            </span>
          </div>
          <div className="art-card art-card-bottom">
            <span>02 / THE FIND</span>
            <strong>
              פריטים שכיף
              <br />
              לגלות.
            </strong>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="how-section">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">קצת יותר פשוט</p>
            <h2>
              שלושה צעדים.
              <br />
              <em>הרבה יותר אתם.</em>
            </h2>
          </div>
          <div className="steps">
            <article className="step">
              <span className="step-number">01</span>
              <h3>בוחרים כיוון</h3>
              <p>מגדירים סגנון, אירוע ומזג אוויר בכמה שניות.</p>
            </article>
            <article className="step">
              <span className="step-number">02</span>
              <h3>מקבלים רעיונות</h3>
              <p>רואים פריטי לבוש שכדאי להתחיל מהם את החיפוש.</p>
            </article>
            <article className="step">
              <span className="step-number">03</span>
              <h3>ממשיכים לחנות</h3>
              <p>פותחים חיפוש בחנויות חיצוניות ובוחרים בעצמכם מה מתאים.</p>
            </article>
          </div>
          <Link className="button button-dark" href="/discover">
            יאללה, ננסה <span aria-hidden="true">←</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
