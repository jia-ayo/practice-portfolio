"use client";

import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { useEffect, useState } from "react";
import { personalInfo, experience, skills, education } from "../data/portfolio";

export const CVDownload = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const generatePDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const html2canvas = (await import("html2canvas")).default;

      const element = document.getElementById("cv-content");
      if (!element) {
        console.error("CV content element not found");
        return;
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= 297;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      pdf.save("Joshua_Ilori_CV.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  return (
    <div>
      {isReady && (
        <motion.button
          onClick={generatePDF}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 z-40 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-full flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-500/50 transition-all shadow-2xl"
        >
          <FaDownload size={18} />
          <span className="hidden sm:inline">Download CV</span>
        </motion.button>
      )}
      {/* CV Content hidden from view but available for PDF */}
      <div style={{ display: "none" }}>
        <CVContent />
      </div>
    </div>
  );
};

const CVContent = () => {
  return (
    <div
      id="cv-content"
      style={{
        backgroundColor: "white",
        color: "#111827",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        fontSize: "13px",
        lineHeight: "1.5",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          borderBottom: "3px solid #0891b2",
          paddingBottom: "20px",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "bold",
            margin: "0 0 5px 0",
            color: "#111827",
          }}
        >
          {personalInfo.name}
        </h1>
        <h2
          style={{
            fontSize: "16px",
            color: "#0891b2",
            fontWeight: "bold",
            margin: "5px 0 15px 0",
          }}
        >
          {personalInfo.title}
        </h2>
        <div style={{ fontSize: "11px", lineHeight: "1.8" }}>
          <div>
            <strong>Email:</strong> {personalInfo.email}
          </div>
          <div>
            <strong>Phone:</strong> {personalInfo.phone}
          </div>
          <div>
            <strong>Location:</strong> {personalInfo.location}
          </div>
          <div>
            <strong>GitHub:</strong> github.com/jia-ayo |{" "}
            <strong>LinkedIn:</strong> linkedin.com/in/jia-ayo
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "25px" }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            borderBottom: "2px solid #0ea5e9",
            paddingBottom: "8px",
            marginBottom: "12px",
            color: "#111827",
          }}
        >
          Professional Summary
        </h3>
        <p
          style={{
            margin: "0",
            color: "#374151",
            fontSize: "12px",
            lineHeight: "1.6",
          }}
        >
          {personalInfo.summary}
        </p>
      </div>

      <div style={{ marginBottom: "25px" }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            borderBottom: "2px solid #0ea5e9",
            paddingBottom: "8px",
            marginBottom: "15px",
            color: "#111827",
          }}
        >
          Professional Experience
        </h3>
        {experience.map((job, idx) => (
          <div
            key={idx}
            style={{
              marginBottom: "18px",
              paddingLeft: "10px",
              borderLeft: "3px solid #0891b2",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "bold",
                    margin: "0",
                    color: "#111827",
                  }}
                >
                  {job.position}
                </div>
                <div
                  style={{
                    color: "#0891b2",
                    fontWeight: "bold",
                    fontSize: "12px",
                    margin: "2px 0",
                  }}
                >
                  {job.company}
                </div>
              </div>
              <div style={{ fontSize: "11px", color: "#666" }}>{job.date}</div>
            </div>
            <div
              style={{ fontSize: "11px", color: "#666", marginBottom: "6px" }}
            >
              {job.type}
            </div>
            <ul
              style={{
                margin: "6px 0",
                paddingLeft: "20px",
                fontSize: "11px",
                color: "#374151",
              }}
            >
              {job.highlights.slice(0, 3).map((highlight, i) => (
                <li key={i} style={{ marginBottom: "3px" }}>
                  {highlight}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {job.skills.slice(0, 6).map((skill, i) => (
                <span
                  key={i}
                  style={{
                    padding: "3px 8px",
                    backgroundColor: "#cffafe",
                    color: "#0c4a6e",
                    fontSize: "10px",
                    borderRadius: "3px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "25px" }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            borderBottom: "2px solid #0ea5e9",
            paddingBottom: "8px",
            marginBottom: "12px",
            color: "#111827",
          }}
        >
          Technical Skills
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          {skills.map((skillCategory, idx) => (
            <div key={idx}>
              <h4
                style={{
                  fontWeight: "bold",
                  color: "#0891b2",
                  fontSize: "12px",
                  margin: "0 0 8px 0",
                }}
              >
                {skillCategory.category}
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {(skillCategory.items || []).slice(0, 8).map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "3px 8px",
                      backgroundColor: "#e5e7eb",
                      color: "#1f2937",
                      fontSize: "10px",
                      borderRadius: "3px",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            borderBottom: "2px solid #0ea5e9",
            paddingBottom: "8px",
            marginBottom: "12px",
            color: "#111827",
          }}
        >
          Education
        </h3>
        {education.map((edu, idx) => (
          <div key={idx}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: "bold",
                margin: "0 0 3px 0",
                color: "#111827",
              }}
            >
              {edu.degree} in {edu.field}
            </div>
            <div
              style={{
                color: "#0891b2",
                fontWeight: "bold",
                fontSize: "12px",
                margin: "3px 0",
              }}
            >
              {edu.school}
            </div>
            <div
              style={{ fontSize: "11px", color: "#666", margin: "3px 0 8px 0" }}
            >
              {edu.year}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginBottom: "12px",
              }}
            >
              {(edu.skills || []).map((skill, i) => (
                <span
                  key={i}
                  style={{
                    padding: "3px 8px",
                    backgroundColor: "#e5e7eb",
                    color: "#1f2937",
                    fontSize: "10px",
                    borderRadius: "3px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "30px",
          paddingTop: "15px",
          borderTop: "1px solid #e5e7eb",
          textAlign: "center",
          fontSize: "10px",
          color: "#999",
        }}
      >
        <p>CV generated on {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
};
