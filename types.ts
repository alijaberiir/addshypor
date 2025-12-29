export interface Product {
  id: string;
  title: string;
  price: number; // 0 for "Agreement"
  location: string;
  timeAgo: string;
  imageUrl: string;
  category: string;
  description?: string;
  isUrgent?: boolean;
  isVerified?: boolean; // New field for Verified Badge
}

export interface Shop {
  id: string;
  name: string;
  logo: string;
  rating: number;
  category: string;
  followers: number;
  isVerified: boolean;
}

export enum Category {
  ALL = 'همه',
  VEHICLES = 'وسایل نقلیه',
  REAL_ESTATE = 'املاک',
  ELECTRONICS = 'الکترونیک',
  HOME = 'خانه و آشپزخانه',
  PERSONAL = 'وسایل شخصی',
  JOBS = 'استخدام',
}

export interface NavItem {
  id: string;
  label: string;
  icon: any;
  path: string;
}