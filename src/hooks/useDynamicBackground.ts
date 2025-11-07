import { useEffect } from 'react';

export const useDynamicBackground = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-src]');
    elements.forEach((el) => {
      const src = el.getAttribute('data-src');
      if (src && el instanceof HTMLElement) {
        el.style.backgroundImage = `url(${src})`;
      }
    });
  }, []);
};

