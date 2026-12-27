// プロフィールページ(/profile)に表示するSNSリンクと相互リンクの定義

export type SocialLink = {
  service: string;
  label: string;
  url: string;
  note?: string;
};

export type MutualLink = {
  // サイト名(バナーのalt、バナーが無い場合のテキストにも使う)
  name: string;
  url: string;
  // バナー画像のURL。相手サイトがリンク用コードを提供している場合はそれに合わせる
  banner?: string;
  bannerWidth?: number;
  bannerHeight?: number;
  description?: string;
};

export const socialLinks: SocialLink[] = [
  { service: "Twitter", label: "@hito_horobe", url: "https://twitter.com/hito_horobe" },
  { service: "Twitter", label: "@hito_horobe2", url: "https://twitter.com/hito_horobe2", note: "予備" },
  { service: "Mastodon", label: "@hito_horobe@fedibird.com", url: "https://fedibird.com/@hito_horobe" },
  { service: "Bluesky", label: "@hito-horobe.net", url: "https://bsky.app/profile/hito-horobe.net" },
  {
    service: "Bluesky",
    label: "@hitohorobe",
    url: "https://bsky.app/profile/did:plc:4ejimf6zsp3vke3sxx4evzgt",
    note: "Twitterと同じ内容をクロスポスト",
  },
  { service: "Misskey", label: "@hito_horobe@misskey.io", url: "https://misskey.io/@hito_horobe" },
  { service: "Threads", label: "@hito_horobe", url: "https://www.threads.net/@hito_horobe" },
  { service: "GitHub", label: "hitohorobe", url: "https://github.com/hitohorobe" },
];

// 相互リンク先。追加する場合はここに追記する
export const mutualLinks: MutualLink[] = [
  // 相手サイト提供のリンク用コードに準拠(直リンク)
  {
    name: "物置",
    url: "https://realsynanthrop.com/",
    banner: "https://realsynanthrop.com/wp-content/uploads/2026/07/site_banner.png",
  },
];

// 自サイトのバナー(リンクしてもらう側に配布するもの)
export const ownBanners = [
  { src: "/banner/banner-200x40.png", width: 200, height: 40 },
  { src: "/banner/banner-88x31.png", width: 88, height: 31 },
];
