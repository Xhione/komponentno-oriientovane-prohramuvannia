import { useState } from 'react';
import Toggle from './Toggle.jsx';

// Секція зі світлою/темною темою. Стан теми живе тут — лише ця секція його потребує.
function ThemedSection({ title, children }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <section className={`themed-section ${isDark ? 'themed-section--dark' : 'themed-section--light'}`}>
      <div className="themed-section__header">
        <h2 className="widget__title">{title}</h2>
        <Toggle label={isDark ? '🌙 Темна' : '☀️ Світла'} checked={isDark} onChange={setIsDark} />
      </div>
      {children}
    </section>
  );
}

export default ThemedSection;
