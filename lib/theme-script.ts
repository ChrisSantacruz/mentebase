/**
 * Blocking theme script — aligned with next-themes class strategy.
 * Only toggles `.dark`; light mode = absence of class (matches next-themes hydration).
 */
export const themeInitScript = `(function(){try{var e=document.documentElement,t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches)){e.classList.add('dark')}else{e.classList.remove('dark')}}catch(n){}})();`;
