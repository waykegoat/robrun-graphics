import { Lang } from './i18n';

export interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
  roleRu: string;
  roleEn: string;
  group: 'surfaces' | 'networkDna' | 'robrunDna';
}

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Obsidian Void',
    cssVar: '--rrg-bg-void',
    hex: '#07080D',
    roleRu: 'Глубокий фон сайта, лаунчера и баннеров',
    roleEn: 'Root background for site, launcher & banners',
    group: 'surfaces',
  },
  {
    name: 'Asphalt Base',
    cssVar: '--rrg-bg-base',
    hex: '#0A0C14',
    roleRu: 'Основная рабочая область интерфейса',
    roleEn: 'Primary app canvas & container base',
    group: 'surfaces',
  },
  {
    name: 'Slate Surface',
    cssVar: '--rrg-bg-surface',
    hex: '#0F121E',
    roleRu: 'Панели, сайдбары и боковые меню',
    roleEn: 'Panels, navigation rails & sidebars',
    group: 'surfaces',
  },
  {
    name: 'Elevated Armor',
    cssVar: '--rrg-bg-elevated',
    hex: '#161B2C',
    roleRu: 'Карточки модов, модальные окна и таблицы',
    roleEn: 'Mod cards, modals & interactive panels',
    group: 'surfaces',
  },
  {
    name: 'Electric Indigo',
    cssVar: '--rrg-indigo-500',
    hex: '#6366F1',
    roleRu: 'Ключевой SaaS-акцент в духе Network Graphics',
    roleEn: 'Primary SaaS action accent (Network DNA)',
    group: 'networkDna',
  },
  {
    name: 'Neon Ultraviolet',
    cssVar: '--rrg-violet-500',
    hex: '#8B5CF6',
    roleRu: 'Неоновые свечения, активные табы и PRO-рамки',
    roleEn: 'Neon glow borders, active tabs & PRO frames',
    group: 'networkDna',
  },
  {
    name: 'Plasma Glow',
    cssVar: '--rrg-plasma-500',
    hex: '#A855F7',
    roleRu: 'Свечение редуксов и градиентные хайлайты',
    roleEn: 'Redux highlight bloom & gradient end-stop',
    group: 'networkDna',
  },
  {
    name: 'Indigo Soft',
    cssVar: '--rrg-indigo-400',
    hex: '#818CF8',
    roleRu: 'Иконки, микро-ссылки и обводка фокуса',
    roleEn: 'Icons, inline links & focus strokes',
    group: 'networkDna',
  },
  {
    name: 'Loot Amber',
    cssVar: '--rrg-amber-500',
    hex: '#F59E0B',
    roleRu: 'Акцент ROB RUN: VIP-подписки, дропы, CTA',
    roleEn: 'ROB RUN signature: VIP tiers, loot tags, CTAs',
    group: 'robrunDna',
  },
  {
    name: 'Vault Gold',
    cssVar: '--rrg-amber-400',
    hex: '#FBBF24',
    roleRu: 'Ядро логотипа, Lifetime-бейджи, хайлайты',
    roleEn: 'Logo prism core, Lifetime badges & highlights',
    group: 'robrunDna',
  },
  {
    name: 'FPS Emerald',
    cssVar: '--rrg-emerald-500',
    hex: '#10B981',
    roleRu: 'Индикаторы прироста FPS и статус «Установлено»',
    roleEn: 'FPS gain indicators & Installed status pills',
    group: 'robrunDna',
  },
  {
    name: 'HUD Telemetry Cyan',
    cssVar: '--rrg-cyan-400',
    hex: '#22D3EE',
    roleRu: 'Прицелы, метрики пинга и HUD-элементы',
    roleEn: 'Crosshair telemetry, ping & HUD badges',
    group: 'robrunDna',
  },
];

export const GRADIENT_TOKENS = [
  {
    name: 'Cyber Indigo (Primary)',
    cssVar: '--rrg-grad-primary',
    value: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 55%, #A855F7 100%)',
  },
  {
    name: 'Looty Hybrid (Brand Signature)',
    cssVar: '--rrg-grad-hybrid',
    value: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 55%, #F59E0B 100%)',
  },
  {
    name: 'Contraband Gold (VIP / Lifetime)',
    cssVar: '--rrg-grad-loot',
    value: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 60%, #EA580C 100%)',
  },
];

