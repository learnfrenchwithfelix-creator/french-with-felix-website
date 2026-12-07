// Official URLs of Liminal French, in one place. Never hard-code these elsewhere:
// import them from here (see CLAUDE.md → "Official URLs").

/** The site itself, no trailing slash. astro.config.mjs reads it for `site` (sitemap, Astro.site). */
export const siteUrl = 'https://liminalfrench.com';

/** Kajabi course platform: "Explore courses" buttons and course banners. */
export const platformUrl = 'https://learn.liminalfrench.com';

/** Host shown in copy ("…all at learn.liminalfrench.com"), derived from platformUrl. */
export const platformHost = new URL(platformUrl).host;

/**
 * Kajabi newsletter form (form 2149740620): the homepage form posts `form_submission[name]` and
 * `form_submission[email]` here, and Kajabi shows its thank-you page.
 */
export const newsletterFormAction = `${platformUrl}/forms/2149740620/form_submissions`;

/**
 * Kajabi form for the free sample pack on /look-inside/ (form 2149766789): same fields as the newsletter
 * form; its Kajabi automation emails the pack (PDFs + Anki decks).
 */
export const samplePackFormAction = `${platformUrl}/forms/2149766789/form_submissions`;

/**
 * Kajabi form for the Christmas giveaway on /christmas-giveaway/ (form 2149806087): first name, email and
 * `form_submission[custom_1]` ("Why are you learning French?").
 */
export const giveawayFormAction = `${platformUrl}/forms/2149806087/form_submissions`;

/**
 * Cloudflare Web Analytics site token (public: it ends up in every page). Cookieless, so no
 * consent banner is needed. BaseLayout loads the beacon in production builds only; an empty
 * string removes it.
 */
export const cloudflareAnalyticsToken = '8d82fe89686e46bf82e83be4905c7dca';

/**
 * Meta (Facebook/Instagram) Pixel ID, for the Meta ad campaigns (public: it ends up in every page).
 * MetaPixel.astro loads it in production builds only; an empty string removes it.
 * Unlike Cloudflare Web Analytics, it sets cookies (_fbp).
 */
export const metaPixelId = '1889583595798070';

/**
 * Where /start redirects: every "Start learning" / "Join the community" button on the site links to /start.
 * TODO: replace with the Kajabi page that combines sign-in and sign-up (checkout, no free trial)
 * once it exists. Change it here only.
 */
export const startUrl = 'https://learn.liminalfrench.com';

/**
 * Social profiles and podcast platforms (French with Félix). Used by the footer, the podcast
 * "listen" links and the author's JSON-LD sameAs. An empty string hides the link everywhere.
 */
export const social = {
  youtube:       'https://www.youtube.com/@frenchwithfelix',
  instagram:     'https://www.instagram.com/frenchwithfelix/',
  tiktok:        'https://www.tiktok.com/@frenchwithfelix',
  spotify:       'https://open.spotify.com/show/0XOsew8SJzIGaN4AbC9i2n', // the podcast show
  applePodcasts: 'https://podcasts.apple.com/podcast/id1832184743',       // the podcast show
};

/** Official podcast name, as on Spotify and Apple Podcasts (schema.org PodcastSeries). */
export const podcastName = 'French with Félix';

/**
 * Organization logo for schema.org (square PNG/JPG, at least 112×112 px, e.g. '/images/logo.png').
 * TODO: add the file to public/ and set its path here. Empty = no logo in the JSON-LD.
 */
export const logoPath = '';

/** Podcast RSS feed (Acast): "RSS" links and <link rel="alternate"> in every page's <head>. */
export const podcastRssUrl = 'https://feeds.acast.com/public/shows/6596d8903a2c300016c9c8f5';
