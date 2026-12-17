type Choice = 'granted' | 'denied';
type Settings = {
  id: string;
  version: string;
  campaigns: { source: string; medium: string; campaign: string; code: string }[];
};

const preferences = document.querySelector<HTMLDialogElement>('[data-consent]');

if (preferences && typeof preferences.showModal === 'function') {
  const settings: Settings = JSON.parse(preferences.dataset.consent ?? '{}');
  const storageKey = 'thalita-measurement-' + settings.version;
  const positions = new Set(['cabecalho', 'hero', 'conteudo', 'fechamento', 'rodape', 'fixo']);
  let choice: Choice | null = null;
  let tagLoaded = false;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'granted' || stored === 'denied') choice = stored;
  } catch {
    // Keep the choice in memory when the browser blocks storage.
  }

  function loadContainer() {
    if (tagLoaded || !/^GTM-[A-Z0-9]+$/.test(settings.id)) return;
    const layer = getLayer();
    function consentCommand(..._args: unknown[]) { layer.push(arguments); }
    const restricted = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    consentCommand('consent', 'default', { ...restricted, analytics_storage: 'denied' });
    consentCommand('consent', 'update', { ...restricted, analytics_storage: 'granted' });
    layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(settings.id);
    document.head.append(script);
    tagLoaded = true;
  }

  function getLayer() {
    const page = window as Window & { dataLayer?: unknown[] };
    return (page.dataLayer ??= []);
  }

  function remember(nextChoice: Choice) {
    choice = nextChoice;
    let persisted = false;
    try {
      localStorage.setItem(storageKey, nextChoice);
      persisted = true;
    } catch {
      // No preference survives this page when storage is unavailable.
    }
    preferences!.close();
    if (nextChoice === 'granted') loadContainer();
    else if (tagLoaded) {
      const layer = getLayer();
      function consentCommand(..._args: unknown[]) { layer.push(arguments); }
      consentCommand('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      if (persisted) window.location.reload();
    }
  }

  document.querySelectorAll('[data-open-consent]').forEach(button => button.addEventListener('click', () => {
    if (!preferences.open) preferences.showModal();
  }));
  preferences.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach(button => button.addEventListener('click', () => {
    remember(button.dataset.consentChoice === 'granted' ? 'granted' : 'denied');
  }));

  // Dismissing the prompt leaves all optional measurement off.
  if (choice === 'granted') loadContainer();
  else if (!choice) preferences.showModal();

  const query = new URLSearchParams(location.search);
  const campaign = settings.campaigns.find(entry =>
    entry.source === query.get('utm_source') &&
    entry.medium === query.get('utm_medium') &&
    entry.campaign === query.get('utm_campaign') &&
    /^[a-z0-9_]{1,32}$/.test(entry.code)
  );

  document.addEventListener('click', event => {
    if (choice !== 'granted' || !tagLoaded || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[data-contact][data-position]');
    if (!link) return;
    const { contact, position } = link.dataset;
    if (!position || !positions.has(position) || (contact !== 'whatsapp' && contact !== 'instagram')) return;
    getLayer().push({
      event: contact === 'whatsapp' ? 'whatsapp_click' : 'contact_click',
      placement: position,
      ...(campaign ? { campaign_code: campaign.code } : {}),
    });
  });
}