export type SocialPlatform = 'discord' | 'vk' | 'telegram' | 'youtube' | 'web';

export interface SocialTemplateSpec {
  id: string;
  platform: SocialPlatform;
  width: number;
  height: number;
  exportFilename: string;
  bgAsset: string;
  mode: 'banner' | 'avatar' | 'strip' | 'vertical' | 'thumbnail' | 'og';
  safeZoneNoteRu: string;
  safeZoneNoteEn: string;
  nameRu: string;
  nameEn: string;
  defaultTitleRu: string;
  defaultTitleEn: string;
  defaultSubRu: string;
  defaultSubEn: string;
  badgeRu: string;
  badgeEn: string;
}

export const SOCIAL_TEMPLATES: SocialTemplateSpec[] = [
  {
    id: 'discord-banner',
    platform: 'discord',
    width: 960,
    height: 540,
    exportFilename: 'discord-server-banner-960x540.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'banner',
    safeZoneNoteRu: 'Верхние 48px перекрываются названием сервера в Discord — заголовок расположен ниже центра.',
    safeZoneNoteEn: 'Top 48px is covered by Discord server title overlay — headline sits cleanly below top edge.',
    nameRu: 'Баннер сервера Discord',
    nameEn: 'Discord Server Banner',
    defaultTitleRu: 'ROB RUN GRAPHICS',
    defaultTitleEn: 'ROB RUN GRAPHICS',
    defaultSubRu: 'Кастомизация и графика • Установка в 2 клика',
    defaultSubEn: 'Visuals & FPS Suite • 2-Click Installer',
    badgeRu: 'DISCORD',
    badgeEn: 'DISCORD',
  },
  {
    id: 'discord-avatar',
    platform: 'discord',
    width: 512,
    height: 512,
    exportFilename: 'discord-server-icon-512x512.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'avatar',
    safeZoneNoteRu: 'Круглая обрезка в списке серверов (диаметр 92%). Плоский монохромный знак в центре.',
    safeZoneNoteEn: 'Circular mask crop in server rail (92% diameter). Flat monochrome mark centered cleanly.',
    nameRu: 'Иконка сервера Discord',
    nameEn: 'Discord Server Icon',
    defaultTitleRu: 'RRG',
    defaultTitleEn: 'RRG',
    defaultSubRu: 'ROB RUN GRAPHICS',
    defaultSubEn: 'ROB RUN GRAPHICS',
    badgeRu: '512×512',
    badgeEn: '512×512',
  },
  {
    id: 'discord-channel-strip',
    platform: 'discord',
    width: 1200,
    height: 320,
    exportFilename: 'discord-channel-header-1200x320.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'strip',
    safeZoneNoteRu: 'Узкий баннер для каналов #правила, #сборки, #подписка, #changelog.',
    safeZoneNoteEn: 'Minimal section header for #rules, #mod-packs, #pro & #changelog channels.',
    nameRu: 'Плашка-разделитель каналов Discord',
    nameEn: 'Discord Channel Section Header',
    defaultTitleRu: 'КАТАЛОГ МОДОВ И СБОРОК',
    defaultTitleEn: 'MOD PACKS & VISUALS',
    defaultSubRu: 'Редуксы • Прицелы • Оптимизация FPS',
    defaultSubEn: 'Redux Packs • Crosshairs • FPS Boost',
    badgeRu: '#CATALOG',
    badgeEn: '#CATALOG',
  },
  {
    id: 'vk-desktop-cover',
    platform: 'vk',
    width: 1920,
    height: 768,
    exportFilename: 'vk-desktop-cover-1920x768.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'banner',
    safeZoneNoteRu: 'Безопасная зона ВК: центр 1590×530 (отступы 165px по краям для мобильной обрезки).',
    safeZoneNoteEn: 'VK safe zone: center 1590×530 (165px horizontal margins protected for mobile crop).',
    nameRu: 'Десктоп-обложка сообщества ВК',
    nameEn: 'VK Community Desktop Cover',
    defaultTitleRu: 'ROB RUN GRAPHICS',
    defaultTitleEn: 'ROB RUN GRAPHICS',
    defaultSubRu: 'Графика, HUD и оптимизация FPS для ROB RUN',
    defaultSubEn: 'Clean Graphics, HUD & FPS Optimization for ROB RUN',
    badgeRu: 'VK COMMUNITY',
    badgeEn: 'VK COMMUNITY',
  },
  {
    id: 'vk-live-mobile',
    platform: 'vk',
    width: 1080,
    height: 1920,
    exportFilename: 'vk-mobile-live-cover-1080x1920.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'vertical',
    safeZoneNoteRu: 'Вертикальная обложка ВК (9:16): нижние 380px свободны под интерфейс и кнопки ВК.',
    safeZoneNoteEn: 'VK vertical live cover (9:16): bottom 380px kept completely clear for VK UI overlay.',
    nameRu: 'Живая мобильная обложка ВК (9:16)',
    nameEn: 'VK Mobile Live Cover (9:16)',
    defaultTitleRu: 'ROB RUN GRAPHICS',
    defaultTitleEn: 'ROB RUN GRAPHICS',
    defaultSubRu: 'Чистый визуал и высокий FPS в два клика',
    defaultSubEn: 'Minimal visuals & high FPS in two clicks',
    badgeRu: 'MOBILE 9:16',
    badgeEn: 'MOBILE 9:16',
  },
  {
    id: 'vk-avatar-market',
    platform: 'vk',
    width: 1000,
    height: 1000,
    exportFilename: 'vk-product-pro-card-1000x1000.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'avatar',
    safeZoneNoteRu: 'Квадрат 1000×1000 для карточки подписки или услуги в разделе Товары ВК.',
    safeZoneNoteEn: '1000×1000 square for VK Store subscription card or community showcase.',
    nameRu: 'Карточка подписки / Товара ВК',
    nameEn: 'VK Store Subscription Card',
    defaultTitleRu: 'SYNDICATE PRO',
    defaultTitleEn: 'SYNDICATE PRO',
    defaultSubRu: 'Полный доступ ко всем сборкам • 349 ₽ / мес',
    defaultSubEn: 'Full access to all visual packs • $4.99 / mo',
    badgeRu: 'PRO PASS',
    badgeEn: 'PRO PASS',
  },
  {
    id: 'tg-avatar',
    platform: 'telegram',
    width: 512,
    height: 512,
    exportFilename: 'telegram-channel-avatar-512x512.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'avatar',
    safeZoneNoteRu: 'Круглый аватар Telegram — читаемый силуэт даже в миниатюре 40×40.',
    safeZoneNoteEn: 'Circular Telegram avatar — high-contrast white mark even at 40×40 size.',
    nameRu: 'Аватар Telegram-канала',
    nameEn: 'Telegram Channel Avatar',
    defaultTitleRu: 'RRG',
    defaultTitleEn: 'RRG',
    defaultSubRu: 'TELEGRAM',
    defaultSubEn: 'TELEGRAM',
    badgeRu: 'TG',
    badgeEn: 'TG',
  },
  {
    id: 'tg-post-header',
    platform: 'telegram',
    width: 1280,
    height: 720,
    exportFilename: 'telegram-release-post-1280x720.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'banner',
    safeZoneNoteRu: 'Лаконичная обложка 16:9 для постов с патчами и обновлениями в Telegram.',
    safeZoneNoteEn: 'Minimal 16:9 card for release notes & pack updates in Telegram.',
    nameRu: 'Обложка поста / релиза Telegram',
    nameEn: 'Telegram Release Post Cover',
    defaultTitleRu: 'ОБНОВЛЕНИЕ v2.4',
    defaultTitleEn: 'RELEASE v2.4',
    defaultSubRu: 'Новые сборки, чистый HUD и прирост +40 FPS',
    defaultSubEn: 'New visual packs, minimal HUD & +40 FPS boost',
    badgeRu: 'RELEASE',
    badgeEn: 'RELEASE',
  },
  {
    id: 'yt-banner',
    platform: 'youtube',
    width: 2560,
    height: 1440,
    exportFilename: 'youtube-channel-banner-2560x1440.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'banner',
    safeZoneNoteRu: 'Безопасная зона YouTube 1546×423 по центру для ТВ, ПК и смартфонов.',
    safeZoneNoteEn: 'YouTube cross-device center safe zone 1546×423 for TV, Desktop & Mobile.',
    nameRu: 'Шапка канала YouTube',
    nameEn: 'YouTube Channel Banner',
    defaultTitleRu: 'ROB RUN GRAPHICS',
    defaultTitleEn: 'ROB RUN GRAPHICS',
    defaultSubRu: 'Обзоры графики • Тесты FPS • Гайды',
    defaultSubEn: 'Visual Showcases • FPS Tests • Guides',
    badgeRu: 'YOUTUBE',
    badgeEn: 'YOUTUBE',
  },
  {
    id: 'yt-thumbnail',
    platform: 'youtube',
    width: 1280,
    height: 720,
    exportFilename: 'youtube-video-thumbnail-1280x720.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'thumbnail',
    safeZoneNoteRu: 'Правый нижний угол (140×55px) свободен под таймкод плеера YouTube.',
    safeZoneNoteEn: 'Bottom-right corner (140×55px) kept clear for YouTube timestamp badge.',
    nameRu: 'Превью для видео YouTube',
    nameEn: 'YouTube Video Thumbnail',
    defaultTitleRu: 'ГРАФИКА +45 FPS',
    defaultTitleEn: 'VISUALS +45 FPS',
    defaultSubRu: 'Быстрая настройка ROB RUN за 2 минуты',
    defaultSubEn: 'Clean ROB RUN setup in 2 minutes',
    badgeRu: 'GUIDE',
    badgeEn: 'GUIDE',
  },
  {
    id: 'web-og-banner',
    platform: 'web',
    width: 1200,
    height: 630,
    exportFilename: 'web-steam-og-meta-1200x630.png',
    bgAsset: '/assets/logos/rrg-mono-mark.svg',
    mode: 'og',
    safeZoneNoteRu: 'OpenGraph 1200×630 для превью ссылок в Discord, Telegram, VK и Steam.',
    safeZoneNoteEn: '1200×630 OpenGraph preview card for Discord, Telegram, VK & Steam links.',
    nameRu: 'OpenGraph / Steam-карточка сайта',
    nameEn: 'Web OpenGraph / Steam Preview Card',
    defaultTitleRu: 'ROB RUN GRAPHICS',
    defaultTitleEn: 'ROB RUN GRAPHICS',
    defaultSubRu: 'Модульная кастомизация графики и FPS • robrun.graphics',
    defaultSubEn: 'Modular graphics & FPS optimization • robrun.graphics',
    badgeRu: 'WEB OG',
    badgeEn: 'WEB OG',
  },
];

