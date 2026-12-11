/**
 * Centralized editable configuration for TAHIRA.exe.
 * Update photo paths, captions, awards, or wishes here without touching scene logic.
 */
export const CONFIG = {
  recipient: 'Tahira',
  creator: 'Farhad',
  tagline: 'A little apology. A lot of chaos. A genuine friendship.',

  // Relative paths for local and GitHub Pages compatibility (exactly 3 photographs).
  PORTRAIT_PHOTO: {
    id: 'tahira-portrait',
    label: 'Tahira Portrait',
    src: './assets/images/tahira-portrait.jpg',
    alt: 'Portrait photograph of Tahira smiling while holding a small orange kitten',
    caption: 'Tahira & the tiny orange guest',
  },

  FRIENDSHIP_PHOTOS: [
    {
      id: 'friendship-selfie-01',
      label: 'Friendship Selfie 01',
      src: './assets/images/friendship-selfie-01.jpg',
      alt: 'Selfie of Farhad and Tahira together with street food and playful Spider-Man masks',
      caption: 'Street food + zero seriousness = peak friendship.',
      tilt: '-2.5deg',
      sticker: '🕸️ Chaotic Duo',
      variant: 'polaroid-mint',
    },
    {
      id: 'friendship-selfie-02',
      label: 'Friendship Selfie 02',
      src: './assets/images/friendship-selfie-02.jpg',
      alt: 'Selfie of Farhad and Tahira together wearing retro white sunglasses with peace signs',
      caption: 'Among all the random moments, some friendships are simply worth keeping.',
      tilt: '2.2deg',
      sticker: '🕶️ Certified Iconic',
      variant: 'polaroid-lavender',
    },
  ],

  TERMINAL_LINES: [
    '> Initializing birthday protocol...',
    '> Detecting birthday subject...',
    '> Subject: Tahira',
    '> Checking friendship status...',
    '> Status: Still surviving!',
    '> Loading happiness...',
    '> Preparing surprises...',
    '> ACCESS GRANTED!',
  ],

  FRIENDSHIP_AWARDS: [
    {
      id: 'taunt-specialist',
      icon: '🎯',
      title: 'Professional Taunt Specialist',
      description: 'Unmatched performance in delivering perfectly timed taunts.',
    },
    {
      id: 'mood-changer',
      icon: '🌈',
      title: 'Certified Mood Changer',
      description: 'Turns ordinary, boring days into chaotic, funny conversations.',
    },
    {
      id: 'support-system',
      icon: '🫶',
      title: 'Unexpected Support System',
      description: 'Always manages to be supportive when it actually matters.',
    },
    {
      id: 'nonsense-head',
      icon: '👑',
      title: 'Nonsense Department Head',
      description: 'Leads 90% of pointless debates with 100% confidence.',
    },
    {
      id: 'survivor-award',
      icon: '🏆',
      title: 'Friendship Survivor Award',
      description: 'Still tolerating Farhad. An achievement worth celebrating.',
    },
  ],

  TINY_WISHES: [
    'May your ordinary days become unexpectedly wonderful.',
    'May your dreams grow bigger than your fears.',
    'May you always find reasons to smile.',
    'May your coffee be strong and your patience with Farhad even stronger.',
    'May this year bring calm mornings, loud laughs, and good news.',
  ],

  // MANDATORY ORIGINAL LETTER — DO NOT EDIT SPELLING, PUNCTUATION, WORDING, OR LINE BREAKS
  FINAL_LETTER: `সুপ্রিয়(ফালতু) তাহিরা,

জন্মদিবসের এত্তগুলো শুভেচ্ছা ও দোয়া নাও....ফু.য়ু.য়ু.উউউউ.। বেশি কিছু বললাম না।

হাহ্।

—প্রীতিমুগ্ধ,
ফরহাদ`,
};
