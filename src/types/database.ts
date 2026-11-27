export type PlanType = 'free' | 'basic' | 'vip';
export type TemplateTier = 'free' | 'vip';
export type RsvpStatus = 'pending' | 'attending' | 'declined';

export interface Profile {
  id: string;
  email?: string;
  full_name?: string;
  avatar_url?: string;
  plan_type: PlanType;
  plan_expires_at?: string;
  created_at?: string;
}

export interface Template {
  id: string;
  code: string; // e.g. VIP-01, FREE-01
  name: string;
  category: 'Hồng lãng mạn' | 'Hiện đại tối giản' | 'Hoa lá nghệ thuật' | 'Truyền thống sang trọng';
  tier: TemplateTier;
  description: string;
  preview_image_url: string;
  theme_config?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontHeading?: string;
    fontBody?: string;
    hasSlideEffect?: boolean;
    hasPetalEffect?: boolean;
  };
  is_trending?: boolean;
  created_at?: string;
}

export interface LoveStoryItem {
  id?: string;
  date: string;
  title: string;
  description: string;
  image_url?: string;
}

export interface WeddingEventItem {
  id?: string;
  title: string;
  date: string;
  time: string;
  location: string;
  address: string;
  map_url?: string;
}

export interface PersonInfo {
  full_name: string;
  short_name?: string;
  father?: string;
  mother?: string;
  bio?: string;
  avatar_url?: string;
}

export interface SingleBankInfo {
  bank: string;
  account_no: string;
  account_name: string;
  qr_url?: string;
}

export interface BankInfo {
  groom: SingleBankInfo;
  bride: SingleBankInfo;
}

export interface WeddingSettings {
  show_gift_box: boolean;
  show_guestbook: boolean;
  petal_effect: boolean;
  background_music?: boolean;
  theme_color?: string;
}

export interface Wedding {
  id: string;
  user_id?: string;
  template_id?: string;
  template_code?: string;
  slug: string;
  groom_name: string;
  bride_name: string;
  groom_info: PersonInfo;
  bride_info: PersonInfo;
  wedding_date: string;
  cover_image_url: string;
  music_url?: string;
  opening_message?: string;
  love_stories: LoveStoryItem[];
  events: WeddingEventItem[];
  gallery_images: string[];
  youtube_url?: string;
  bank_info?: BankInfo;
  settings: WeddingSettings;
  is_published: boolean;
  is_public_showcase: boolean;
  view_count: number;
  created_at?: string;
  updated_at?: string;
}

export interface Guest {
  id: string;
  wedding_id: string;
  guest_name: string;
  group_name?: string;
  rsvp_status: RsvpStatus;
  attendee_count: number;
  note?: string;
  created_at?: string;
}

export interface Wish {
  id: string;
  wedding_id: string;
  sender_name: string;
  message: string;
  is_approved: boolean;
  created_at?: string;
}

export interface ContactMessage {
  id?: string;
  full_name: string;
  phone_or_email: string;
  message: string;
  created_at?: string;
}
