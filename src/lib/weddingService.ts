import { supabase, isSupabaseConfigured } from './supabase';
import { SEED_COUPLES } from './seedData';
import { Guest, Wedding, Wish } from '../types/database';

export const WEDDING_MEDIA_BUCKET = 'wedding-media';

const weddingsStorageKey = (userId?: string) =>
  `rose_user_weddings_${userId || 'demo-user-01'}`;

const guestsStorageKey = (weddingId: string) => `rose_rsvp_${weddingId}`;
const wishesStorageKey = (weddingId: string) => `rose_wishes_${weddingId}`;

/**
 * Convert Vietnamese string to URL-friendly slug
 */
export function generateSlug(groomName: string, brideName: string): string {
  const combined = `${groomName} ${brideName}`.trim();
  return combined
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Create a pre-filled wedding draft for new invitations
 */
export function createEmptyWeddingDraft(
  templateCode = 'VIP-01',
  userId?: string
): Wedding {
  const suffix = Math.floor(100 + Math.random() * 900);
  return {
    id: `wed-${Date.now()}`,
    user_id: userId,
    template_code: templateCode,
    slug: `thiep-cuoi-moi-${suffix}`,
    groom_name: 'Minh Anh',
    bride_name: 'Thanh Thảo',
    wedding_date: '2026-12-20',
    cover_image_url:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    music_url:
      'https://assets.mixkit.co/music/preview/mixkit-romantic-wedding-kiss-640.mp3',
    opening_message:
      'Cảm ơn gia đình và bạn bè đã luôn đồng hành cùng chúng mình. Rất hân hạnh được đón tiếp Quý Khách đến chung vui trong ngày trọng đại!',
    gate_config: {
      enabled: true,
      style: 'envelope',
      cover_image_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      subtitle: 'Trân trọng kính mời',
      couple_title: 'Minh Anh & Thanh Thảo',
      button_text: 'Mở thiệp cưới',
      button_color: '#E11D48',
      overlay_opacity: 0.55,
      title_font: 'Great Vibes',
      body_font: 'Be Vietnam Pro',
      subtitle_color: '#7A5C68',
    },
    groom_info: {
      full_name: 'Nguyễn Minh Anh',
      short_name: 'Minh Anh',
      father: 'Nguyễn Văn An',
      mother: 'Trần Thị Bình',
      bio: 'Chàng trai luôn tin vào chữ duyên và mong muốn xây dựng một mái ấm bình yên.',
      avatar_url:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    bride_info: {
      full_name: 'Lê Thanh Thảo',
      short_name: 'Thanh Thảo',
      father: 'Lê Văn Cường',
      mother: 'Phạm Thị Dung',
      bio: 'Cô gái yêu thích sự dịu dàng, ngọt ngào và những khoảnh khắc bên người thân yêu.',
      avatar_url:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    love_stories: [
      {
        date: '14/02/2023',
        title: 'Lần đầu gặp gỡ',
        description:
          'Cuộc gặp gỡ tình cờ như định mệnh sắp đặt đã viết nên chương đầu tiên cho câu chuyện tình yêu của chúng mình.',
        image_url:
          'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80',
      },
      {
        date: '20/12/2026',
        title: 'Ngày chung đôi',
        description:
          'Ngày chúng mình chính thức nắm tay nhau bước vào lễ đường trước sự chứng kiến của gia đình và bạn bè.',
        image_url:
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
      },
    ],
    events: [
      {
        title: 'Lễ Vu Quy (Nhà Gái)',
        date: '2026-12-20',
        time: '08:30',
        location: 'Tư gia Nhà Gái',
        address: 'Số 123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
        map_url: 'https://maps.google.com',
      },
      {
        title: 'Tiệc Cưới Trọng Thể',
        date: '2026-12-20',
        time: '18:00',
        location: 'Trung Tâm Tiệc Cưới White Palace',
        address: '194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh',
        map_url: 'https://maps.google.com',
      },
    ],
    gallery_images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    ],
    bank_info: {
      groom: {
        bank: 'Vietcombank',
        account_no: '0071001234567',
        account_name: 'NGUYEN MINH ANH',
        qr_url:
          'https://api.vietqr.io/image/970436-0071001234567-compact.png?accountName=NGUYEN%20MINH%20ANH',
      },
      bride: {
        bank: 'Techcombank',
        account_no: '19036789012019',
        account_name: 'LE THANH THAO',
        qr_url:
          'https://api.vietqr.io/image/970407-19036789012019-compact.png?accountName=LE%20THANH%20THAO',
      },
    },
    custom_blocks: [],
    settings: {
      primary_color: '#E11D48',
      heading_font: 'Playfair Display',
      body_font: 'Be Vietnam Pro',
      couple_name_font: 'Dancing Script',
      global_effect: 'petals',
      scroll_animation: 'fade-up',
      show_gift_box: true,
      show_guestbook: true,
      petal_effect: true,
      background_music: true,
      theme_color: '#E11D48',
      fixed_blocks_visibility: {
        basic_info: true,
        love_story: true,
        events: true,
        gallery_video: true,
        gift_qr: true,
      },
      text_styles: {},
    },
    is_published: true,
    is_public_showcase: true,
    view_count: 0,
  };
}

/**
 * Upload an image file to Supabase Storage bucket `wedding-media` (with DataURL fallback in Demo mode)
 */
export async function uploadWeddingMedia(
  file: File,
  folder = 'uploads'
): Promise<string> {
  if (isSupabaseConfigured()) {
    const ext = file.name.split('.').pop() || 'jpg';
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage
      .from(WEDDING_MEDIA_BUCKET)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from(WEDDING_MEDIA_BUCKET)
      .getPublicUrl(fileName);
    return data.publicUrl;
  }

  // Fallback for local demo preview
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh'));
    reader.readAsDataURL(file);
  });
}