export interface ModPackItem {
  id: string;
  title: string;
  category: 'redux' | 'hud' | 'fps' | 'weapons';
  tier: 'FREE' | 'PRO';
  fpsDelta: string;
  size: string;
  downloads: string;
  image: string;
  descRu: string;
  descEn: string;
}

export const MOD_PACKS: ModPackItem[] = [
  {
    id: 'twilight-redux',
    title: 'Twilight Neon Redux',
    category: 'redux',
    tier: 'PRO',
    fpsDelta: '+18 FPS',
    size: '1.4 GB',
    downloads: '14.2K',
    image: '/assets/generated/redux-after.png',
    descRu: 'Глубокое сумеречное освещение Looty Bay, мокрый асфальт SSR и индиго-неон мотелей.',
    descEn: 'Twilight Looty Bay lighting overhaul with wet SSR puddles & electric indigo motel glow.',
  },
  {
    id: 'syndicate-night',
    title: 'Syndicate Wet Asphalt',
    category: 'redux',
    tier: 'PRO',
    fpsDelta: '+12 FPS',
    size: '1.8 GB',
    downloads: '9.8K',
    image: '/assets/generated/pack-twilight-neon.png',
    descRu: 'Кинематографичные отражения фар, плотный туман у доков и контрастная цветокоррекция.',
    descEn: 'Cinematic headlight reflections, harbor volumetric haze & high-contrast heist grading.',
  },
  {
    id: 'harbor-clean-fps',
    title: 'Looty Crisp +45 FPS',
    category: 'fps',
    tier: 'FREE',
    fpsDelta: '+45 FPS',
    size: '340 MB',
    downloads: '31.5K',
    image: '/assets/generated/hero-key-art.png',
    descRu: 'Удаление лишнего дыма и тяжёлых частиц, AMD CAS резкость и стабильный фреймтайм в замесах.',
    descEn: 'Strips heavy fog & debris, adds AMD CAS sharpening & rock-solid frame times in gunfights.',
  },
  {
    id: 'tactical-hud-v4',
    title: 'Vortex Minimal HUD + 40 Crosshairs',
    category: 'hud',
    tier: 'FREE',
    fpsDelta: '+6 FPS',
    size: '48 MB',
    downloads: '22.1K',
    image: '/assets/generated/redux-before.png',
    descRu: 'Чистый тактический HUD без визуального шума, контрастные иконки лута и 40 статичных прицелов.',
    descEn: 'Clutter-free tactical HUD, high-visibility loot tier markers & 40 static competitive crosshairs.',
  },
];

