import React, { useState } from "react";
import "./about.css";
import PlaceholderImg from "../assets/blewmloading.webp";
import Dr1 from "../assets/dr1.webp"
import Dr2 from "../assets/dr2.webp"
import Dr3 from "../assets/dr3.webp"


const officers = [
  {
    name: "Greg A. Smith, M.D., Red Pill Medical, Inc.",
    title: "Chief Medical Officer – Lifestyle Wellness",
    image: Dr1,
    summary: `
Dr. Smith is the former Director of Pain Management at Harbor UCLA and Assistant Clinical Professor at UCLA. 
He formed the Comprehensive Pain Relief Group Inc. in 2001 and GS Medical Center Inc. in 2004. 
He created the NESP Program to combat addiction and chronic pain and is now President and CEO of Red Pill Medical, Inc., 
focusing on medical-grade cannabinoid supplements and pharmaceutical development. 
He has also produced multiple documentary films, hosted the radio show “Truth, Medicine, and Politics,” 
and lectures nationwide.
    `
  },
  {
    name: "John P. Sosa, M.D., DipABLM",
    title: "Chief Medical Officer – Lifestyle Medications",
    image: Dr3,
    summary: `
Dr. Sosa is double board certified in Family Medicine and Lifestyle Medicine. 
He completed surgical and family medicine residencies in Michigan, later providing primary care with BayCare Medical Group in Tampa, FL. 
He focuses on health optimization, longevity, and lifestyle-based prevention. 
He previously founded a Lifestyle Medicine and Aesthetic practice and is a vegan athlete and father of four. 
His affiliations include AAFP, ACLM, A4M, and ASLMS.
    `
  },
  {
    name: "Joel Kahn, M.D., FACC",
    title: "Chief Medical Officer",
    image: Dr2,
    summary: `
Dr. Kahn is a practicing cardiologist and Clinical Professor of Medicine at Wayne State University. 
Known as a leading holistic cardiologist, he emphasizes plant-based nutrition and integrative prevention. 
He co-founded PBNSG, created IV formulas for multiple wellness organizations, and appears frequently on national television and podcasts. 
He is triple board-certified and author of several books including "Your Whole Heart Solution" and "The Plant Based Solution."
    `
  }
];

const About = () => {
  const [activeOfficer, setActiveOfficer] = useState(null);

  const openModal = (officer) => setActiveOfficer(officer);
  const closeModal = () => setActiveOfficer(null);

  return (
    <div id="about-wrapper" className="about-wrapper">
      <h1 className="about-title">About Our Team</h1>

      {/* Mission + Vision inside card container */}
      <div className="mv-card">
        <section className="mv-item">
          <h2>Our Mission</h2>
          <p>
            At Blewm Wellness, our mission is to advance health and longevity through 
            evidence-based treatments, lifestyle medicine, and accessible wellness solutions. 
            We strive to empower individuals to take control of their health by providing 
            proactive, personalized, and medically guided care.
          </p>
        </section>

        <section className="mv-item">
          <h2>Our Vision</h2>
          <p>
            Our vision is to redefine preventive wellness by merging modern medical science 
            with holistic, sustainable practices. We aim to create a future where optimal 
            health is achievable for everyone through education, innovation, and compassionate care.
          </p>
        </section>
      </div>

      {/* Medical Officers */}
      <section className="officers-section">
        <h2>Medical Leadership</h2>

        <div className="officer-container fade-overflow">
          {officers.map((officer) => (
            <div
              key={officer.name}
              className="officer-card"
              onClick={() => openModal(officer)}
            >
              <img src={officer.image} alt={officer.name} className="officer-img" />
              <h3>{officer.name}</h3>
              <h4>{officer.title}</h4>
              <p>{officer.summary.substring(0, 120)}...</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
        {activeOfficer && (
        <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content modal-formal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={closeModal}>×</button>

                <div className="modal-header-wrapper">
                    {/* Left side: Name, Title, Summary */}
                    <div className="modal-text-left">
                    <h3>{activeOfficer.name}</h3>
                    <h4>{activeOfficer.title}</h4>
                    <p>{activeOfficer.summary}</p>
                    </div>

                    {/* Right side: Image */}
                    <img
                    src={activeOfficer.image}
                    alt={activeOfficer.name}
                    className="modal-officer-img"
                    />
                </div>

                {/* Extra sections below (Education, Certifications, Publications) */}
                {activeOfficer.name === "Joel Kahn, M.D., FACC" && (
                    <div className="extra-sections">
                    <section className="extra-section">
                        <h4>Education</h4>
                        <p>Summa Cum Laude from the University of Michigan Medical School</p>
                    </section>

                    <section className="extra-section">
                        <h4>Licensure & Certifications</h4>
                        <ul>
                        <li>The first physician in the world to certify in Metabolic Cardiology with A4M/MMI from the University of South Florida. Dr. Kahn then founded the Kahn Center for Cardiac Longevity in Bingham Farms, MI.</li>
                        <li>Known as “America’s Healthy Heart Doc”, Dr. Kahn has triple board certification in Internal Medicine, Cardiovascular Medicine and Interventional Cardiology.</li>
                        </ul>
                    </section>

                    <section className="extra-section">
                        <h4>Publications</h4>
                        <p>Dr. Kahn has authored scores of publications in his field including articles, book chapters and monographs. He writes health articles and has six books in publication including:</p>
                        <ul>
                        <li>Your Whole Heart Solution</li>
                        <li>Dead Execs Don’t Get Bonuses</li>
                        <li>The Plant Based Solution</li>
                        <li>Lipoprotein(a): The Heart’s Silent Killer</li>
                        </ul>
                    </section>
                    </div>
                )}
                </div>

        </div>
        )}

    </div>
  );
};

export default About;
