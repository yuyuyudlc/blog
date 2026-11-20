export const siteConfig = {
  url: "https://www.8m2blog.com",
  name: "四叠半日志",
  title: "四叠半日志",
  description: "yuyuyudlc 的个人技术博客「四叠半日志」，记录前端、后端、AI 开发实践、工具折腾、生活随记与摄影。在无数次的试错中抵达彼端。",
  tagline: "在无数次的试错中抵达彼端",
  keywords: ["四叠半日志", "8m2blog", "yuyuyudlc", "技术博客", "前端", "后端", "AI", "随记"],
  // One plain sentence on the home page: who writes here and about what.
  // Left empty for now; nothing is rendered while it is empty.
  intro: "",
  author: "yuyuyudlc",
  authorAvatar: "/author-yuyuyudlc.png",
  copyright: "© 2026 四叠半日志",
  themeStorageKey: "dev-log-theme",
  toastId: "dev-log-toast",
  nav: [
    { label: "首页", href: "/" },
    { label: "归档", href: "/archive" },
    { label: "关于", href: "/about" },
  ],
  about: {
    subtitle: "写代码、折腾工具与记录日常的四叠半房间",
    links: [
      { label: "GitHub", href: "https://github.com/yuyuyudlc", text: "github.com/yuyuyudlc" },
      { label: "博客源码", href: "https://github.com/yuyuyudlc/blog", text: "yuyuyudlc/blog" },
    ],
  },
  categories: [
    { label: "前端", slug: "frontend", numeral: "壱", mat: "one", orient: "h" },
    { label: "后端", slug: "backend", numeral: "弐", mat: "two", orient: "v" },
    { label: "AI", slug: "ai", numeral: "参", mat: "three", orient: "h" },
    { label: "随记", slug: "notes", numeral: "肆", mat: "four", orient: "v" },
    {
      label: "photos",
      slug: "photos",
      numeral: "半",
      mat: "half",
      orient: "square",
      // Posts in this category are photos: shown as a square grid on the
      // category page and with the photo layout on their own page.
      layout: "photos",
    },
  ],
};
