// サイト全体で使う値です。ページやレイアウトはここから読み込みます。

export const SITE = {
  /** サイト名(年をまたいで共通) */
  name: 'Creative Learning Conference Japan',
  /** サイトの説明(llms.txt などで使います) */
  description:
    '学校・地域・大学・NPO・企業で「つくることを通した学び」に取り組む人が集まるカンファレンス、Creative Learning Conference Japan の告知サイトです。',
  lang: 'ja',
  locale: 'ja_JP',
  /** トップ(/)から転送する、最新の開催年 */
  latestYear: '2027',
} as const;

/** 各ページで共通のファビコン */
export const ICONS = [
  { href: '/favicon.ico', sizes: '48x48' },
  { href: '/assets/icons/favicon-32.png', type: 'image/png', sizes: '32x32' },
  { href: '/assets/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
] as const;
export const APPLE_TOUCH_ICON = '/assets/icons/apple-touch-icon.png';
