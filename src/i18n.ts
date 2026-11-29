export type Lang = 'ru' | 'en';

export interface CopyDict {
  nav: {
    brand: string;
    tokens: string;
    socials: string;
    saas: string;
    exports: string;
    downloadAll: string;
  };
  hero: {
    badge: string;
    titleTop: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { label: string; value: string }[];
  };
  brandSection: {
    heading: string;
    sub: string;
    bgSwitch: string;
    safeZone: string;
    downloadSvg: string;
    downloadPng: string;
    variants: {
      id: string;
      title: string;
      desc: string;
      file: string;
      recommendedBg: 'dark' | 'light' | 'elevated';
    }[];
    rulesTitle: string;
    dos: string[];
    donts: string[];
  };
  tokensSection: {
    heading: string;
    sub: string;
    copyHint: string;
    copied: string;
    copyCss: string;
    copyJson: string;
    groups: {
      surfaces: string;
      networkDna: string;
      robrunDna: string;
      gradients: string;
    };
    typeTitle: string;
    uiTitle: string;
  };
  socialsSection: {
    heading: string;
    sub: string;
    safeZoneToggle: string;
    customTitleLabel: string;
    customSubtitleLabel: string;
    downloadPng: string;
    platforms: {
      all: string;
      discord: string;
      vk: string;
      telegram: string;
      youtube: string;
      web: string;
    };
  };
  saasSection: {
    heading: string;
    sub: string;
    modeWeb: string;
    modeLauncher: string;
    sliderBefore: string;
    sliderAfter: string;
    sliderHint: string;
    pricingTitle: string;
    install: string;
    installing: string;
    installed: string;
    launchGame: string;
  };
  exportsSection: {
    heading: string;
    sub: string;
    packTitle: string;
    specsTitle: string;
    voiceTitle: string;
  };
}

