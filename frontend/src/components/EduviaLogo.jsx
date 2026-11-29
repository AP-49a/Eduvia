import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const EduviaLogo = ({ className = '' }) => {
  const { theme } = useTheme();
  const mark = theme === 'dark' ? '/eduvia-mark-dark.svg' : '/eduvia-mark.svg';

  return (
    <span className={`eduvia-brand ${className}`.trim()}>
      <img className="eduvia-brand-mark" src={mark} alt="" aria-hidden="true" />
      <span className="eduvia-brand-wordmark" aria-label="Eduvia">
        <span>Eduv</span>
        <span className="eduvia-wordmark-i" aria-hidden="true">
          <span className="eduvia-wordmark-dot" />
          {'\u0131'}
        </span>
        <span aria-hidden="true">a</span>
      </span>
    </span>
  );
};

export default EduviaLogo;
