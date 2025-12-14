import { SoftwareApp, Publisher, AdCampaign, DashboardStats } from '../types';

export const APPS: SoftwareApp[] = [
  {
    id: '1',
    name: 'ProVideo Editor X',
    shortDescription: 'Professional video editing software for creators.',
    description: 'ProVideo Editor X offers advanced color grading, multi-cam editing, and AI-powered effects. Perfect for YouTubers and filmmakers.',
    iconUrl: 'https://picsum.photos/200/200?random=1',
    version: '12.4.0',
    size: '1.2 GB',
    os: 'Windows',
    releaseDate: '2023-10-15',
    category: 'Multimedia',
    downloadCount: 15420,
    rating: 4.8,
    downloadLinks: [
      { id: 'l1', host: 'Mirrored.to (Direct)', url: '#', speed: 'Fast', status: 'Active' },
      { id: 'l2', host: 'Google Drive', url: '#', speed: 'Very Fast', status: 'Active' },
      { id: 'l3', host: 'MediaFire', url: '#', speed: 'Fast', status: 'Active' },
    ]
  },
  {
    id: '2',
    name: 'SecureShield VPN',
    shortDescription: 'Fast and secure internet access.',
    description: 'Protect your privacy with military-grade encryption. Access geo-blocked content with ease.',
    iconUrl: 'https://picsum.photos/200/200?random=2',
    version: '2.1.5',
    size: '45 MB',
    os: 'Android',
    releaseDate: '2023-11-02',
    category: 'Security',
    downloadCount: 89000,
    rating: 4.5,
    downloadLinks: [
        { id: 'l4', host: 'Mirrored.to (Direct)', url: '#', speed: 'Fast', status: 'Active' },
        { id: 'l5', host: 'Zippyshare', url: '#', speed: 'Medium', status: 'Active' },
    ]
  },
  {
    id: '3',
    name: 'Pixel Painter',
    shortDescription: 'Digital painting for artists.',
    description: 'A lightweight yet powerful raster graphics editor.',
    iconUrl: 'https://picsum.photos/200/200?random=3',
    version: '4.0.1',
    size: '120 MB',
    os: 'macOS',
    releaseDate: '2023-09-20',
    category: 'Design',
    downloadCount: 5200,
    rating: 4.2,
    downloadLinks: [
        { id: 'l6', host: 'Mirrored.to (Direct)', url: '#', speed: 'Fast', status: 'Active' },
    ]
  },
  {
    id: '4',
    name: 'GameBooster Pro',
    shortDescription: 'Optimize PC performance for gaming.',
    description: 'Clears RAM and optimizes CPU usage for lag-free gaming.',
    iconUrl: 'https://picsum.photos/200/200?random=4',
    version: '1.0.0',
    size: '15 MB',
    os: 'Windows',
    releaseDate: '2023-11-10',
    category: 'Utilities',
    downloadCount: 23000,
    rating: 3.9,
    downloadLinks: [
        { id: 'l7', host: 'Mirrored.to (Direct)', url: '#', speed: 'Fast', status: 'Active' },
        { id: 'l8', host: 'Mega.nz', url: '#', speed: 'Fast', status: 'Active' },
    ]
  }
];

export const PUBLISHERS: Publisher[] = [
  { id: 'p1', name: 'TechGiant Ltd', email: 'contact@techgiant.com', activeAds: 12, totalEarnings: 4500.50, status: 'Active', joinDate: '2023-01-15' },
  { id: 'p2', name: 'Indie Devs', email: 'hello@indiedevs.io', activeAds: 3, totalEarnings: 850.20, status: 'Active', joinDate: '2023-03-10' },
  { id: 'p3', name: 'Spammy Co', email: 'money@spam.net', activeAds: 0, totalEarnings: 0, status: 'Banned', joinDate: '2023-11-01' },
  { id: 'p4', name: 'Newbie Soft', email: 'admin@newbie.com', activeAds: 0, totalEarnings: 0, status: 'Pending', joinDate: '2023-11-18' },
];

export const ADS: AdCampaign[] = [
  { id: 'a1', title: 'Summer Sale Banner', advertiser: 'E-Shop Global', publisherId: 'p1', type: 'Banner', status: 'Active', budget: 5000, impressions: 120000 },
  { id: 'a2', title: 'Crypto Wallet Promo', advertiser: 'CoinBaseMock', publisherId: 'p2', type: 'Popup', status: 'Pending', budget: 1000, impressions: 0 },
  { id: 'a3', title: 'Gaming Chair Deal', advertiser: 'SeatMaster', publisherId: 'p1', type: 'Text', status: 'Active', budget: 750, impressions: 45000 },
  { id: 'a4', title: 'Illegal Software', advertiser: 'DarkWebUser', publisherId: 'p3', type: 'Banner', status: 'Rejected', budget: 0, impressions: 0 },
];

export const DASHBOARD_STATS: DashboardStats = {
  totalPublishers: 128,
  totalAdvertisers: 45,
  activeAds: 342,
  pendingAds: 15,
  totalEarnings: 12450.75,
  monthlyVisits: [
    { name: 'Jan', visits: 4000, earnings: 2400 },
    { name: 'Feb', visits: 3000, earnings: 1398 },
    { name: 'Mar', visits: 2000, earnings: 9800 },
    { name: 'Apr', visits: 2780, earnings: 3908 },
    { name: 'May', visits: 1890, earnings: 4800 },
    { name: 'Jun', visits: 2390, earnings: 3800 },
    { name: 'Jul', visits: 3490, earnings: 4300 },
  ],
};
