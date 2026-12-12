import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { faqs, faqSection } from '../data/faqs'
import { site } from '../data/site'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>(null)

  const toggleFAQ = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" aria-label="Frequently asked questions" className="section section--white">
      <div className="container">
        <div className="faq-grid">
          {/* Heading (left column on desktop) */}
          <FadeUp className="faq-grid__head">
            <SectionEyebrow>{faqSection.eyebrow}</SectionEyebrow>
            <h2 className="section-heading">{faqSection.heading}</h2>
            <p className="section-sub faq-grid__sub">{faqSection.sub}</p>
          </FadeUp>

          {/* Right Column: Accordion List */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeId === faq.id
              return (
                <FadeUp key={faq.id} delay={index * 0.08}>
                  <div className="faq-item">
                    <button 
                      id={`faq-trigger-${faq.id}`}
                      className="faq-item__header" 
                      onClick={() => toggleFAQ(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                    >
                      <span>{faq.q}</span>
                      <span className={`faq-item__icon ${isOpen ? 'faq-item__icon--open' : ''}`} aria-hidden="true">
                        <Plus size={18} />
                      </span>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${faq.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="faq-item__panel-motion"
                        >
                          <div className="faq-item__content">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeUp>
              )
            })}
          </div>

          {/* CTA: under the heading on desktop, after the questions when stacked */}
          <FadeUp className="faq-grid__cta">
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={site.email.href}
              className="pain__checklist-btn faq-grid__cta-btn"
            >
              {faqSection.cta}
            </motion.a>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