export const PRICING_TIERS = (lang: Lang) => [
  {
    id: 'pro_7',
    name: lang === 'ru' ? 'PRO · 7 дней' : 'PRO · 7 Days',
    price: lang === 'ru' ? '119 ₽' : '$1.49',
    period: lang === 'ru' ? '/ 7 дней' : '/ 7 days',
    badge: lang === 'ru' ? 'СТАРТ' : 'WEEKLY',
    highlight: false,
    features:
      lang === 'ru'
        ? [
            'Полный доступ к 60+ моделям, скинам и редуксам',
            'ХП и броня по центру, прицелы и оптимизация FPS',
            'Живое автообновление каталога через сервер',
            'Моментальная активация в боте @robrun_graphicsbot',
          ]
        : [
            'Full access to 60+ models, skins & redux packs',
            'Centered HUD, custom crosshairs & FPS boost',
            'Live catalog updates via cloud server',
            'Instant activation via @robrun_graphicsbot',
          ],
  },
  {
    id: 'pro',
    name: 'PRO · 30 дней',
    price: lang === 'ru' ? '249 ₽' : '$2.99',
    period: lang === 'ru' ? '/ 30 дней' : '/ 30 days',
    badge: lang === 'ru' ? 'ХИТ ПРОДАЖ' : 'MOST POPULAR',
    highlight: true,
    features:
      lang === 'ru'
        ? [
            'Полный доступ ко всем премиум-модам на 30 дней',
            'Кастомные скины одежды, машин, неба и прицелов',
            'Приоритетная поддержка в Telegram-боте',
            'Уведомление о сроке окончания и продлении',
          ]
        : [
            'Full access to all premium mods for 30 days',
            'Custom outfit, vehicle, sky & crosshair packs',
            'Priority support inside Telegram bot',
            'Automatic expiration reminders & renewal',
          ],
  },
  {
    id: 'lifetime',
    name: lang === 'ru' ? 'PRO · Навсегда' : 'PRO · Lifetime',
    price: lang === 'ru' ? '1 890 ₽' : '$21.99',
    period: lang === 'ru' ? 'разовый платёж' : 'one-time',
    badge: lang === 'ru' ? 'НАВСЕГДА' : 'LIFETIME ACCESS',
    highlight: false,
    features:
      lang === 'ru'
        ? [
            'Бессрочный доступ ко всем текущим и будущим редуксам',
            'Все обновления приложения и базы модов навсегда',
            'Прямой чат поддержки в @robrun_graphicsbot',
            'Привязка подписки к вашему Telegram-аккаунту',
          ]
        : [
            'Lifetime access to all current and future reduxes',
            'All future launcher and mod catalog updates',
            'Direct support chat in @robrun_graphicsbot',
            'Permanent binding to your Telegram account',
          ],
  },
];
