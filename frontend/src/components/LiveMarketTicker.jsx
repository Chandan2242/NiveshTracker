
import React from "react";
import "./LiveMarketTicker.css";

const markets = [
  { name: "NASDAQ", value: "26,972.62", change: "55.49 (0.21%)", positive: true },
  { name: "FTSE 100", value: "9,280", change: "-16.68 (-0.18%)", positive: false },
  { name: "NIKKEI", value: "66,329.5", change: "1,636.38 (2.53%)", positive: true },
  { name: "CRUDE", value: "8,298", change: "259 (3.22%)", positive: true },
  { name: "USD/INR", value: "95.0155", change: "0.01 (0.01%)", positive: true },
  { name: "SENSEX", value: "74,715.04", change: "-1,092.06 (-1.44%)", positive: false },
  { name: "NIFTY 50", value: "23,547.75", change: "-359.4 (-1.50%)", positive: false },
  { name: "GOLD", value: "1,56,000", change: "", positive: true },
];

function MarketItems() {
  return (
    <div className="market-ticker-group">
      {markets.map((item) => (
        <div className="market-ticker-item" key={item.name}>
          <span className="market-name">{item.name}</span>
          <span className="market-value">{item.value}</span>

          {item.change && (
            <span
              className={`market-change ${
                item.positive ? "market-positive" : "market-negative"
              }`}
            >
              {item.change}
              <span>{item.positive ? "↗" : "↘"}</span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function LiveMarketTicker() {
  return (
    <div className="market-ticker">
      <div className="market-ticker-track">
        <MarketItems />
        <MarketItems />
      </div>
    </div>
  );
}
