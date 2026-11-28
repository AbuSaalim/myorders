"use client";
import React from "react";
import {
  Building2,
  HardHat,
  DraftingCompass,
  Factory,
  Code2,
  Building,
  Truck,
  HeartPulse,
} from "lucide-react";

const industries = [
  {
    name: "Corporate Company Profile",
    icon: Building2,
    color: "#003061",
    bg: "linear-gradient(135deg, #e8f0fe 0%, #d2e3fc 100%)",
    borderColor: "rgba(0, 48, 97, 0.16)",
    shadowColor: "rgba(0, 48, 97, 0.18)",
  },
  {
    name: "Construction Company Profile",
    icon: HardHat,
    color: "#d97706",
    bg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    borderColor: "rgba(217, 119, 6, 0.2)",
    shadowColor: "rgba(217, 119, 6, 0.2)",
  },
  {
    name: "Civil Contractor Profile",
    icon: DraftingCompass,
    color: "#0284c7",
    bg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    borderColor: "rgba(2, 132, 199, 0.2)",
    shadowColor: "rgba(2, 132, 199, 0.2)",
  },
  {
    name: "Manufacturing Company Profile",
    icon: Factory,
    color: "#f5683d",
    bg: "linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)",
    borderColor: "rgba(245, 104, 61, 0.22)",
    shadowColor: "rgba(245, 104, 61, 0.22)",
  },
  {
    name: "IT Company Profile",
    icon: Code2,
    color: "#6366f1",
    bg: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)",
    borderColor: "rgba(99, 102, 241, 0.2)",
    shadowColor: "rgba(99, 102, 241, 0.2)",
  },
  {
    name: "Real Estate Company Profile",
    icon: Building,
    color: "#059669",
    bg: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
    borderColor: "rgba(5, 150, 105, 0.2)",
    shadowColor: "rgba(5, 150, 105, 0.2)",
  },
  {
    name: "Logistics Company Profile",
    icon: Truck,
    color: "#2563eb",
    bg: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
    borderColor: "rgba(37, 99, 235, 0.2)",
    shadowColor: "rgba(37, 99, 235, 0.2)",
  },
  {
    name: "Healthcare Company Profile",
    icon: HeartPulse,
    color: "#e11d48",
    bg: "linear-gradient(135deg, #ffe4e6 0%, #fecdd3 100%)",
    borderColor: "rgba(225, 29, 72, 0.2)",
    shadowColor: "rgba(225, 29, 72, 0.2)",
  },
];

const LandingIndustries = () => {
  return (
    <section id="industries" className="industries-section">
      <div className="container">
        {/* Section Header */}
        <div className="row mb-5 text-center">
          <div className="col-12">
            <h2 className="industries-title">Industries We Specialize In</h2>
            <p className="industries-desc">
              We create customized Company Profile Design solutions for
              businesses across diverse industries, ensuring every profile
              reflects your brand identity, highlights your strengths, and
              supports your business goals.
            </p>
          </div>
        </div>

        {/* High-Standard Modern 4-Column Grid */}
        <div className="row justify-content-center g-3 g-lg-4">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={index}
                className="col-6 col-sm-6 col-md-4 col-lg-3"
              >
                <div
                  className="industry-card"
                  style={{
                    "--hover-border": industry.borderColor,
                    "--hover-shadow": industry.shadowColor,
                    "--accent-color": industry.color,
                  }}
                >
                  {/* Premium Icon Stage */}
                  <div className="icon-stage">
                    <div
                      className="icon-squircle"
                      style={{
                        background: industry.bg,
                        borderColor: industry.borderColor,
                      }}
                    >
                      <IconComponent
                        size={32}
                        strokeWidth={2}
                        style={{ color: industry.color }}
                        className="industry-svg-icon"
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="industry-name">{industry.name}</h3>

                  {/* Subtle Bottom Accent Glow Line */}
                  <div
                    className="accent-line"
                    style={{ background: industry.color }}
                  />
                </div>
              </div>
            );
          })}

          {/* Bottom Note */}
          <div className="col-12 text-center">
            <p className="industries-footer-note">
              ...and many more industries, tailored to your specific business
              requirements
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .industries-section {
          background-color: #ffffff;
          padding: 85px 0 90px 0;
          position: relative;
        }

        /* Clean Typography */
        .industries-title {
          font-size: 34px;
          font-weight: 700;
          color: #0b2238;
          font-family: var(--heading-font);
          margin-bottom: 14px;
          letter-spacing: -0.4px;
        }

        .industries-desc {
          font-size: 15.5px;
          color: #555555;
          max-width: 840px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* Modern High-Standard Card Design */
        .industry-card {
          background: #ffffff;
          border: 1px solid #edf2f7;
          border-radius: 18px;
          padding: 32px 20px 24px 20px;
          text-align: center;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.02);
          position: relative;
          overflow: hidden;
          transition:
            transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.3s ease;
          cursor: pointer;
        }

        .industry-card:hover {
          transform: translateY(-6px);
          border-color: var(--hover-border);
          box-shadow: 0 16px 36px var(--hover-shadow);
        }

        /* Icon Display Stage */
        .icon-stage {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .icon-squircle {
          width: 76px;
          height: 76px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
          transition:
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .industry-card:hover .icon-squircle {
          transform: scale(1.1) rotate(-3deg);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
        }

        :global(.industry-svg-icon) {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .industry-card:hover :global(.industry-svg-icon) {
          transform: scale(1.08);
        }

        /* Title */
        .industry-name {
          font-size: 15.5px;
          font-weight: 700;
          color: #0b2238;
          line-height: 1.45;
          margin: 0;
          font-family: var(--heading-font);
          transition: color 0.25s ease;
        }

        .industry-card:hover .industry-name {
          color: var(--accent-color);
        }

        /* Subtle Bottom Accent Line */
        .accent-line {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0%;
          height: 3px;
          border-radius: 3px 3px 0 0;
          transform: translateX(-50%);
          transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .industry-card:hover .accent-line {
          width: 45%;
        }

        .industries-footer-note {
          font-size: 14.5px;
          color: #64748b;
          margin-top: 38px;
          font-style: italic;
        }

        @media (max-width: 991px) {
          .industries-section {
            padding: 65px 0;
          }
          .industries-title {
            font-size: 28px;
          }
          .industry-card {
            padding: 24px 16px 20px 16px;
          }
          .icon-squircle {
            width: 68px;
            height: 68px;
            border-radius: 18px;
          }
          .industry-name {
            font-size: 14px;
          }
        }

        @media (max-width: 576px) {
          .industries-section {
            padding: 50px 0;
          }
          .industries-title {
            font-size: 24px;
          }
          .industry-card {
            padding: 20px 12px 18px 12px;
            border-radius: 14px;
          }
          .icon-stage {
            margin-bottom: 14px;
          }
          .icon-squircle {
            width: 58px;
            height: 58px;
            border-radius: 16px;
          }
          :global(.industry-svg-icon) {
            width: 26px !important;
            height: 26px !important;
          }
          .industry-name {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
};

export default LandingIndustries;
