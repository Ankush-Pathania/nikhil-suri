import { AboutGraphic } from "./AboutGraphic";
import { AboutMotion } from "./AboutMotion";
import { AboutPortrait } from "./AboutPortrait";
import "./about.css";

export interface AboutProps {
  portraitSrc?: string;
}

/**
 * Editorial About Me spread immediately following the Hero section.
 * Maintains seamless black background continuity and asymmetric magazine layout.
 */
export function About({ portraitSrc }: AboutProps) {
  return (
    <AboutMotion className="about-root">
      {/* Stage 01: Upper-left grain & restrained bottom-left ambient glow */}
      <div aria-hidden="true" className="about-grain-layer" />
      <div
        aria-hidden="true"
        data-about-animate="glow"
        data-about-parallax="glow"
        className="about-ambient-glow"
      />

      <div className="about-stage">
        {/* Visual Cluster (Left Label + Overlapping Red Graphic + Central Portrait) */}
        <div className="about-visual-cluster">
          <p
            data-about-animate="label"
            data-about-parallax="label"
            className="about-label"
          >
            TRADING{" "}
            <span className="font-semibold text-accent" aria-hidden="true">
              ×
            </span>{" "}
            CULTURE{" "}
            <span className="font-semibold text-accent" aria-hidden="true">
              ×
            </span>{" "}
            ENTREPRENEURSHIP
          </p>

          <AboutPortrait src={portraitSrc} />

          <div data-about-parallax="graphic" className="about-graphic-wrap">
            <div data-about-pointer="graphic">
              <AboutGraphic />
            </div>
          </div>
        </div>

        {/* Bottom-Left Personal Information */}
        <div className="about-info-grid">
          <div data-about-animate="info" className="about-info-block">
            <span className="about-info-title">BASED IN INDIA</span>
            <p>
              Exploring financial markets,
              <br />
              culture and entrepreneurship.
            </p>
          </div>

          <div data-about-animate="info" className="about-info-block">
            <span className="about-info-title">NIKHIL SURI</span>
            <p>
              BBA — Chandigarh University
              <br />
              Trading since 2023
            </p>
          </div>
        </div>

        {/* Right-Side Biography with Thin Vertical Red Divider */}
        <div className="about-bio-wrap">
          <span
            aria-hidden="true"
            data-about-animate="divider"
            className="about-vertical-divider"
          />

          <div className="about-hello-mask">
            <h2
              id="about-heading"
              data-about-animate="hello"
              className="about-hello"
            >
              HELLO.
            </h2>
          </div>

          <div className="about-bio-body">
            <p data-about-animate="bio-p">
              <strong className="about-bio-strong">I&apos;m Nikhil Suri</strong>,
              a BBA graduate who stepped into the world of financial markets in
              2023.
            </p>

            <p data-about-animate="bio-p">
              My journey revolves around forex, crypto, day trading, and
              scalping. Through Gangsta Trading, I&apos;m building a personal
              brand around financial markets, discipline, and independent
              thinking.
            </p>

            <p data-about-animate="bio-p">
              But my ambitions go beyond trading. I&apos;m exploring
              entrepreneurship, content creation, and building a clothing brand
              alongside my sister.
            </p>

            <p data-about-animate="bio-p" className="about-bio-strong">
              For me, the charts are just the beginning.
            </p>
          </div>
        </div>

        {/* Bottom-Center Editorial Statement */}
        <p data-about-animate="footer" className="about-footer-statement">
          More than a trader.
          <br />
          <span className="about-footer-accent">
            Building beyond the charts.
          </span>
        </p>
      </div>
    </AboutMotion>
  );
}
