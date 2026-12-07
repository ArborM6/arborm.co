"use client"

import { useEffect, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import {
  siXiaohongshu,
  siTiktok,
  siYoutube,
  siThreads,
  siBilibili,
  siX,
  siFacebook,
  siInstagram,
} from "simple-icons"
import { LangKey, isWorld, defaultZhLang, updateLangInBrowser, getLangFromURL, REGION } from "@/lib/lang"

const content = {
  "zh-Hans": {
    back: "返回",
    bio: "脑子里总是长出一些奇怪的问题",
    bioRole: "前游戏原画师｜独立开发中｜",
    bioExplore: "玩摄影，写小说，做自媒体，用各种形式探索人生实验。",
    social: "自媒体",
    apps: "应用",
    novels: "小说",
    appDumuchenglin: "独木成林",
    appForyou: "为你",
    novelBeige: "碑歌",
    novelYuji: "雩祭",
    novelYeluo: "叶落",
    games: "游戏",
    inDev: "开发中",
    illustrations: "插画",
    illustrationLabels: { artstation: "ArtStation", pixiv: "Pixiv", huaban: "花瓣" },
    socialLabels: {
      xiaohongshu: "小红书",
      douyin: "抖音",
      tiktok: "TikTok",
      x: "X",
      youtube: "YouTube",
      threads: "Threads",
      bilibili: "B站",
      facebook: "Facebook",
      instagram: "Instagram",
    },
    footer: { copyright: "2026 合肥阿博木科技有限责任公司 版权所有" },
  },
  "zh-Hant": {
    back: "返回",
    bio: "脑子里总是长出一些奇怪的问题",
    bioRole: "前遊戲原畫師｜獨立開發中｜",
    bioExplore: "玩攝影，寫小說，做自媒體，用各種形式探索人生實驗。",
    social: "自媒體",
    apps: "應用",
    novels: "小說",
    appDumuchenglin: "獨木成林",
    appForyou: "為你",
    novelBeige: "碑歌",
    novelYuji: "雩祭",
    novelYeluo: "葉落",
    games: "遊戲",
    inDev: "開發中",
    illustrations: "插畫",
    illustrationLabels: { artstation: "ArtStation", pixiv: "Pixiv", huaban: "花瓣" },
    socialLabels: {
      xiaohongshu: "小紅書",
      douyin: "抖音",
      tiktok: "TikTok",
      x: "X",
      youtube: "YouTube",
      threads: "Threads",
      bilibili: "B站",
      facebook: "Facebook",
      instagram: "Instagram",
    },
    footer: { copyright: "2026 合肥阿博木科技有限責任公司 版權所有" },
  },
  en: {
    back: "Back",
    bio: "Strange questions keep growing in my mind",
    bioRole: "Former game concept artist | Independently developing |",
    bioExplore: "I do photography, write novels, and make self-media, exploring life experiments in various forms.",
    social: "Self-media",
    apps: "Apps",
    novels: "Novels",
    appDumuchenglin: "BanyanDay",
    appForyou: "For You",
    novelBeige: "碑歌",
    novelYuji: "雩祭",
    novelYeluo: "叶落",
    games: "Games",
    inDev: "In Development",
    illustrations: "Illustrations",
    illustrationLabels: { artstation: "ArtStation", pixiv: "Pixiv", huaban: "Huaban" },
    socialLabels: {
      xiaohongshu: "Xiaohongshu",
      douyin: "Douyin",
      tiktok: "TikTok",
      x: "X",
      youtube: "YouTube",
      threads: "Threads",
      bilibili: "Bilibili",
      facebook: "Facebook",
      instagram: "Instagram",
    },
    footer: { copyright: "2026 Hefei ArborM Technology Co., Ltd. All rights reserved" },
  },
} as const

type SocialId = keyof (typeof content)["zh-Hans"]["socialLabels"]
type IllustrationId = keyof (typeof content)["zh-Hans"]["illustrationLabels"]

/** Simple Icons brand marks (CC0). Douyin has no separate slug — TikTok glyph reused. */
const socials: {
  id: SocialId
  title: string
  hex: string
  path: string
  href: string | null
}[] = [
  // Order (3 per row): Threads → 抖音 → TikTok | X → B站 → Facebook | YouTube → 小红书 → Instagram
  // Threads: user-confirmed clean profile URL (no igshid tracking).
  {
    id: "threads",
    title: siThreads.title,
    hex: siThreads.hex,
    path: siThreads.path,
    href: "https://www.threads.com/@yoko_unfinished",
  },
  // Douyin: Simple Icons has no douyin slug; closest open mark is TikTok (same ByteDance family).
  // Profile share short link (stable redirect to sec_uid MS4wLjABAAAAFO7fBXv2T_EPUYoazyooHavJt5-wbmF8YXw3a3AXuf8).
  { id: "douyin", title: "Douyin", hex: "000000", path: siTiktok.path, href: "https://v.douyin.com/5X5p3HOARYs/" },
  {
    id: "tiktok",
    title: siTiktok.title,
    hex: siTiktok.hex,
    path: siTiktok.path,
    href: "https://www.tiktok.com/@yoko_unfinished",
  },
  {
    id: "x",
    title: siX.title,
    hex: siX.hex,
    path: siX.path,
    href: "https://x.com/Yoko_Unfinished",
  },
  {
    id: "bilibili",
    title: siBilibili.title,
    hex: siBilibili.hex,
    path: siBilibili.path,
    href: "https://space.bilibili.com/486013279",
  },
  {
    id: "facebook",
    title: siFacebook.title,
    hex: siFacebook.hex,
    path: siFacebook.path,
    href: "https://www.facebook.com/yoko.unfinished",
  },
  {
    id: "youtube",
    title: siYoutube.title,
    hex: siYoutube.hex,
    path: siYoutube.path,
    href: "https://www.youtube.com/@yoko_unfinished",
  },
  {
    id: "xiaohongshu",
    title: siXiaohongshu.title,
    hex: siXiaohongshu.hex,
    path: siXiaohongshu.path,
    href: "https://www.xiaohongshu.com/user/profile/6880882b000000000d02e450",
  },
  {
    id: "instagram",
    title: siInstagram.title,
    hex: siInstagram.hex,
    path: siInstagram.path,
    href: "https://www.instagram.com/yoko_unfinished/",
  },
]

const apps: {
  key: "dumuchenglin" | "foryou"
  href: string | null
  src: string
  external: boolean
}[] = [
  {
    key: "dumuchenglin",
    href: "https://dmcl.arborm.co",
    src: "/dumuchenglin-icon.jpg",
    external: true,
  },
  {
    key: "foryou",
    // Public URL withheld while For You is still in development.
    href: null,
    src: "/foryou-icon.jpg",
    external: true,
  },
]

const novels = [
  // Fanqie/常读 share short links (changdunovel.com) decoded from poster QRs; open in new tab.
  {
    key: "beige" as const,
    src: "/novel-beige-square.jpg",
    href: "https://changdunovel.com/t/LLIokIRJoPc/",
  },
  {
    key: "yuji" as const,
    src: "/novel-yuji-square.jpg",
    href: "https://changdunovel.com/t/k_eyyl9xBrE/",
  },
  {
    key: "yeluo" as const,
    src: "/novel-yeluo-square.jpg",
    href: "https://changdunovel.com/t/Ew3qZm52LAM/",
  },
]

// Game titles and store pages stay private until announced: tiles are never links.
const games: { key: "a" | "b"; src: string; tileClass: string }[] = [
  // White-field icon: same subtle edge as the 花瓣 tile so it does not wash out on the light card.
  { key: "a", src: "/the-thousand-year-cat-icon.png", tileClass: "bg-white border border-black/[0.06] shadow-sm" },
  // Icon has its own rounded shape and baked shadow; a box shadow would peek past its larger corner radius.
  { key: "b", src: "/hot-springs-together-icon.png", tileClass: "" },
]

// Official brand assets: ArtStation brand pack logomark (dark), Pixiv CDN apple-touch-icon, huaban.com header logo.
const illustrations: {
  id: IllustrationId
  src: string
  tileClass: string
  imageClass: string
  href: string
}[] = [
  {
    id: "artstation",
    src: "/icon-artstation.svg",
    // The logomark canvas is not square; letterbox it on its own #171717 background instead of stretching.
    tileClass: "bg-[#171717]",
    imageClass: "object-contain",
    href: "https://www.artstation.com/6cat",
  },
  {
    id: "pixiv",
    src: "/icon-pixiv.png",
    tileClass: "bg-[#0097FA]",
    imageClass: "object-cover",
    href: "https://www.pixiv.net/users/1811084",
  },
  {
    id: "huaban",
    src: "/icon-huaban.svg",
    tileClass: "bg-white border border-black/[0.06]",
    imageClass: "object-contain p-3 md:p-3.5",
    href: "https://huaban.com/boards/15855741",
  },
]

const worksTileClass = "flex flex-col items-center gap-2 w-[4.75rem] md:w-[5.25rem] text-center"

function LinkArrow() {
  return (
    <ArrowUpRight className="w-3 h-3 shrink-0 text-foreground/30 group-hover:text-foreground/55 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
  )
}

function WorksCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-2xl border border-black/[0.06] bg-neutral-50/60 p-5 md:p-6">
      <h3 className="text-sm font-medium tracking-[0.2em] text-foreground/45 uppercase mb-4 text-center">{title}</h3>
      {/* md gap is tighter so three novel covers fit on one row in a half-width card. */}
      <div className="flex-1 flex flex-wrap content-center justify-center gap-4 md:gap-3 lg:gap-5">{children}</div>
    </div>
  )
}

