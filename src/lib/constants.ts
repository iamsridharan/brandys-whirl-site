export const LINKS = {
  onlyfans: 'https://onlyfans.com/rareart',
  instagram: 'https://www.instagram.com/brandyswhirl2?igsh=NTc4MTIwNjQ2YQ==',
  x: 'https://x.com/brandyswhirl',
  tiktok: 'https://www.tiktok.com/@brandyswhirl',
  snapchat: 'https://snapchat.com/t/emCEvwCm',
  twitch: 'https://www.twitch.tv/brandyswhirl',
  youtube: 'https://youtube.com/@brandyswhirl',
  facebook: 'https://www.facebook.com/share/199J7bwjh2/?mibextid=wwXIfr',
  email: 'mailto:BrandysWhirl@gmail.com',
  cashapp: 'https://cash.app/$BrandysWhirl',
  designer: 'https://www.instagram.com/sridharan_',
} as const

// Visible copy says "Fanpage", never "OnlyFans" (matches the live site; keeps link-in-bio safe on social apps).
// The link itself still goes to OnlyFans.
export const OF_LABEL = 'Join My Fanpage'

export const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const
