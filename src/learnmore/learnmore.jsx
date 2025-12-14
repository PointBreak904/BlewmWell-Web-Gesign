import React from "react";
import "./learnmore.css";

import GiftCard from "../assets/giftcard.webp";
import Faq from "../assets/faq.webp";
import Package from "../assets/package.webp";
import Contact from "../assets/contact.webp";

const cardItems = [
  { 
    title: "Packages", 
    link: "/packages", 
    image: Package,
    desc: "Explore our curated wellness packages designed to support your health goals." 
  },
  { 
    title: "Gift Cards", 
    link: "/gift-cards", 
    image: GiftCard,
    desc: "Share the gift of wellness with a digital or physical Blewm gift card."
  },
  { 
    title: "FAQs", 
    link: "/faqs", 
    image: Faq,
    desc: "Find clear answers to the most common questions about our services." 
  },
  { 
    title: "Contact", 
    link: "/contact", 
    image: Contact,
    desc: "Get in touch with our team for inquiries, assistance, or appointments." 
  },
];

const LearnMore = () => {
  return (
    <div id="learn-more-section" className="main">
      <div className="learnmore-intro">
        <h2>Learn More About What We Offer</h2>
        <p>
          Discover helpful resources and quick-access links to guide you through our services.
          Choose any of the sections below to explore packages, browse gift options, find answers,
          or reach out to our support team.
        </p>
      </div>

      <div className="learnmore-container">
        {cardItems.map((item) => (
          <a href={item.link} key={item.title} className="learnmore-card">
            <img src={item.image} alt={item.title} className="learnmore-img" />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default LearnMore;
