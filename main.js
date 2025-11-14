import { animate } from 'https://esm.run/framer-motion';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                animate(
                    element,
                    { 
                        opacity: [0, 1], 
                        y: [20, 0] 
                    },
                    { 
                        duration: 0.8, 
                        ease: 'easeOut' 
                    }
                );
                


                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
