export type Style = "minimal" | "classic" | "street";
export type Occasion = "everyday" | "work" | "evening";
export type Weather = "warm" | "mild" | "cold";
export type Fit = "women" | "men" | "unisex";

export type DiscoveryPreferences = {
  style: Style;
  occasion: Occasion;
  weather: Weather;
  fit: Fit;
};

export type DiscoveryItem = {
  category: string;
  label: string;
  query: string;
  links: { name: string; url: string }[];
};

const styles: Record<Style, string> = {
  minimal: "minimal",
  classic: "classic",
  street: "streetwear",
};
const occasions: Record<Occasion, string> = {
  everyday: "casual",
  work: "smart casual",
  evening: "evening",
};
const fits: Record<Fit, string> = {
  women: "women",
  men: "men",
  unisex: "unisex",
};

export function discoverItems(input: DiscoveryPreferences): DiscoveryItem[] {
  const pieces =
    input.weather === "cold"
      ? [
          ["שכבה עליונה", "מעיל או ז׳קט", "jacket"],
          ["חלק עליון", "סריג", "knit sweater"],
          ["נעליים", "נעליים סגורות", "boots"],
        ]
      : input.weather === "warm"
        ? [
            ["חלק עליון", "חולצה קלילה", "lightweight shirt"],
            ["חלק תחתון", "מכנסיים קלילים", "lightweight trousers"],
            ["נעליים", "נעליים קלילות", "summer shoes"],
          ]
        : [
            ["שכבה עליונה", "שכבה קלה", "light jacket"],
            ["חלק תחתון", "מכנסיים", "trousers"],
            ["נעליים", "נעליים יומיומיות", "casual shoes"],
          ];

  return pieces.map(([category, label, term]) => {
    const query = [styles[input.style], occasions[input.occasion], term, fits[input.fit]].join(" ");
    const encoded = encodeURIComponent(query);
    return {
      category,
      label,
      query,
      links: [
        { name: "ASOS", url: "https://www.asos.com/search/?q=" + encoded },
        { name: "Amazon", url: "https://www.amazon.com/s?k=" + encoded },
      ],
    };
  });
}
