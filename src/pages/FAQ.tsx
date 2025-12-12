import { useState } from "react";
import { faqs } from "../data/faq";
import "./FAQ.css";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="faq-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            Frequently Asked Questions
            <span className="accent-red">.</span>
          </h1>
          <p className="page-description">
            Find answers to common questions about GDG and our community.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${openId === faq.id ? "open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openId === faq.id ? "−" : "+"}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

