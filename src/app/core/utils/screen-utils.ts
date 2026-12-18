export const ScreenUtils = {
  goToSpecificElementById(
    elementId: string,
    behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  ): void {
    document.querySelector(`#${elementId}`)?.scrollIntoView({ behavior });
  },
};
