import { useEffect } from 'react';

export const useRating = () => {
  useEffect(() => {
    const ratingElements = document.querySelectorAll('.cs-rating');
    ratingElements.forEach((el) => {
      const rating = el.getAttribute('data-rating');
      if (rating) {
        const ratingVal = parseFloat(rating) * 20 + '%';
        const percentageEl = el.querySelector('.cs-rating_percentage') as HTMLElement;
        if (percentageEl) {
          percentageEl.style.width = ratingVal;
        }
      }
    });
  }, []);
};

