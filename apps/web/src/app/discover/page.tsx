"use client";

import { useState, type FormEvent } from "react";
import { discoverItems, type DiscoveryPreferences, type DiscoveryItem } from "@/lib/discovery";

const initial: DiscoveryPreferences = {
  style: "minimal",
  occasion: "everyday",
  weather: "mild",
  fit: "unisex",
};

export default function DiscoverPage() {
  const [preferences, setPreferences] = useState<DiscoveryPreferences>(initial);
  const [items, setItems] = useState<DiscoveryItem[] | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setItems(discoverItems(preferences));
  }

  return (
    <main id="main" className="discover shell">
      <div className="discover-header">
        <p className="eyebrow">נקודת התחלה טובה</p>
        <h1>
          מה לובשים <em>היום?</em>
        </h1>
        <p>
          בחרו כמה פרטים וקבלו רעיונות לחיפוש פריטים בחנויות חיצוניות. זו גרסת גילוי ראשונית; המלצות
          AI מותאמות אישית יתווספו בהמשך.
        </p>
      </div>
      <div className="discovery-grid">
        <form className="discovery-form" onSubmit={submit}>
          <label htmlFor="fit">למי מחפשים?</label>
          <select
            id="fit"
            value={preferences.fit}
            onChange={(event) =>
              setPreferences({
                ...preferences,
                fit: event.target.value as DiscoveryPreferences["fit"],
              })
            }
          >
            <option value="unisex">יוניסקס</option>
            <option value="women">נשים</option>
            <option value="men">גברים</option>
          </select>
          <label htmlFor="style">איזה סגנון מתאים?</label>
          <select
            id="style"
            value={preferences.style}
            onChange={(event) =>
              setPreferences({
                ...preferences,
                style: event.target.value as DiscoveryPreferences["style"],
              })
            }
          >
            <option value="minimal">מינימליסטי</option>
            <option value="classic">קלאסי</option>
            <option value="street">סטריט</option>
          </select>
          <label htmlFor="occasion">לאן יוצאים?</label>
          <select
            id="occasion"
            value={preferences.occasion}
            onChange={(event) =>
              setPreferences({
                ...preferences,
                occasion: event.target.value as DiscoveryPreferences["occasion"],
              })
            }
          >
            <option value="everyday">יום יום</option>
            <option value="work">עבודה</option>
            <option value="evening">ערב</option>
          </select>
          <label htmlFor="weather">איזה מזג אוויר?</label>
          <select
            id="weather"
            value={preferences.weather}
            onChange={(event) =>
              setPreferences({
                ...preferences,
                weather: event.target.value as DiscoveryPreferences["weather"],
              })
            }
          >
            <option value="mild">נעים</option>
            <option value="warm">חם</option>
            <option value="cold">קר</option>
          </select>
          <button className="button button-primary" type="submit">
            הציגו לי כיוונים <span aria-hidden="true">←</span>
          </button>
        </form>
        <section className="results-panel" aria-live="polite" aria-label="כיווני חיפוש">
          <p className="eyebrow">YOUR EDIT</p>
          <h2>{items ? "כיוונים בשבילכם" : "מקום להתחיל ממנו"}</h2>
          <p>
            {items
              ? "בחרו פריט ופתחו חיפוש בחנות. התוצאות והמחירים הם של החנות עצמה."
              : "מלאו את הבחירות משמאל ונציע שלושה סוגי פריטים שכדאי לחפש."}
          </p>
          {items && (
            <div className="result-list">
              {items.map((item) => (
                <article className="result-item" key={item.category}>
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.category}</small>
                  </div>
                  <div className="shop-links">
                    {item.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={"חיפוש " + item.label + " ב־" + link.name}
                      >
                        {link.name} ↗
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="disclaimer">
            אנחנו מפנים לחיפוש בחנויות אחרות. אין כרגע רכישה, מלאי או מחירים באתר הזה.
          </p>
        </section>
      </div>
    </main>
  );
}
