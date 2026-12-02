import { useCallback, useState } from 'react';
import { services, servicesMeta } from '../data/services';
import SectionHeader from './SectionHeader';
import ServiceAccordionItem from './ServiceAccordionItem';

/**
 * Services & Pricing section with five expandable glassmorphism accordion cards.
 */
export default function ServicesSection() {
  const [openIds, setOpenIds] = useState(() => new Set(['full-stack-web']));

  const toggleService = useCallback((id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <section id="services" className="services-section section-shell">
      <div className="services-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow={servicesMeta.eyebrow}
        title={servicesMeta.title}
        accent="."
        subtitle={servicesMeta.subtitle}
      />

      <div className="services-accordion-list">
        {services.map((service, index) => (
          <ServiceAccordionItem
            key={service.id}
            service={service}
            index={index}
            isOpen={openIds.has(service.id)}
            onToggle={toggleService}
          />
        ))}
      </div>

      <p className="services-footnote">
        <span className="eyebrow-dot" aria-hidden="true" />
        {servicesMeta.footnote}
      </p>
    </section>
  );
}
