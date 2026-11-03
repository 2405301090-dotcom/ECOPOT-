import React, { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How long do EcoPots last?',
      answer: 'Our pots typically last 2–5 years depending on conditions. Indoor pots last longer, while outdoor pots gradually decompose as intended. If you want to extend their life, keep them sheltered from constant heavy rain.'
    },
    {
      question: 'Are they waterproof?',
      answer: 'Our pots are water-resistant, not fully waterproof — and that\'s by design! The slight porosity allows air to reach the roots, which is actually healthier for plants. We include a natural saucer with each pot to protect surfaces.'
    },
    {
      question: 'Can I plant the pot directly in the ground?',
      answer: 'Yes! Our seed starter pots are specifically designed for this. Simply plant the entire pot into the soil — it will decompose and nourish the plant. For larger pots, we recommend removing the plant first for best results.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Yes! We ship to over 30 countries. All international shipments are carbon-offset and we use recyclable packaging materials. Delivery typically takes 7–14 business days depending on your location.'
    },
    {
      question: 'What if my pot arrives damaged?',
      answer: 'We have a no-questions-asked replacement policy. Simply send us a photo of the damaged pot and we\'ll ship a new one right away — free of charge. The damaged pot can be composted!'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="section faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">FAQ</span>
          <h2>Common Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-item fade-in visible ${isOpen ? 'active' : ''}`}>
                <button 
                  className="faq-question"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span className="faq-icon">{isOpen ? '×' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

