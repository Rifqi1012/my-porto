import { Analytics } from '@vercel/analytics/react';
import { useCallback, useState } from 'react';
import { ContactFooterSection } from './components/ContactFooterSection';
import { EditorialCursor } from './components/EditorialCursor';
import { GlassNav } from './components/GlassNav';
import { HeroSection } from './components/HeroSection';
import { PreloaderCurtain } from './components/PreloaderCurtain';
import { ProfileSection } from './components/ProfileSection';
import { QuoteBand } from './components/QuoteBand';
import { WorksSection } from './components/WorksSection';
import { UI_COPY } from './data/translations';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [heroEntered, setHeroEntered] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroEntered(true);
  }, []);

  return (
    <>
      <EditorialCursor />
      <PreloaderCurtain language={language} onRevealStart={handleRevealStart} />

      <a href="#main-content" className="skip-link">
        {UI_COPY[language].skipToMain}
      </a>

      <GlassNav
        theme={theme}
        onToggleTheme={toggleTheme}
        language={language}
        onToggleLanguage={toggleLanguage}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection entered={heroEntered} theme={theme} language={language} />
        <ProfileSection theme={theme} language={language} />
        <WorksSection language={language} />
        <QuoteBand language={language} />
      </main>

      <ContactFooterSection language={language} />
      {typeof window !== 'undefined' &&
      window.location.hostname !== '127.0.0.1' &&
      window.location.hostname !== 'localhost' ? (
        <Analytics />
      ) : null}
    </>
  );
}

export default App;
