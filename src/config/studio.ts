// #region Shared Studio Branding Config (override via Vite env vars in hosting)
/**
 * Central Vowly Digital identity used across all 53 template footers, the
 * DemoSwitcher drawer, and showcase metadata. Override values via Vite env
 * variables in your hosting dashboard when needed.
 */
export const STUDIO_BRAND = {
  nameEn:
    (import.meta.env.VITE_STUDIO_NAME as string | undefined)?.trim() ||
    'Vowly Digital',
  nameAm:
    (import.meta.env.VITE_STUDIO_NAME_AM as string | undefined)?.trim() ||
    'ቫውሊ ዲጂታል',
  logo: '/vowly-logo.jpg',
  url: (import.meta.env.VITE_STUDIO_URL as string | undefined)?.trim() || undefined,
};
// #endregion
