import { siteContent } from '../data/siteContent';

export function MapSection() {
  return (
    <section id="section-map" className="map-container no-top no-bottom" aria-label="map-container">
      <iframe
        src={siteContent.mapEmbedUrl}
        title="Location map"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