export const COPY: Record<Lang, CopyDict> = {
  ru: {
    nav: {
      brand: 'Бренд и Лого',
      tokens: 'Токены и UI',
      socials: 'Соцсети',
      saas: 'Сайт и Лаунчер',
      exports: 'Ассеты и Гайд',
      downloadAll: 'Токены CSS',
    },
    hero: {
      badge: 'DESIGN SYSTEM v1.0 • АНАЛОГ NETWORK GRAPHICS ДЛЯ ROB RUN',
      titleTop: 'ROB RUN',
      titleAccent: 'GRAPHICS',
      subtitle:
        'Полная визуальная экосистема для SaaS-платформы кастомизации ROB RUN: гибрид кибер-неона Network Graphics и уличного Extraction-вайба Looty Bay. Логотипы, дизайн-токены, UI-кит, лаунчер и готовое оформление всех соцсетей.',
      ctaPrimary: 'Открыть комплект соцсетей',
      ctaSecondary: 'Смотреть SaaS и Лаунчер',
      stats: [
        { label: 'Шаблонов соцсетей', value: '11 форматов' },
        { label: 'Вариантов логотипа', value: '5 SVG + 3D' },
        { label: 'Цветовая модель', value: 'Obsidian × Indigo × Amber' },
        { label: 'Локализация', value: 'RU / EN Native' },
      ],
    },
    brandSection: {
      heading: 'Фирменный знак и система логотипов',
      sub: 'Симметричный тактический щит с кинетическим двойным слешем «R» и янтарным ядром лута. Тестируйте читаемость на любых подложках и скачивайте векторы или растр.',
      bgSwitch: 'Фон проверки',
      safeZone: 'Охранное поле (1x)',
      downloadSvg: 'Скачать SVG',
      downloadPng: 'PNG 1024px',
      variants: [
        {
          id: 'wordmark-dark',
          title: 'Основной горизонтальный логотип (Dark)',
          desc: 'Для шапок сайта, баннеров Discord/VK/YouTube и тёмного лаунчера',
          file: '/assets/logos/rrg-wordmark-dark.svg',
          recommendedBg: 'dark',
        },
        {
          id: 'app-icon',
          title: 'Иконка приложения и аватарок',
          desc: 'Скруглённый квадрат 512×512 для Windows .exe, Discord, VK и Telegram',
          file: '/assets/logos/rrg-app-icon.svg',
          recommendedBg: 'dark',
        },
        {
          id: 'mark-color',
          title: 'Отдельный знак (Monogram R)',
          desc: 'Для фавикона, водяных знаков, меню лаунчера и мелких бейджей',
          file: '/assets/logos/rrg-mark-color.svg',
          recommendedBg: 'elevated',
        },
        {
          id: 'wordmark-light',
          title: 'Светлая версия (Light Mode)',
          desc: 'Для белой документации, презентаций инвесторам и счетов',
          file: '/assets/logos/rrg-wordmark-light.svg',
          recommendedBg: 'light',
        },
        {
          id: 'mono-white',
          title: 'Монохром белый',
          desc: 'Для наложения поверх скриншотов, превью видео и мерча',
          file: '/assets/logos/rrg-mono-white.svg',
          recommendedBg: 'dark',
        },
      ],
      rulesTitle: 'Правила использования бренда',
      dos: [
        'Используйте подложку #07080D – #161B2C с контрастным неоновым свечением.',
        'Сохраняйте охранное поле не менее половины ширины щита вокруг логотипа.',
        'Для обложек с детализированным артом добавляйте тёмный левый градиент (scrim 75%).',
        'Применяйте Unbounded для крупных заголовков и JetBrains Mono для FPS/версий.',
      ],
      donts: [
        'Не растягивайте и не меняйте наклон кинетического щита (фиксированный угол 11°).',
        'Не перекрашивайте янтарное ядро в кислотно-зелёный или чистый красный.',
        'Не ставьте тёмный логотип поверх ярких участков скриншотов без затемнения.',
        'Не используйте устаревшие системные шрифты вроде Arial или Impact в баннерах.',
      ],
    },
    tokensSection: {
      heading: 'Цветовая система, типографика и UI-компоненты',
      sub: 'Нажмите на любую карточку цвета, чтобы скопировать HEX или CSS-переменную. Палитра соединяет технологичный индиго-фиолетовый неон Network Graphics с контрабандным янтарём ROB RUN.',
      copyHint: 'Клик — копировать',
      copied: 'Скопировано!',
      copyCss: 'Копировать tokens.css',
      copyJson: 'Копировать tokens.json',
      groups: {
        surfaces: 'Поверхности (Obsidian & Asphalt)',
        networkDna: 'Основа бренда (Network Indigo & Violet)',
        robrunDna: 'Акценты ROB RUN (Loot Amber & Telemetry)',
        gradients: 'Фирменные градиенты и свечение',
      },
      typeTitle: 'Типографика (поддержка кириллицы и латиницы)',
      uiTitle: 'Библиотека SaaS UI-компонентов',
    },
    socialsSection: {
      heading: 'Оформление соцсетей: чистый монохром и минимализм',
      sub: 'Строгий плоский стиль: матовый графит (#09090B), тонкая сетка, белый/серебристый логотип и 1–2 строки текста без лишних плашек и цветного неона. Можно отредактировать текст и скачать PNG в точном размере площадки.',
      safeZoneToggle: 'Показать безопасные зоны',
      customTitleLabel: 'Главный заголовок макета',
      customSubtitleLabel: 'Подзаголовок / оффер',
      downloadPng: 'Скачать PNG',
      platforms: {
        all: 'Все форматы (11)',
        discord: 'Discord',
        vk: 'ВКонтакте',
        telegram: 'Telegram',
        youtube: 'YouTube',
        web: 'Steam / OG',
      },
    },
    saasSection: {
      heading: 'Живые концепты продукта: Сайт и Desktop-лаунчер',
      sub: 'Реализация визуальной системы в ключевых точках контакта по аналогии с Network Graphics (ntw.graphics): промо-лендинг со сравнением До/После и десктоп-установщик модов в 1 клик.',
      modeWeb: 'Веб-платформа (Landing + Pricing)',
      modeLauncher: 'Desktop-лаунчер (App v2.4)',
      sliderBefore: 'VANILLA ROB RUN',
      sliderAfter: 'RRG TWILIGHT REDUX',
      sliderHint: 'Потяните ползунок для сравнения графики',
      pricingTitle: 'Тарифные планы SaaS',
      install: 'Установить',
      installing: 'Установка...',
      installed: 'Установлено',
      launchGame: 'ЗАПУСТИТЬ ROB RUN',
    },
    exportsSection: {
      heading: 'Экспорт файлов, спецификация и бренд-гайд',
      sub: 'Все векторные логотипы, сгенерированные арты, дизайн-токены и пререндеренные PNG-баннеры уже сохранены в папке проекта — готовы к загрузке в Figma, на сайт и в сообщества.',
      packTitle: 'Структура готовых файлов в проекте',
      specsTitle: 'Шпаргалка размеров для площадок',
      voiceTitle: 'Тон коммуникации бренда (Tone of Voice)',
    },
  },
  en: {
    nav: {
      brand: 'Brand & Logo',
      tokens: 'Tokens & UI',
      socials: 'Social Kit',
      saas: 'Site & Launcher',
      exports: 'Exports & Guide',
      downloadAll: 'Tokens CSS',
    },
    hero: {
      badge: 'DESIGN SYSTEM v1.0 • NETWORK GRAPHICS ANALOG FOR ROB RUN',
      titleTop: 'ROB RUN',
      titleAccent: 'GRAPHICS',
      subtitle:
        'Complete visual identity & SaaS design ecosystem for ROB RUN customization: blending Network Graphics cyber-indigo precision with Looty Bay gritty extraction energy. Vector logos, tokens, UI kit, launcher & full social media suite.',
      ctaPrimary: 'Explore Social Kit',
      ctaSecondary: 'Preview Site & Launcher',
      stats: [
        { label: 'Social Templates', value: '11 Formats' },
        { label: 'Logo Variants', value: '5 SVG + 3D' },
        { label: 'Color Architecture', value: 'Obsidian × Indigo × Amber' },
        { label: 'Localization', value: 'RU / EN Bilingual' },
      ],
    },
    brandSection: {
      heading: 'Brand Mark & Logo Architecture',
      sub: 'Symmetric tactical shield housing a kinetic double-R speed blade and contraband loot prism core. Preview legibility across dark/light surfaces and export vectors or raster icons.',
      bgSwitch: 'Preview Surface',
      safeZone: 'Clearspace Grid (1x)',
      downloadSvg: 'Download SVG',
      downloadPng: 'PNG 1024px',
      variants: [
        {
          id: 'wordmark-dark',
          title: 'Primary Horizontal Lockup (Dark)',
          desc: 'Built for web headers, Discord/VK/YouTube banners and launcher topbars',
          file: '/assets/logos/rrg-wordmark-dark.svg',
          recommendedBg: 'dark',
        },
        {
          id: 'app-icon',
          title: 'App Icon & Community Avatar',
          desc: '512×512 rounded squircle for Windows .exe, Discord, VK & Telegram',
          file: '/assets/logos/rrg-app-icon.svg',
          recommendedBg: 'dark',
        },
        {
          id: 'mark-color',
          title: 'Standalone Kinetic Emblem',
          desc: 'For favicons, watermarks, compact sidebars and subscription badges',
          file: '/assets/logos/rrg-mark-color.svg',
          recommendedBg: 'elevated',
        },
        {
          id: 'wordmark-light',
          title: 'Light Surface Lockup',
          desc: 'For white docs, pitch decks, invoices and press kits',
          file: '/assets/logos/rrg-wordmark-light.svg',
          recommendedBg: 'light',
        },
        {
          id: 'mono-white',
          title: 'Monochrome White',
          desc: 'For in-game screenshots, video corner watermarks and apparel',
          file: '/assets/logos/rrg-mono-white.svg',
          recommendedBg: 'dark',
        },
      ],
      rulesTitle: 'Brand Usage Guidelines',
      dos: [
        'Place primary marks on deep obsidian surfaces (#07080D – #161B2C) with subtle glow.',
        'Maintain clearspace equal to at least half the shield width around every side.',
        'Add a left obsidian scrim (75% opacity) when placing logos over busy game art.',
        'Pair Unbounded for bold display headlines with JetBrains Mono for telemetry & FPS tags.',
      ],
      donts: [
        'Never skew, stretch, or alter the fixed 11° kinetic slant of the shield.',
        'Never recolor the amber loot core into off-brand lime green or flat red.',
        'Never place dark wordmarks over bright sky or unshaded street reflections.',
        'Never substitute legacy fallback fonts (Arial, Impact) in promotional banners.',
      ],
    },
    tokensSection: {
      heading: 'Color System, Typography & UI Components',
      sub: 'Click any color token to copy its HEX or CSS variable. The hybrid palette merges Network Graphics electric indigo/violet with ROB RUN loot gold and tactical telemetry.',
      copyHint: 'Click to copy',
      copied: 'Copied!',
      copyCss: 'Copy tokens.css',
      copyJson: 'Copy tokens.json',
      groups: {
        surfaces: 'Obsidian & Asphalt Surfaces',
        networkDna: 'Primary Brand (Network Indigo & Violet)',
        robrunDna: 'ROB RUN Accents (Loot Amber & Telemetry)',
        gradients: 'Signature Gradients & Glows',
      },
      typeTitle: 'Typography System (Cyrillic & Latin Ready)',
      uiTitle: 'SaaS & Launcher UI Component Kit',
    },
    socialsSection: {
      heading: 'Social Media Kit: Flat Monochrome Minimalism',
      sub: 'Clean matte graphite (#09090B), subtle hairline grid, crisp white & silver mark, and 1–2 lines of typography with zero neon clutter or noisy badges. Edit text live and export exact-pixel PNG files.',
      safeZoneToggle: 'Show Safe Zones',
      customTitleLabel: 'Live Banner Headline',
      customSubtitleLabel: 'Live Offer / Tagline',
      downloadPng: 'Export PNG',
      platforms: {
        all: 'All Formats (11)',
        discord: 'Discord',
        vk: 'VK',
        telegram: 'Telegram',
        youtube: 'YouTube',
        web: 'Steam / OG',
      },
    },
    saasSection: {
      heading: 'Live SaaS Product Mockups: Website & Desktop Launcher',
      sub: 'End-to-end visual realization modeled after Network Graphics (ntw.graphics): marketing portal with interactive Before/After Redux slider plus 1-click Desktop Mod Installer.',
      modeWeb: 'SaaS Website (Landing + Pricing)',
      modeLauncher: 'Desktop Launcher (App v2.4)',
      sliderBefore: 'VANILLA ROB RUN',
      sliderAfter: 'RRG TWILIGHT REDUX',
      sliderHint: 'Drag slider to compare visual overhaul',
      pricingTitle: 'SaaS Subscription Tiers',
      install: 'Install Pack',
      installing: 'Installing...',
      installed: 'Installed',
      launchGame: 'LAUNCH ROB RUN',
    },
    exportsSection: {
      heading: 'On-Disk Assets, Dimensions Matrix & Brandbook',
      sub: 'All SVG marks, AI-generated key visuals, CSS/JSON tokens, and pre-rendered exact-resolution PNG banners are saved in your workspace folder ready for Figma, Web, and Community launch.',
      packTitle: 'Workspace Asset Directory',
      specsTitle: 'Platform Dimension Reference',
      voiceTitle: 'Brand Voice & Messaging',
    },
  },
};
