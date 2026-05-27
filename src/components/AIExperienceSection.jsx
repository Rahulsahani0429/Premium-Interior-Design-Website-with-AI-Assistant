import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import './AIExperienceSection.css';

const featureCards = [
  {
    icon: 'LANG',
    title: 'Any Language',
    text: 'Understands Hindi, English, Hinglish, and regional languages.'
  },
  {
    icon: 'IDEA',
    title: 'Smart Ideas',
    text: 'Guides layouts, storage, materials, mood, and design style.'
  },
  {
    icon: 'SAFE',
    title: 'Trusted Guidance',
    text: 'Keeps answers useful, premium, and consultation-focused.'
  },
  {
    icon: 'TEAM',
    title: 'Expert Support',
    text: 'Connects your requirement with the interior design team.'
  }
];

const trustStats = [
  { value: 5000, suffix: '+', label: 'Happy Clients' },
  { value: 4.9, suffix: '', label: 'Rating' },
  { value: 24, suffix: '/7', label: 'AI Support' },
  { value: 100, suffix: '%', label: 'Consultation Assistance' }
];

function AnimatedCounter({ value, suffix, active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);

      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  const formatted = Number.isInteger(value) ? Math.round(display) : display.toFixed(1);
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function AIExperienceSection({ onOpenChat }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 24 });
  const cardY = useTransform(smoothY, [0, 100], [-10, 10]);
  const cardX = useTransform(smoothX, [0, 100], [10, -10]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nextX = ((event.clientX - rect.left) / rect.width) * 100;
    const nextY = ((event.clientY - rect.top) / rect.height) * 100;
    mouseX.set(nextX);
    mouseY.set(nextY);
    event.currentTarget.style.setProperty('--cursor-x', `${nextX}%`);
    event.currentTarget.style.setProperty('--cursor-y', `${nextY}%`);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="ai-assistant-section"
      ref={sectionRef}
      className="ai-experience"
      onMouseMove={handleMouseMove}
    >
      <div className="ai-bg-image" />
      <div className="ai-warm-light" />
      <div className="ai-blueprint" />
      <div className="ai-sparkles" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, index) => (
          <span key={index} style={{ '--i': index }} />
        ))}
      </div>

      <div className="ai-experience-inner">
        <motion.div
          className="ai-copy"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ai-kicker">AI Design Consultant</div>
          <h2>
            Meet Your <span>AI Interior Design Assistant</span>
          </h2>
          <p>
            Get instant interior guidance, space planning ideas, budget direction, style recommendations, and consultation
            support in your preferred language.
          </p>

          <div className="ai-feature-grid">
            {featureCards.map((feature, index) => (
              <motion.div
                className="ai-feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.12 + index * 0.08 }}
              >
                <div className="ai-feature-icon">{feature.icon}</div>
                <div>
                  <strong>{feature.title}</strong>
                  <p>{feature.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="ai-live-wrap"
          style={{ x: cardX, y: cardY }}
          initial={{ opacity: 0, scale: 0.94, y: 40 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ai-live-card">
            <div className="ai-card-glow" />
            <div className="ai-avatar-row">
              <div className="ai-avatar-shell">
                <div className="ai-avatar-ring" />
                <div className="ai-avatar">
                  <div className="ai-avatar-face">
                    <span />
                    <span />
                  </div>
                  <div className="ai-avatar-base" />
                </div>
              </div>
              <div>
                <h3>AI Interior Design Assistant</h3>
                <div className="ai-online">
                  <span />
                  Online Now
                </div>
              </div>
            </div>

            <div className="ai-chat-preview">
              <motion.div
                className="preview-bubble user"
                initial={{ opacity: 0, x: 24, scale: 0.95 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ delay: 0.65, duration: 0.45 }}
              >
                Mujhe 2BHK ka modern interior chahiye
              </motion.div>
              <motion.div
                className="preview-bubble assistant"
                initial={{ opacity: 0, x: -24, scale: 0.95 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ delay: 1.25, duration: 0.45 }}
              >
                Bilkul! Hum aapke home ko premium, stylish aur functional space me transform kar sakte hain.
              </motion.div>
              <motion.div
                className="preview-bubble assistant compact"
                initial={{ opacity: 0, x: -24, scale: 0.95 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ delay: 1.85, duration: 0.45 }}
              >
                Aapka city aur approx budget kya hai?
              </motion.div>
              <motion.div
                className="ai-thinking"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 2.35, duration: 0.45 }}
              >
                <div className="thinking-dots">
                  <span />
                  <span />
                  <span />
                </div>
                AI is thinking...
              </motion.div>
            </div>

            <div className="ai-trust-bar">
              {trustStats.map((item) => (
                <div className="ai-trust-item" key={item.label}>
                  <strong>
                    <AnimatedCounter value={item.value} suffix={item.suffix} active={inView} />
                  </strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="ai-action-row"
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.35 }}
      >
        <button className="ai-action ask" type="button" onClick={onOpenChat}>
          <span>Ask AI Assistant</span>
          <small>Get instant help</small>
          <b>→</b>
        </button>
        <button className="ai-action book" type="button" onClick={scrollToContact}>
          <span>Book Consultation</span>
          <small>Schedule your appointment</small>
          <b>→</b>
        </button>
        <a className="ai-action whats" href="https://wa.me/919546734413" target="_blank" rel="noopener noreferrer">
          <span>WhatsApp Us</span>
          <small>Chat with our team</small>
          <b>→</b>
        </a>
      </motion.div>
    </section>
  );
}
