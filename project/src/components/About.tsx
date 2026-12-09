
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { company } from '../data/content';

import './About.css';
export default function About({ reduced }: { reduced: boolean }) {
  const imgRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [40, -40]
  );

  return (
    <section id="about" className="about-section">

      {/* Background decoration */}
      <div className="about-orb orb-one" />
      <div className="about-orb orb-two" />

      <div className="about-container">

        {/* Section intro */}
        <div className="about-intro">
          <Reveal>
            <p className="about-eyebrow">THE STORY OF RAMBHAKT TEX</p>

            <h2 className="about-main-title">
              More than yarn.
              <br />
              <span>A mark of craftsmanship.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="about-subtitle">
              Rooted in Surat's textile heritage, driven by precision,
              and woven with a commitment to quality.
            </p>
          </Reveal>
        </div>

        {/* Main content */}
        <div className="about-grid">

          {/* Visual side */}
          <div className="about-visual" ref={imgRef}>

            <motion.div
              style={{ y }}
              className="about-image-card"
            >
              <img
                src="https://images.pexels.com/photos/8246482/pexels-photo-8246482.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Textile manufacturing machinery"
              />

              <div className="about-image-overlay" />

              <div className="about-image-content">
                <span>OUR MANUFACTURING ROOTS</span>
                <h3>Made with precision.</h3>
                <p>{company.location}, {company.state}</p>
              </div>
            </motion.div>

            {/* Floating 3D-style yarn element */}
            <motion.div
              className="yarn-sphere"
              animate={reduced ? {} : {
                y: [0, -18, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <div className="yarn-ring ring-one" />
              <div className="yarn-ring ring-two" />
              <div className="yarn-ring ring-three" />
              <span>RT</span>
            </motion.div>

            <div className="about-image-decoration" />

          </div>

          {/* Text side */}
          <div className="about-content">

            <Reveal>
              <p className="about-eyebrow">WHO WE ARE</p>

              <h3 className="about-heading">
                Where yarn arrives
                <span> and fabric leaves.</span>
              </h3>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="about-description">
                {company.intro}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="about-description">
                In Surat's textile heartland, our loom shed combines
                waterjet technology with disciplined process control.
                From the first roll to the last, we strive for precision,
                consistency and quality.
              </p>
            </Reveal>

            {/* Animated threads */}
            <div className="thread-lines">
              {[1, 2, 3, 4, 5].map((item) => (
                <motion.div
                  key={item}
                  className={`thread-line thread-${item}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.2,
                    delay: item * 0.12,
                  }}
                />
              ))}
            </div>

            {/* Highlights */}
            <div className="about-highlights">

              <div className="about-highlight">
                <h4>Precision</h4>
                <p>In every process</p>
              </div>

              <div className="about-highlight">
                <h4>Consistency</h4>
                <p>In every roll</p>
              </div>

            </div>

            <Reveal delay={0.35}>
              <a href="#highlights" className="about-link">
                EXPLORE OUR CAPABILITIES
                <span>→</span>
              </a>
            </Reveal>

          </div>
        </div>

        {/* Moving brand strip */}
        <div className="about-marquee">
          <motion.div
            className="marquee-track"
            animate={reduced ? {} : { x: ['0%', '-50%'] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                CRAFTED WITH CARE ✳ WOVEN WITH PRECISION ✳
              </span>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
