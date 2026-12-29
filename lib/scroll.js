// One shared smooth-scroll instance, so the hero and the menu control the same page
export const scroller = { current: null };

export const scrollToSection = (hash) => scroller.current?.scrollTo(hash === "#" ? 0 : hash, { duration: 1.6 });
