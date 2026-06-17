/**
 * Theme & Mode Controller
 * Handles Light/Dark mode state and custom primary color options.
 */

(function () {
  // Read saved configurations
  const currentTheme = localStorage.getItem('theme') || 'dark'; // Default to dark for premium tactile feel
  let themeStyle = localStorage.getItem('theme-style');
  if (!themeStyle || themeStyle === 'sand') {
    themeStyle = 'tactile';
    localStorage.setItem('theme-style', 'tactile');
    localStorage.setItem('theme', 'dark'); // Set default to dark mode for tactile theme
  }

  // Apply properties to Document root
  document.documentElement.setAttribute('data-theme', currentTheme);
  document.documentElement.setAttribute('data-theme-style', themeStyle);

  // Expose Theme Controller methods globally
  window.ThemeCtrl = {
    getMode: () => document.documentElement.getAttribute('data-theme'),
    getStyle: () => document.documentElement.getAttribute('data-theme-style'),

    setMode: (mode) => {
      if (mode === 'dark' || mode === 'light') {
        document.documentElement.setAttribute('data-theme', mode);
        localStorage.setItem('theme', mode);
        // Dispatch event so active components can update (e.g. charts)
        window.dispatchEvent(new CustomEvent('themechanged', { detail: { mode } }));
      }
    },

    setStyle: (style) => {
      document.documentElement.setAttribute('data-theme-style', style);
      localStorage.setItem('theme-style', style);
      window.dispatchEvent(new CustomEvent('themechanged', { detail: { style } }));
    },

    toggleMode: () => {
      const target = window.ThemeCtrl.getMode() === 'dark' ? 'light' : 'dark';
      window.ThemeCtrl.setMode(target);
      return target;
    }
  };
})();
