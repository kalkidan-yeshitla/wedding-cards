import Hero from '../components/Hero';
import Couple from '../components/Couple';
import Countdown from '../components/Countdown';
import EventDetails from '../components/EventDetails';
import Gallery from '../components/Gallery';
import Guestbook from '../components/Guestbook';
import Footer from '../components/Footer';
import type { InvitationConfig, ThemeConfig } from '../types/invitation';

interface TemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

export default function ClassicTemplate({ config, theme }: TemplateProps) {
  const { features } = config;

  return (
    <main className="bg-espresso text-cream transition-colors duration-500">
      {/* Fixed background image behind everything */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `url(${config.backgroundImage})`,
          backgroundPosition: config.backgroundPosition,
        }}
      />
      <div
        className={`fixed inset-0 -z-10 bg-espresso transition-opacity duration-500 ${
          theme.isLight ? 'opacity-[0.92]' : 'opacity-85'
        }`}
      />

      <div className="relative z-10">
        <Hero
          backgroundImage={config.backgroundImage}
          eyebrow={config.hero.eyebrow}
          heading={config.hero.heading}
          message={config.hero.message}
          signature={config.hero.signature}
          isLightTheme={theme.isLight}
        />

        {features.countdown && (
          <Countdown
            key={config.countdown.targetDate}
            targetDate={config.countdown.targetDate}
            heading={config.countdown.heading}
            subtitle={config.countdown.subtitle}
            eventReminder={config.countdown.eventReminder}
          />
        )}

        {features.couple && (
          <Couple
            heading={config.couple.heading}
            subtitle={config.couple.subtitle}
            groom={config.couple.groom}
            bride={config.couple.bride}
          />
        )}

        {features.events && (
          <EventDetails
            heading={config.eventsSection.heading}
            subtitle={config.eventsSection.subtitle}
            events={config.eventsSection.events}
            map={config.eventsSection.map}
            showMap={features.map}
            mapFilter={theme.mapFilter}
          />
        )}

        {features.gallery && (
          <Gallery
            heading={config.gallery.heading}
            subtitle={config.gallery.subtitle}
            items={config.gallery.items}
          />
        )}

        {features.guestbook && (
          <Guestbook
            heading={config.guestbook.heading}
            subtitle={config.guestbook.subtitle}
            deliveryLabel={config.guestbook.deliveryLabel}
            coupleLabel={config.coupleLabel}
            quickWishes={config.guestbook.quickWishes}
            apiEndpoint={config.guestbook.apiEndpoint}
            allowPhotos={config.guestbook.allowPhotos ?? features.guestbookPhotos ?? true}
          />
        )}
      </div>

      <div className="relative z-10">
        <Footer
          message={config.footer.message}
          tagline={config.footer.tagline}
          brandName={config.footer.brandName}
          brandUrl={config.footer.brandUrl}
        />
      </div>
    </main>
  );
}
