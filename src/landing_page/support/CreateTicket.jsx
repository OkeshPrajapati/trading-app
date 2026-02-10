import React, { useState } from "react";
// import "./support.css";

const data = [
  { title: "Account Opening", icon: "+" },
  { title: "Your Zerodha Account", icon: "👤" },
  { title: "Kite", icon: "📈" },
  { title: "Funds", icon: "₹" },
  { title: "Console", icon: "◎" },
  { title: "Coin", icon: "🪙" },
];

export default function Support() {
  return (
    <div className="container px-3 px-md-5 mt-4">
      <div className="row">
        {/* LEFT */}
        <div className="col-12 col-md-8">
          <div className="support-left">
            {data.map((item, i) => (
              <AccordionItem key={i} item={item} />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-12 col-md-4 mt-4 mt-md-0">
          <div className="support-right">
            <div className="info-box">
              Due to high volume, <a href="#">reactivation</a> requests may take
              an extra 24–48 business hours to process.
            </div>

            <div className="quick-links">
              <h6>Quick links</h6>
              <ol>
                <li>Track account opening</li>
                <li>Track segment activation</li>
                <li>Intraday margins</li>
                <li>Kite user manual</li>
                <li>Learn how to create a ticket</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccordionItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion-box">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <div className="left">
          <div className="icon">{item.icon}</div>
          <span>{item.title}</span>
        </div>

        <div className={`chevron ${open ? "rotate" : ""}`}>
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="#387ed1"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      {open && (
        <div className="accordion-content">
          <p>Option 1</p>
          <p>Option 2</p>
          <p>Option 3</p>
          <p>Option 4</p>
          <p>Option 5</p>
        </div>
      )}
    </div>
  );
}
