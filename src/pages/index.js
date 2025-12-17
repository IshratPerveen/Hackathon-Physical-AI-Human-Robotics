import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <div className={styles.badge}>
              🤖 Advanced Robotics Education
            </div>
            <h1 className={styles.heroTitle}>
              Physical AI &<br/>
              Humanoid Robotics
            </h1>
            <p className={styles.heroSubtitle}>
              From Digital Intelligence to Embodied Action
            </p>
            <p className={styles.heroDescription}>
              Master the complete stack: ROS 2, Digital Twins, NVIDIA Isaac, and Vision-Language-Action systems.
              Build autonomous humanoid robots that perceive, reason, and act in the physical world.
            </p>
            <div className={styles.buttons}>
              <Link
                className="button button--primary button--lg"
                to="/docs/intro/what-is-physical-ai">
                Start Learning →
              </Link>
              <Link
                className="button button--outline button--secondary button--lg"
                to="https://github.com/yourusername/Physical-AI-Humanoid-Robotics">
                GitHub
              </Link>
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroImageContainer}>
              <svg viewBox="0 0 400 400" className={styles.heroImage}>
                <defs>
                  <linearGradient id="humanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#f59e0b', stopOpacity: 1}} />
                  </linearGradient>
                  <linearGradient id="robotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#8b5cf6', stopOpacity: 1}} />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Background gradient circles */}
                <circle cx="100" cy="100" r="180" fill="url(#robotGrad)" opacity="0.15"/>
                <circle cx="300" cy="300" r="150" fill="url(#humanGrad)" opacity="0.15"/>

                {/* Human hand (left) */}
                <g filter="url(#glow)" transform="rotate(-10, 140, 200)">
                  {/* Human forearm */}
                  <path d="M100,180 Q95,160 110,140 Q125,120 140,125 Q155,130 160,150 Q165,170 155,190 Q150,200 140,205 Q125,210 110,205 Q105,200 100,190 Z" fill="url(#humanGrad)" />

                  {/* Human palm */}
                  <path d="M140,200 Q145,190 155,185 Q160,185 165,190 Q170,195 165,200 Q170,205 165,210 Q160,215 150,215 Q145,215 140,210 Q135,205 140,200 Z" fill="url(#humanGrad)" />

                  {/* Human fingers */}
                  <path d="M150,185 L150,165 L155,165 L155,185 Z" fill="url(#humanGrad)" />
                  <path d="M158,183 L158,163 L162,163 L162,183 Z" fill="url(#humanGrad)" />
                  <path d="M165,185 L165,165 L169,165 L169,185 Z" fill="url(#humanGrad)" />
                  <path d="M170,190 L170,170 L174,170 L174,190 Z" fill="url(#humanGrad)" />
                </g>

                {/* Robotic hand (right) */}
                <g filter="url(#glow)" transform="rotate(10, 260, 200)">
                  {/* Robotic forearm with circuit patterns */}
                  <path d="M220,180 Q225,160 240,140 Q255,120 270,125 Q285,130 290,150 Q295,170 285,190 Q280,200 270,205 Q255,210 240,205 Q235,200 230,190 Q225,180 220,180 Z" fill="url(#robotGrad)" />

                  {/* Circuit patterns on forearm */}
                  <path d="M240,150 m0,3 a3,3 0 1,0 0,-6 a3,3 0 1,0 0,6" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
                  <path d="M250,145 h6" stroke="white" strokeWidth="1" opacity="0.5"/>
                  <path d="M250,155 h6" stroke="white" strokeWidth="1" opacity="0.5"/>

                  {/* Robotic palm with circuit patterns */}
                  <path d="M260,200 Q265,190 275,185 Q280,185 285,190 Q290,195 285,200 Q290,205 285,210 Q280,215 270,215 Q265,215 260,210 Q255,205 260,200 Z" fill="url(#robotGrad)" />

                  {/* Circuit patterns on palm */}
                  <path d="M268,200 m0,2 a2,2 0 1,0 0,-4 a2,2 0 1,0 0,4" stroke="white" strokeWidth="0.8" fill="none" opacity="0.7"/>
                  <path d="M275,197 h4" stroke="white" strokeWidth="0.8" opacity="0.7"/>
                  <path d="M275,203 h4" stroke="white" strokeWidth="0.8" opacity="0.7"/>

                  {/* Robotic fingers */}
                  <rect x="270" y="185" width="5" height="15" rx="2" fill="url(#robotGrad)" />
                  <rect x="278" y="183" width="5" height="17" rx="2" fill="url(#robotGrad)" />
                  <rect x="285" y="185" width="5" height="15" rx="2" fill="url(#robotGrad)" />
                  <rect x="290" y="190" width="5" height="15" rx="2" fill="url(#robotGrad)" />

                  {/* Finger joints */}
                  <circle cx="272" cy="192" r="1" fill="white" opacity="0.6"/>
                  <circle cx="280" cy="191" r="1" fill="white" opacity="0.6"/>
                  <circle cx="287" cy="192" r="1" fill="white" opacity="0.6"/>
                  <circle cx="292" cy="197" r="1" fill="white" opacity="0.6"/>
                </g>

                {/* Connection between hands - handshake */}
                <g opacity="0.8">
                  <circle cx="200" cy="200" r="4" fill="#a78bfa" />
                  <circle cx="205" cy="200" r="3" fill="#3b82f6" />
                  <circle cx="210" cy="200" r="2" fill="#4ade80" />
                </g>

                {/* Additional circuit elements for tech aesthetic */}
                <g opacity="0.5" stroke="#60a5fa" strokeWidth="1.5" fill="none">
                  <circle cx="50" cy="80" r="12"/>
                  <circle cx="350" cy="320" r="15"/>
                  <path d="M 30 250 L 60 250 L 60 280"/>
                  <path d="M 340 120 L 370 120 L 370 150"/>
                  <circle cx="30" cy="250" r="3" fill="#22d3ee"/>
                  <circle cx="340" cy="120" r="3" fill="#a78bfa"/>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({icon, title, description}) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Master Physical AI and Humanoid Robotics with ROS 2, NVIDIA Isaac, and VLA systems">
      <HomepageHeader />

      <main className={styles.mainContent}>
        {/* What You'll Master */}
        <section className={styles.featuresSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>What You'll Master</h2>
            <div className={styles.featuresGrid}>
              <FeatureCard
                icon="🤖"
                title="ROS 2 Fundamentals"
                description="Master nodes, topics, services, actions, and URDF modeling. Build the robotic nervous system."
              />
              <FeatureCard
                icon="🌐"
                title="Digital Twins"
                description="Create physics-accurate simulations in Gazebo and Unity. Test before deploying to hardware."
              />
              <FeatureCard
                icon="🧠"
                title="NVIDIA Isaac"
                description="GPU-accelerated perception with Isaac ROS. Real-time SLAM, object detection, and Nav2 planning."
              />
              <FeatureCard
                icon="🎯"
                title="Vision-Language-Action"
                description="Integrate Whisper and GPT-4. Build voice-commanded autonomous systems that understand language."
              />
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className={styles.techSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>The Complete Technology Stack</h2>
            <div className={styles.techStack}>
              <div className={styles.techLayer}>
                <div className={styles.techBadge}>Module 4</div>
                <h4>Vision-Language-Action (Whisper + LLM)</h4>
              </div>
              <div className={styles.techLayer}>
                <div className={styles.techBadge}>Module 3</div>
                <h4>Isaac ROS (Perception) + Nav2 (Planning)</h4>
              </div>
              <div className={styles.techLayer}>
                <div className={styles.techBadge}>Module 2</div>
                <h4>Digital Twins (Gazebo, Unity, Isaac Sim)</h4>
              </div>
              <div className={styles.techLayer}>
                <div className={styles.techBadge}>Module 1</div>
                <h4>ROS 2 Middleware (Topics, Services, Actions)</h4>
              </div>
              <div className={styles.techLayer}>
                <div className={styles.techBadge}>Foundations</div>
                <h4>Sensors, Actuators, Hardware</h4>
              </div>
            </div>
          </div>
        </section>

        {/* Bonus Features */}
        <section className={styles.bonusSection}>
          <div className="container">
            <div className={styles.bonusBox}>
              <h2>📚 Comprehensive Learning Resources</h2>
              <div className={styles.bonusGrid}>
                <div className={styles.bonusCard}>
                  <h4>26 Detailed Chapters</h4>
                  <p>Progressive learning from basics to advanced topics</p>
                </div>
                <div className={styles.bonusCard}>
                  <h4>Hands-On Code Examples</h4>
                  <p>Copy-paste ready Python, C++, and YAML code</p>
                </div>
                <div className={styles.bonusCard}>
                  <h4>Complete Capstone Project</h4>
                  <p>Build a voice-commanded fetch-and-deliver robot</p>
                </div>
                <div className={styles.bonusCard}>
                  <h4>Production-Ready Patterns</h4>
                  <p>Best practices for real-world deployment</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className="container">
            <h2 className={styles.ctaTitle}>Ready to Build the Future of Robotics?</h2>
            <p className={styles.ctaDescription}>
              Start your journey from foundational concepts to building autonomous humanoid systems
            </p>
            <Link
              className="button button--primary button--lg"
              to="/docs/intro/what-is-physical-ai">
              Begin Learning Now →
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
