import { useEffect } from 'react';

export const useWOW = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('wow.js').then((WOW) => {
        new WOW.default().init();
      });
    }
  }, []);
};

