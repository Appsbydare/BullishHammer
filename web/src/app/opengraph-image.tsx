import { ImageResponse } from "next/og";

export const alt = "Bullish Hammer - free candlestick pattern scanner for forex, gold and crypto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The green candle is the hammer: small body on top, long lower wick.
export default function OpengraphImage() {
  const candles = [60, 95, 70, 40, 110];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0d10", color: "#f4f4f5", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 120 }}>
          {candles.map((h, i) => (
            <div key={i} style={{ display: "flex", flexDirection: i === 3 ? "column-reverse" : "column", alignItems: "center", width: 26 }}>
              <div style={{ width: 4, height: i === 3 ? 70 : 24, background: i === 3 ? "#22c55e" : "#52525b" }} />
              <div style={{ width: 26, height: h * (i === 3 ? 0.35 : 0.6), background: i === 3 ? "#22c55e" : "#3f3f46", borderRadius: 3 }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2 }}>Bullish Hammer</div>
          <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 12 }}>Free candlestick pattern scanner</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#a1a1aa" }}>
          <span>Forex · Gold · Crypto</span>
          <span>H1 · H4 · D1 · updated hourly</span>
        </div>
      </div>
    ),
    size,
  );
}
