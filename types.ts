export type OSType = 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux';

export interface DownloadLink {
  id: string;
  host: string;
  url: string;
  speed: string; // e.g., "High", "Medium"
  status: 'Active' | 'Down';
}

export interface SoftwareApp {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  iconUrl: string;
  version: string;
  size: string;
  os: OSType;
  releaseDate: string;
  category: string;
  downloadCount: number;
  rating: number;
  downloadLinks: DownloadLink[]; // Simulating the response from Mirrored.to
}

export interface Publisher {
  id: string;
  name: string;
  email: string;
  activeAds: number;
  totalEarnings: number;
  status: 'Active' | 'Pending' | 'Banned';
  joinDate: string;
}

export interface AdCampaign {
  id: string;
  title: string;
  advertiser: string;
  publisherId: string;
  type: 'Banner' | 'Popup' | 'Text';
  status: 'Active' | 'Pending' | 'Rejected';
  budget: number;
  impressions: number;
}

export interface DashboardStats {
  totalPublishers: number;
  totalAdvertisers: number;
  activeAds: number;
  pendingAds: number;
  totalEarnings: number;
  monthlyVisits: { name: string; visits: number; earnings: number }[];
}

export interface Language {
  code: string;
  name: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export interface TranslationDictionary {
  [key: string]: string;
}