function readLocalWeddings(userId?: string): Wedding[] {
  const key = weddingsStorageKey(userId);
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }
  // Initialize demo account with Quốc Việt & Như Ý sample wedding
  const initial = [{ ...SEED_COUPLES[0], user_id: userId || 'demo-user-01' }];
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

function writeLocalWeddings(weddings: Wedding[], userId?: string) {
  localStorage.setItem(weddingsStorageKey(userId), JSON.stringify(weddings));
}

/**
 * Fetch weddings belonging to logged-in user
 */
export async function getUserWeddings(userId?: string): Promise<Wedding[]> {
  if (isSupabaseConfigured() && userId) {
    const { data, error } = await supabase
      .from('weddings')
      .select('*, templates(code)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (!error && data) {
      return data.map((row: any) => ({
        ...row,
        template_code: row.templates?.code || row.settings?.template_code || 'VIP-01',
      }));
    }
  }

  return readLocalWeddings(userId);
}

/**
 * Fetch a single wedding by ID for WeddingEditorPage
 */
export async function getWeddingById(
  id: string,
  userId?: string,
  templateCode?: string
): Promise<Wedding> {
  if (id === 'new') {
    return createEmptyWeddingDraft(templateCode || 'VIP-01', userId);
  }

  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('weddings')
      .select('*, templates(code)')
      .eq('id', id)
      .maybeSingle();

    if (!error && data) {
      return {
        ...data,
        template_code: data.templates?.code || data.settings?.template_code || 'VIP-01',
      };
    }
  }

  const localList = readLocalWeddings(userId);
  const found =
    localList.find((w) => w.id === id) ||
    SEED_COUPLES.find((w) => w.id === id);

  return found || createEmptyWeddingDraft(templateCode || 'VIP-01', userId);
}

/**
 * Find wedding by slug (for PublicWeddingPage)
 */
export async function getWeddingBySlug(slug: string): Promise<Wedding | null> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('weddings')
      .select('*, templates(code)')
      .eq('slug', slug)
      .maybeSingle();

    if (!error && data) {
      return {
        ...data,
        template_code: data.templates?.code || data.settings?.template_code || 'VIP-01',
      };
    }
  }

  // Check local user weddings across demo storage
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('rose_user_weddings_')) {
      try {
        const list: Wedding[] = JSON.parse(localStorage.getItem(k) || '[]');
        const match = list.find((w) => w.slug === slug);
        if (match) return match;
      } catch {
        // ignore parse errors
      }
    }
  }

  return SEED_COUPLES.find((c) => c.slug === slug) || null;
}

/**
 * Create or Update a wedding in Supabase `weddings` table (or localStorage in Demo mode)
 */
export async function saveWedding(
  wedding: Wedding,
  userId?: string
): Promise<Wedding> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured() && userId) {
    // Resolve template_id from templates table if available
    let templateId = wedding.template_id || null;
    if (!templateId && wedding.template_code) {
      const { data: tplRow } = await supabase
        .from('templates')
        .select('id')
        .eq('code', wedding.template_code)
        .maybeSingle();
      if (tplRow?.id) templateId = tplRow.id;
    }

    const payload = {
      user_id: userId,
      template_id: templateId,
      slug: wedding.slug,
      groom_name: wedding.groom_name,
      bride_name: wedding.bride_name,
      gate_config: wedding.gate_config || {},
      groom_info: wedding.groom_info,
      bride_info: wedding.bride_info,
      wedding_date: wedding.wedding_date,
      cover_image_url: wedding.cover_image_url,
      music_url: wedding.music_url,
      opening_message: wedding.opening_message,
      love_stories: wedding.love_stories,
      events: wedding.events,
      gallery_images: wedding.gallery_images,
      youtube_url: wedding.youtube_url,
      bank_info: wedding.bank_info,
      custom_blocks: wedding.custom_blocks || [],
      settings: {
        ...wedding.settings,
        template_code: wedding.template_code || 'VIP-01',
      },
      is_published: wedding.is_published,
      is_public_showcase: wedding.is_public_showcase,
      updated_at: now,
    };

    const isExistingUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        wedding.id
      );

    if (isExistingUuid) {
      const { data, error } = await supabase
        .from('weddings')
        .update(payload)
        .eq('id', wedding.id)
        .select()
        .single();
      if (error) throw error;
      return { ...data, template_code: wedding.template_code };
    } else {
      const { data, error } = await supabase
        .from('weddings')
        .insert([payload])
        .select()
        .single();
      if (error) throw error;
      return { ...data, template_code: wedding.template_code };
    }
  }

  // Demo mode localStorage persistence
  const list = readLocalWeddings(userId);
  const idx = list.findIndex((w) => w.id === wedding.id);
  const updatedWedding: Wedding = {
    ...wedding,
    user_id: userId || 'demo-user-01',
    updated_at: now,
    created_at: wedding.created_at || now,
  };

  if (idx >= 0) {
    list[idx] = updatedWedding;
  } else {
    list.unshift(updatedWedding);
  }
  writeLocalWeddings(list, userId);
  return updatedWedding;
}

