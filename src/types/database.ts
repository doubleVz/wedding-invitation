export type PlanType = 'free' | 'basic' | 'vip';
export type TemplateTier = 'free' | 'vip';
export type RsvpStatus = 'pending' | 'attending' | 'declined';

export type GateStyle = 'envelope' | 'double-door' | 'curtain' | 'fade';
export type GlobalEffectType = 'none' | 'petals' | 'hearts' | 'sparkles' | 'snow';
export type ScrollAnimationType = 'fade-up' | 'zoom-in' | 'none';
export type CustomBlockType = 'dresscode' | 'timeline' | 'thank_you' | 'custom';

export interface TextStyleConfig {
  font?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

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

export interface GateConfig {
  enabled: boolean;
  style: GateStyle;
  cover_image_url?: string;
  subtitle: string;
  couple_title?: string;
  button_text: string;
  button_color?: string;
  overlay_opacity?: number;
  title_font?: string;
  body_font?: string;
  subtitle_color?: string;
}

export interface LoveStoryItem {
  id?: string;
  date: string;
  title: string;
  description: string;
  image_url?: string;
  title_font?: string;
  body_font?: string;
}

export interface WeddingEventItem {
  id?: string;
  title: string;
  date: string;
  time: string;
  location: string;
  address: string;
  map_url?: string;
  show_rsvp?: boolean;
  title_font?: string;
  body_font?: string;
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
  thank_you_note?: string;
}

export interface CustomBlockExtraItem {
  time?: string;
  label: string;
  color?: string;
  description?: string;
}

export interface CustomBlock {
  id: string;
  type: CustomBlockType;
  menu_title: string;
  heading: string;
  content: string;
  image_url?: string;
  heading_font?: string;
  content_font?: string;
  heading_size?: 'sm' | 'md' | 'lg';
  content_size?: 'sm' | 'md' | 'lg';
  heading_color?: string;
  content_color?: string;
  extra_items?: CustomBlockExtraItem[];
}

export interface FixedBlocksVisibility {
  basic_info: boolean;
  love_story: boolean;
  events: boolean;
  gallery_video: boolean;
  gift_qr: boolean;
}

export interface WeddingSettings {
  primary_color?: string;
  heading_font?: string;
  body_font?: string;
  couple_name_font?: string;
  global_effect?: GlobalEffectType;
  scroll_animation?: ScrollAnimationType;
  show_gift_box: boolean;
  show_guestbook: boolean;
  petal_effect: boolean;
  background_music?: boolean;
  theme_color?: string;
  fixed_blocks_visibility?: FixedBlocksVisibility;
  text_styles?: Record<string, TextStyleConfig>;
}

export interface Wedding {
  id: string;
  user_id?: string;
  template_id?: string;
  template_code?: string;
  slug: string;
  groom_name: string;
  bride_name: string;
  gate_config?: GateConfig;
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
  custom_blocks?: CustomBlock[];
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
