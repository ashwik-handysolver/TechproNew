/** Optional Google Analytics 4. Set VITE_GA_ID=G-XXXXXXX at build time to enable; does nothing otherwise. */
const ID = import.meta.env.VITE_GA_ID as string | undefined;
type GA = (...a: unknown[]) => void;
let ready = false;

export function initAnalytics() {
  if (!ID || ready || typeof window === 'undefined') return;
  ready = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: GA };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); } as GA;
  w.gtag('js', new Date());
  w.gtag('config', ID, { send_page_view: false, anonymize_ip: true });
  const load = () => { const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`; document.head.appendChild(s); };
  'requestIdleCallback' in window ? (window as unknown as { requestIdleCallback: (f: () => void) => void }).requestIdleCallback(load) : setTimeout(load, 2000);
}
export function trackPage(path: string, title: string) {
  if (!ID || !ready) return;
  (window as unknown as { gtag: GA }).gtag('event', 'page_view', { page_path: path, page_title: title });
}
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (!ID || !ready) return;
  (window as unknown as { gtag: GA }).gtag('event', name, params);
}
