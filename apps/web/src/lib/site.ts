export const site = {
  name: { ar: "الفريق المتحد للتفتيش والمطابقة", en: "United Team for Inspection and Certification" },
  short: "UTIC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // TODO: replace with real company details (phone is a placeholder from the current site).
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+966 11 000 0000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "info@utic-sa.com",
  address: { ar: "المملكة العربية السعودية", en: "Kingdom of Saudi Arabia" },
  socials: [
    { name: "X", href: "https://x.com/united_team_ksa" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/united-team-for-inspection-35161b290/" },
    { name: "Instagram", href: "https://www.instagram.com/united_team_ksa" },
    { name: "TikTok", href: "https://www.tiktok.com/@united_team_ksa" },
    { name: "Snapchat", href: "https://snapchat.com/t/V3E8I7Vn" },
  ],
};
