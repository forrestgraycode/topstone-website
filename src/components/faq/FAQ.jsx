import "./faq.css";

const faqData = [
  {
    question: "How long do we have the room?",
    answer:
      "Private events are 4 hours based on your preference. You may also come in early to decorate. The building opens at 9:00 AM.",
  },
  {
    question: "Can we bring in decorations and centerpieces?",
    answer:
      "Yes, decorations and centerpieces are welcome as long as you do not use tape on the walls or cause any damage to the room.",
  },
  {
    question: "Can we bring in cake or desserts?",
    answer:
      "Yes. Desserts are the only food allowed to be brought into the restaurant. They must come from a store or licensed bakery. We can cut and serve your cake for a $25 fee.",
  },
  {
    question: "How many guests fit at a table?",
    answer:
      "Our round tables typically seat 8 guests. We can adjust that by 2 seats if needed.",
  },
  {
    question: "What is included in the package?",
    answer:
      "Standard white tablecloths with a colored napkin of your choice are included. All plates, cups, and cutlery are also provided. Chair covers are an additional $3 each, and floor-length tablecloths are an additional $5 per table.",
  },
];

const extraInfo = [
  "Children under 10 years old are $12.95.",
  "Children under 5 years old are free.",
  "We do have background music and a microphone available if needed.",
];

const FAQ = () => {
  return (
    <div className="faq-master-container">
      <div className="faq-content">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <p className="faq-subtitle">
          Everything you need to know about hosting your event with us.
        </p>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div className="faq-card" key={index}>
              <h2 className="faq-question">{item.question}</h2>
              <p className="faq-answer">{item.answer}</p>
            </div>
          ))}
        </div>

        <div className="faq-extra-box">
          <h2 className="faq-extra-title">Additional Information</h2>
          <ul className="faq-extra-list">
            {extraInfo.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FAQ;