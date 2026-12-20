// Backend API URL. Empty string runs the local demo without accounts/payments.
window.CLICKSICK_API = '';
// Paste your Google OAuth 2.0 Web Client ID here after creating it in Google Cloud Console.
window.CLICKSICK_GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID';

// ---- Ads (Google AdSense) ----
// 1) Get approved at https://adsense.google.com  2) Create 4 display ad units  3) paste the IDs below.
// Until then the site shows "Your ad here" placeholders. Pro members never see ads.
window.CLICKSICK_ADSENSE_CLIENT = '';          // e.g. 'ca-pub-1234567890123456'
window.CLICKSICK_AD_SLOTS = {
  header: '',   // top banner, every page
  footer: '',   // bottom banner, every page
  side:   '',   // 300x250 beside the game (desktop)
  inline: '',   // banner under your records / leaderboard / weekly pages
};
