export const services = [
  {
    slug: 'tiktok-agency',
    icon: 'Video',
    title: 'TikTok Agency',
    short: 'Creator onboarding, LIVE support, growth direction, and agency management built for TikTok creators.',
    description: 'We help creators join a structured TikTok agency environment with guidance, support, targets, rewards, and smart growth planning.',
    features: ['Creator onboarding', 'LIVE growth strategy', 'Target rewards', 'Agency support'],
    image: '/brand-images/image-1.jpeg',
    steps: ['We review the creator profile and goals.', 'We prepare a growth and LIVE plan.', 'We guide the creator through targets, content direction, and support.', 'We track progress and adjust the strategy every week.'],
    outcome: 'Creators get a clear path to grow, stay consistent, and earn better from TikTok LIVE.'
  },
  {
    slug: 'creator-monetization',
    icon: 'DollarSign',
    title: 'Creator Monetization',
    short: 'Smart ways to help creators turn audience, LIVE activity, and content into stronger revenue.',
    description: 'We build monetization plans around creator strengths, LIVE activity, audience loyalty, brand positioning, and reward systems.',
    features: ['Revenue planning', 'LIVE optimization', 'Target tracking', 'Brand positioning'],
    image: '/brand-images/image-2.jpeg',
    steps: ['We study current earnings and audience behavior.', 'We identify the best earning opportunities.', 'We set weekly goals and content actions.', 'We review results and improve the plan.'],
    outcome: 'A stronger earning system with clearer goals, better consistency, and more professional creator positioning.'
  },
  {
    slug: 'money-withdrawal',
    icon: 'CreditCard',
    title: 'TikTok Money Withdrawal',
    short: 'Support for creators who need reliable withdrawal help and competitive rates in Lebanon.',
    description: 'We guide creators through withdrawal steps, payment coordination, and clean communication so the process is easier and safer.',
    features: ['Lebanon support', 'Best available rates', 'Clear process', 'Fast coordination'],
    image: '/brand-images/image-3.jpeg',
    steps: ['We confirm the withdrawal amount and platform details.', 'We explain the rate and process clearly.', 'We coordinate the transfer safely.', 'We confirm completion with the creator.'],
    outcome: 'Creators withdraw their TikTok earnings with better clarity, smoother coordination, and stronger trust.'
  },
  {
    slug: 'account-protection',
    icon: 'ShieldCheck',
    title: 'Account Protection',
    short: 'Security guidance to reduce account bans, restrictions, access problems, and risky mistakes.',
    description: 'We help creators and brands protect their accounts through policy awareness, safer settings, content review, and appeal support.',
    features: ['Ban prevention', 'Restriction support', 'Security checks', 'Appeal guidance'],
    image: '/brand-images/image-4.jpeg',
    steps: ['We review account status and risks.', 'We check settings, content behavior, and common violation triggers.', 'We recommend safer posting and LIVE practices.', 'We help prepare clear appeals when needed.'],
    outcome: 'A safer account setup with fewer avoidable restrictions and a better response plan when issues happen.'
  },
  {
    slug: 'marketing-services',
    icon: 'Megaphone',
    title: 'Marketing Services',
    short: 'Campaign ideas, ads direction, content planning, and social strategy for brands and creators.',
    description: 'We create marketing plans that make your brand clearer, stronger, and more visible across social platforms.',
    features: ['Campaign strategy', 'Content calendars', 'Ad direction', 'Brand growth'],
    image: '/brand-images/image-5.jpeg',
    steps: ['We understand your offer, audience, and goals.', 'We create campaign ideas and content angles.', 'We prepare posting and ad direction.', 'We measure performance and improve the campaign.'],
    outcome: 'A more professional brand presence with content and campaigns designed to bring attention and results.'
  },
  {
    slug: 'shooting-production',
    icon: 'Camera',
    title: 'Shooting & Ads Production',
    short: 'Professional shooting sessions, reels, product videos, and ads made for social media performance.',
    description: 'We plan and produce social-first visuals that look clean, human, and ready for ads, reels, and TikTok content.',
    features: ['Video shooting', 'Ad creatives', 'Reels production', 'Editing'],
    image: '/brand-images/image-6.jpeg',
    steps: ['We prepare the concept and shot list.', 'We organize the shooting session.', 'We edit the content for social platforms.', 'We deliver ready-to-post videos and ad creatives.'],
    outcome: 'High-quality visuals that match your brand style and help your content look more professional online.'
  },
]

export type Service = typeof services[number]
