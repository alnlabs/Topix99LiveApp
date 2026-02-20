/**
 * Topix99Live App Configuration & Feature Flags
 * Use these flags to control phased rollout to the Play Store.
 */

export const APP_CONFIG = {
  VERSION: '1.0.0',

  // Feature Flags
  FEATURES: {
    ENABLE_COMMUNITY: false,       // V1.1: Posting, Likes, Comments
    ENABLE_NOTIFICATIONS: false,    // V1.2: Real-time alerts
    ENABLE_AI_SUMMARIES: false,     // V1.2: AI Content tools
    ENABLE_BOOKMARKS: false,        // V1.1: Save posts
    ENABLE_FOLLOW_AREA: false,      // V1.2: Geofence subscriptions
    ENABLE_RICH_TEXT: false,        // V1.1: Markdown rendering
    ENABLE_NEWS: true,              // V1.0: News feed from GNews API
  },

  // Environment
  IS_BETA: true,
  API_BASE_URL: 'https://api.topix99.live/v1',

  // News API Configuration (NewsData.io)
  NEWS_API: {
    BASE_URL: 'https://newsdata.io/api/1',
    API_KEY: 'pub_39c19c570d9e453b861e99e23f5ab045',
    DEFAULT_LANGUAGE: 'en',
    DEFAULT_COUNTRY: 'in',
    INDIAN_STATES: [
      'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
      'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
      'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
      'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
      'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
      'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir'
    ],
  },

  // Social & More Apps
  SOCIAL_LINKS: {
    X: 'https://x.com/topix99',
    INSTAGRAM: 'https://instagram.com/topix99',
    FACEBOOK: 'https://facebook.com/topix99',
    WEBSITE: 'https://topix99.live',
  },
  OTHER_APPS: [
    { name: 'Topix99 News', id: 'com.topix99.news', url: 'https://play.google.com/store/apps/details?id=com.topix99.news' },
    // Add more apps here
  ],
};

/**
 * Helper to check if a feature is enabled
 */
export const isFeatureEnabled = (feature: keyof typeof APP_CONFIG.FEATURES) => {
  return APP_CONFIG.FEATURES[feature];
};