/**
 * Delete a wedding
 */
export async function deleteWedding(
  id: string,
  userId?: string
): Promise<void> {
  if (isSupabaseConfigured() && userId) {
    const { error } = await supabase
      .from('weddings')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
    if (error) throw error;
    return;
  }

  const list = readLocalWeddings(userId).filter((w) => w.id !== id);
  writeLocalWeddings(list, userId);
}

/**
 * Guests & RSVP CRUD
 */
const DEFAULT_DEMO_GUESTS = (weddingId: string): Guest[] => [
  {
    id: 'gst-01',
    wedding_id: weddingId,
    guest_name: 'Anh Minh Hoàng',
    group_name: 'Bạn bè',
    rsvp_status: 'attending',
    attendee_count: 2,
    note: 'Sẽ có mặt đúng giờ!',
    created_at: '2026-11-15T09:00:00Z',
  },
  {
    id: 'gst-02',
    wedding_id: weddingId,
    guest_name: 'Chị Lan Anh',
    group_name: 'Đồng nghiệp',
    rsvp_status: 'pending',
    attendee_count: 1,
    created_at: '2026-11-16T10:00:00Z',
  },
  {
    id: 'gst-03',
    wedding_id: weddingId,
    guest_name: 'Gia đình Chú Ba',
    group_name: 'Nhà trai',
    rsvp_status: 'attending',
    attendee_count: 4,
    created_at: '2026-11-17T08:00:00Z',
  },
];

export async function getWeddingGuests(weddingId: string): Promise<Guest[]> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .eq('wedding_id', weddingId)
      .order('created_at', { ascending: false });

    if (!error && data) return data;
  }

  const raw = localStorage.getItem(guestsStorageKey(weddingId));
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }
  const seeded = DEFAULT_DEMO_GUESTS(weddingId);
  localStorage.setItem(guestsStorageKey(weddingId), JSON.stringify(seeded));
  return seeded;
}

export async function addWeddingGuest(
  guest: Omit<Guest, 'id' | 'created_at'>
): Promise<Guest> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('guests')
      .insert([guest])
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const existing = await getWeddingGuests(guest.wedding_id);
  const newGuest: Guest = {
    ...guest,
    id: `gst-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(
    guestsStorageKey(guest.wedding_id),
    JSON.stringify([newGuest, ...existing])
  );
  return newGuest;
}

export async function deleteWeddingGuest(
  guestId: string,
  weddingId: string
): Promise<void> {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('guests').delete().eq('id', guestId);
    if (error) throw error;
    return;
  }

  const existing = await getWeddingGuests(weddingId);
  localStorage.setItem(
    guestsStorageKey(weddingId),
    JSON.stringify(existing.filter((g) => g.id !== guestId))
  );
}

/**
 * Wishes management
 */
export async function getWeddingWishes(weddingId: string): Promise<Wish[]> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('wishes')
      .select('*')
      .eq('wedding_id', weddingId)
      .order('created_at', { ascending: false });

    if (!error && data) return data;
  }

  const raw = localStorage.getItem(wishesStorageKey(weddingId));
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  return [
    {
      id: 'w-demo-1',
      wedding_id: weddingId,
      sender_name: 'Anh Hoàng & Chị Mai',
      message: 'Chúc hai em trăm năm hạnh phúc, mãi mãi ngọt ngào và thấu hiểu nhau!',
      is_approved: true,
      created_at: '2026-11-18T10:00:00Z',
    },
    {
      id: 'w-demo-2',
      wedding_id: weddingId,
      sender_name: 'Gia đình Bác Hùng',
      message: 'Mừng ngày vui trọng đại của hai cháu. Chúc gia đình nhỏ luôn tràn ngập tiếng cười!',
      is_approved: true,
      created_at: '2026-11-17T14:30:00Z',
    },
  ];
}

export async function deleteWeddingWish(
  wishId: string,
  weddingId: string
): Promise<void> {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('wishes').delete().eq('id', wishId);
    if (error) throw error;
    return;
  }

  const existing = await getWeddingWishes(weddingId);
  localStorage.setItem(
    wishesStorageKey(weddingId),
    JSON.stringify(existing.filter((w) => w.id !== wishId))
  );
}