function BrandIcon({
  path,
  title,
  hex,
  className = "w-5 h-5",
}: {
  path: string
  title: string
  hex: string
  className?: string
}) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <title>{title}</title>
      <path d={path} fill={`#${hex}`} />
    </svg>
  )
}

export default function YokoContent({ initialLang }: { initialLang: LangKey }) {
  const [lang, setLang] = useState<LangKey>(initialLang)

  useEffect(() => {
    const urlLang = getLangFromURL()
    if (urlLang) setLang(urlLang)
  }, [])
  const t = content[lang]
  // 国内环境 footer 始终用简体中文
  const footer = REGION === "china" ? content["zh-Hans"].footer : t.footer

  const switchLang = (newLang: LangKey) => {
    setLang(newLang)
    updateLangInBrowser(newLang)
  }

  const appName = (key: (typeof apps)[number]["key"]) =>
    key === "dumuchenglin" ? t.appDumuchenglin : t.appForyou

  const novelName = (key: (typeof novels)[number]["key"]) => {
    if (key === "beige") return t.novelBeige
    if (key === "yuji") return t.novelYuji
    return t.novelYeluo
  }

  return (
    <main className="min-h-screen flex flex-col bg-white text-foreground font-[system-ui,'PingFang_SC','Noto_Sans_SC','Hiragino_Sans_GB','Microsoft_YaHei',sans-serif]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/[0.04]">
        <nav className="max-w-6xl mx-auto grid grid-cols-3 items-center px-4 py-2.5 md:px-10 md:py-4">
          <Link href="/" className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>{t.back}</span>
          </Link>
          <span className="text-center text-base font-medium">Yoko</span>
          <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            <button
              onClick={() => switchLang(defaultZhLang)}
              className={`px-1.5 py-0.5 rounded transition-colors ${lang === defaultZhLang ? "text-foreground bg-black/[0.04]" : "hover:text-foreground"}`}
            >
              {isWorld ? "简体" : "中文"}
            </button>
            {isWorld && (
              <>
                <span className="text-black/20">/</span>
                <button
                  onClick={() => switchLang("zh-Hant")}
                  className={`px-1.5 py-0.5 rounded transition-colors ${lang === "zh-Hant" ? "text-foreground bg-black/[0.04]" : "hover:text-foreground"}`}
                >
                  繁體
                </button>
              </>
            )}
            <span className="text-black/20">/</span>
            <button
              onClick={() => switchLang("en")}
              className={`px-1.5 py-0.5 rounded transition-colors ${lang === "en" ? "text-foreground bg-black/[0.04]" : "hover:text-foreground"}`}
            >
              EN
            </button>
          </div>
        </nav>
      </header>

      <div className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-20">
        <div className="text-center">
          <Image
            src="/author-yoko.jpg"
            alt="Yoko"
            width={160}
            height={160}
            className="w-36 h-36 md:w-40 md:h-40 rounded-full object-cover mx-auto mb-6"
            priority
          />
          <h1 className="text-2xl md:text-3xl font-medium tracking-[0.12em] mb-4">Yoko</h1>
          <div className="text-base md:text-lg text-foreground/60 leading-relaxed space-y-1">
            <p>{t.bio}</p>
            <p>{t.bioRole}</p>
            <p>{t.bioExplore}</p>
          </div>
        </div>

        <section className="mt-12">
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/[0.06] bg-neutral-50/60 p-5 md:p-6">
              <h3 className="text-sm font-medium tracking-[0.2em] text-foreground/45 uppercase mb-4 text-center">
                {t.social}
              </h3>
              <div className="grid grid-cols-3 gap-x-3 gap-y-4 md:gap-x-4 place-items-center">
                {socials.map(({ id, title, hex, path, href }) => {
                  const label = t.socialLabels[id]
                  const isLive = Boolean(href)
                  return (
                    <a
                      key={id}
                      href={href ?? "#"}
                      target={isLive ? "_blank" : undefined}
                      rel={isLive ? "noopener noreferrer" : undefined}
                      aria-disabled={isLive ? undefined : true}
                      aria-label={label}
                      title={label}
                      onClick={isLive ? undefined : (event) => event.preventDefault()}
                      className={`flex flex-col items-center gap-1 w-[4.5rem] ${
                        isLive
                          ? "text-foreground/70 hover:text-foreground transition-colors"
                          : "text-foreground/55 cursor-not-allowed"
                      }`}
                    >
                      <span
                        className="w-11 h-11 rounded-full border border-black/[0.08] bg-neutral-50 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <BrandIcon path={path} title={title} hex={hex} />
                      </span>
                      <span className="text-[11px] leading-tight">{label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Column-first flow on md+: left = apps + novels, right = games + illustrations. Mobile keeps DOM order. */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-2 md:grid-flow-col">
              <WorksCard title={t.apps}>
                {apps.map((app) => {
                  const name = appName(app.key)
                  const isLive = Boolean(app.href)
                  const caption = app.key === "foryou" ? t.inDev : name
                  const tileLabel = caption === name ? name : `${name}: ${caption}`
                  const body = (
                    <>
                      <Image
                        src={app.src}
                        alt={name}
                        width={72}
                        height={72}
                        className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-[14px] shadow-sm object-cover"
                      />
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs md:text-sm font-medium ${
                          isLive
                            ? "text-foreground/80 group-hover:text-foreground transition-colors"
                            : "text-foreground/80"
                        }`}
                      >
                        <span className="truncate max-w-[4.75rem] md:max-w-[5.25rem]">{caption}</span>
                        {isLive && <LinkArrow />}
                      </span>
                    </>
                  )
                  if (!isLive || !app.href) {
                    return (
                      <div key={app.key} className={worksTileClass} aria-label={tileLabel} title={tileLabel}>
                        {body}
                      </div>
                    )
                  }
                  return (
                    <a
                      key={app.key}
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group ${worksTileClass}`}
                    >
                      {body}
                    </a>
                  )
                })}
              </WorksCard>

              <WorksCard title={t.novels}>
                {novels.map((novel) => {
                  const name = novelName(novel.key)
                  return (
                    <a
                      key={novel.key}
                      href={novel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className={`group ${worksTileClass}`}
                    >
                      <Image
                        src={novel.src}
                        alt={name}
                        width={72}
                        height={72}
                        className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-[14px] shadow-sm object-cover"
                      />
                      <span className="inline-flex items-center gap-0.5 text-xs md:text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                        <span className="truncate max-w-[4.75rem] md:max-w-[5.25rem]">{name}</span>
                        <LinkArrow />
                      </span>
                    </a>
                  )
                })}
              </WorksCard>

              <WorksCard title={t.games}>
                {games.map((game) => (
                  <div key={game.key} className={worksTileClass} aria-label={`${t.games}: ${t.inDev}`} title={t.inDev}>
                    <span
                      className={`w-16 h-16 md:w-[72px] md:h-[72px] rounded-[14px] overflow-hidden flex items-center justify-center ${game.tileClass}`}
                      aria-hidden="true"
                    >
                      <Image src={game.src} alt="" width={72} height={72} className="w-full h-full object-contain" />
                    </span>
                    <span className="max-w-[4.75rem] md:max-w-[5.25rem] text-xs md:text-sm font-medium leading-tight text-foreground/55">
                      {t.inDev}
                    </span>
                  </div>
                ))}
              </WorksCard>

              <WorksCard title={t.illustrations}>
                {illustrations.map(({ id, src, tileClass, imageClass, href }) => {
                  const label = t.illustrationLabels[id]
                  return (
                    <a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className={`group ${worksTileClass}`}
                    >
                      <span
                        className={`w-16 h-16 md:w-[72px] md:h-[72px] rounded-[14px] shadow-sm overflow-hidden flex items-center justify-center ${tileClass}`}
                        aria-hidden="true"
                      >
                        <Image src={src} alt="" width={72} height={72} className={`w-full h-full ${imageClass}`} />
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-xs md:text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                        <span className="truncate max-w-[4.75rem] md:max-w-[5.25rem]">{label}</span>
                        <LinkArrow />
                      </span>
                    </a>
                  )
                })}
              </WorksCard>
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-black text-white/65">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-5">
          <p className="text-center text-[10px] md:text-xs">&copy; {footer.copyright}</p>
        </div>
      </footer>
    </main>
  )
}
