// カラーシステム
// --teal:       #0D9488  (ブランド主色 - 信頼感のある深緑青)
// --teal-dark:  #0F766E
// --teal-light: #F0FDFA
// --orange:     #EA580C  (CTA - エネルギー感)
// --orange-lt:  #FFF7ED
// --bg:         #FAFAF8  (温かみのあるオフホワイト)
// --text:       #111827
// --muted:      #6B7280

export default function Page() {
  return (
    <div className="min-h-screen font-sans" style={{ background: "#FAFAF8", color: "#111827" }}>

      {/* ── HEADER ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: "rgba(250,250,248,0.92)", backdropFilter: "blur(14px)", borderBottom: "1px solid #E5E7EB" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#0D9488" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
                <rect x="9" y="2" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
                <rect x="2" y="9" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
                <rect x="9" y="9" width="5" height="5" rx="1" fill="white" />
              </svg>
            </div>
            <span className="text-base font-bold tracking-[0.12em]" style={{ color: "#111827" }}>NEXORA</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: "#6B7280" }}>
            {(["About", "Services", "Works", "Process"] as const).map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition-colors duration-200 cursor-pointer hover:text-[#0D9488]"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="text-sm font-bold px-5 py-2.5 rounded-lg cursor-pointer transition-all duration-200 hover:opacity-90"
            style={{ background: "#EA580C", color: "white" }}
          >
            お問い合わせ
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-16" style={{ background: "#FAFAF8" }}>
        {/* 微細なチェッカーパターン — ドットグリッドより落ち着いた印象 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            opacity: 0.35,
          }}
        />
        {/* ティールのアクセントブロック（右上） */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "420px", height: "420px",
            top: "40px", right: "-80px",
            background: "#F0FDFA",
            borderRadius: "32px",
            transform: "rotate(12deg)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-0">
          {/* カテゴリバッジ */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
            style={{ background: "#F0FDFA", color: "#0D9488", border: "1.5px solid #99F6E4" }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <circle cx="5" cy="5" r="4" fill="#0D9488" />
            </svg>
            IT Consulting &amp; Digital Transformation
          </div>

          <div className="grid md:grid-cols-[3fr_2fr] gap-16 items-start">
            <div>
              <h1
                className="text-5xl md:text-[5.75rem] font-black leading-[1.02] tracking-tight mb-10"
                style={{ color: "#111827", letterSpacing: "-0.03em" }}
              >
                テクノロジーで、<br />
                ビジネスを<br />
                <span style={{ color: "#0D9488" }}>変革する。</span>
              </h1>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200 hover:opacity-90"
                  style={{ background: "#0D9488", color: "white" }}
                >
                  サービスを見る
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200"
                  style={{ background: "#FFF7ED", color: "#EA580C", border: "1.5px solid #FED7AA" }}
                >
                  無料相談を申し込む
                </a>
              </div>
            </div>

            <div className="pt-4 md:pt-16">
              <p className="text-base leading-relaxed mb-8" style={{ color: "#6B7280" }}>
                戦略立案からシステム開発・運用まで一気通貫。2010年の創業以来、
                120社以上のデジタル変革をリードしてきた実績をもとに、貴社の成長を加速します。
              </p>
              {/* 資格・認定 */}
              <div className="space-y-3">
                {[
                  { label: "ISO 27001認証取得", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
                  { label: "AWS Partner Network認定", icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
                  { label: "専任PMによる伴走支援", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#F0FDFA" }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={b.icon} stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium" style={{ color: "#374151" }}>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* チャート */}
          <div className="mt-16 -mx-6 md:-mx-10">
            <div style={{ borderTop: "1px solid #E5E7EB" }} />
            <svg
              viewBox="0 0 1200 280"
              className="w-full h-auto"
              aria-label="2010年から2024年の支援企業数推移グラフ"
            >
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D9488" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[50, 105, 160, 215].map((y) => (
                <line key={y} x1="80" y1={y} x2="1150" y2={y} stroke="#F3F4F6" strokeWidth="1" />
              ))}
              {[{ y: 53, l: "100" }, { y: 108, l: "75" }, { y: 163, l: "50" }, { y: 218, l: "25" }].map((i) => (
                <text key={i.y} x="68" y={i.y} textAnchor="end" fill="#9CA3AF" fontSize="11" fontFamily="system-ui">{i.l}</text>
              ))}
              <path
                d="M80,245 C128,245 177,225 225,225 C273,225 322,197 370,197 C418,197 467,163 515,163 C563,163 612,122 660,122 C708,122 757,86 805,86 C853,86 902,46 950,46 C998,46 1052,18 1100,18 L1100,260 L80,260 Z"
                fill="url(#areaFill)"
              />
              <path
                d="M80,245 C128,245 177,225 225,225 C273,225 322,197 370,197 C418,197 467,163 515,163 C563,163 612,122 660,122 C708,122 757,86 805,86 C853,86 902,46 950,46 C998,46 1052,18 1100,18"
                fill="none" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round"
              />
              {([[80, 245], [225, 225], [370, 197], [515, 163], [660, 122], [805, 86], [950, 46], [1100, 18]] as [number, number][]).map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="5" fill="white" stroke="#0D9488" strokeWidth="2.5" />
              ))}
              <line x1="805" y1="30" x2="805" y2="82" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="4,3" />
              <rect x="736" y="12" width="138" height="22" rx="6" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1" />
              <text x="805" y="27" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600" fontFamily="system-ui">DX加速期 (2020〜)</text>
              <text x="1116" y="16" fill="#0D9488" fontSize="17" fontWeight="800" fontFamily="system-ui">120社+</text>
              {([[80,"2010"],[225,"2012"],[370,"2014"],[515,"2016"],[660,"2018"],[805,"2020"],[950,"2022"],[1100,"2024"]] as [number,string][]).map(([x,y]) => (
                <text key={y} x={x} y="275" textAnchor="middle" fill="#9CA3AF" fontSize="11" fontFamily="system-ui">{y}</text>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section style={{ background: "white", borderTop: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: "120+", label: "支援企業数", sub: "2010年〜累計", color: "#0D9488" },
              { num: "98%", label: "顧客継続率", sub: "業界平均 72%", color: "#EA580C" },
              { num: "15年", label: "業界実績", sub: "2010年創業", color: "#0D9488" },
              { num: "50名+", label: "エンジニア在籍", sub: "平均経験8年", color: "#EA580C" },
            ].map((item, i) => (
              <div
                key={item.label}
                className="px-6 md:px-10 py-10"
                style={{ borderRight: i < 3 ? "1px solid #F3F4F6" : undefined }}
              >
                <div className="text-4xl md:text-5xl font-black mb-1.5" style={{ color: item.color, letterSpacing: "-0.03em" }}>
                  {item.num}
                </div>
                <div className="text-sm font-semibold mb-1" style={{ color: "#374151" }}>{item.label}</div>
                <div className="text-xs" style={{ color: "#9CA3AF" }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 対応業界 ── */}
      <section style={{ background: "#F0FDFA", borderBottom: "1px solid #CCFBF1" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <span className="text-xs font-bold tracking-widest uppercase mr-2" style={{ color: "#0D9488" }}>対応業界</span>
            {["製造業", "金融・保険", "医療・ヘルスケア", "小売・EC", "物流・運輸", "不動産", "IT・通信", "建設・設備"].map((name) => (
              <span
                key={name}
                className="text-sm font-semibold px-4 py-1.5 rounded-full"
                style={{ background: "white", color: "#0F766E", border: "1.5px solid #99F6E4" }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 md:py-36 px-6 md:px-10" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20 items-start mb-16">
            <div className="pt-1">
              <span
                className="inline-block text-xs font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded"
                style={{ background: "#F0FDFA", color: "#0D9488" }}
              >
                About
              </span>
            </div>
            <div>
              <h2
                className="text-4xl md:text-[3.25rem] font-black leading-tight mb-8"
                style={{ color: "#111827", letterSpacing: "-0.025em" }}
              >
                テクノロジーは手段であり、<br />
                目的は<span style={{ color: "#0D9488" }}>ビジネスの成果</span>だ。
              </h2>
              <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "#6B7280" }}>
                私たちは「最適解」を共に見つけるパートナーです。業界・規模を問わず、
                ビジネス課題の本質を捉えた上で技術を選択します。15年間で積み重ねた
                知見と実績が、確かなデジタル変革を可能にします。
              </p>
            </div>
          </div>

          {/* 専門領域リスト */}
          <div style={{ borderTop: "2px solid #F3F4F6" }}>
            {[
              {
                no: "01", title: "DX戦略策定",
                desc: "現状分析から中長期ロードマップの設計。経営戦略と連動したIT計画を策定します。",
                icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
              },
              {
                no: "02", title: "システム開発",
                desc: "要件定義・設計・開発・テスト・保守まで一貫対応。Web・モバイル・基幹システムを構築します。",
                icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
              },
              {
                no: "03", title: "クラウド移行",
                desc: "AWS/GCP/Azureを活用したインフラ最適化とコスト削減。ゼロダウンタイム移行を実現します。",
                icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
              },
              {
                no: "04", title: "データ活用",
                desc: "BI・AI導入でデータドリブン経営を支援。意思決定の精度と速度を高めます。",
                icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
              },
            ].map((item) => (
              <div
                key={item.no}
                className="flex items-center gap-5 md:gap-8 py-6 group cursor-default"
                style={{ borderBottom: "1px solid #F3F4F6" }}
              >
                <span className="text-xs font-black font-mono w-8 flex-shrink-0" style={{ color: "#D1D5DB" }}>{item.no}</span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-[#F0FDFA]"
                  style={{ background: "#F9FAFB", border: "1.5px solid #E5E7EB" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d={item.icon} stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl w-40 md:w-52 flex-shrink-0" style={{ color: "#111827" }}>{item.title}</h3>
                <p className="text-sm leading-relaxed flex-1 hidden md:block" style={{ color: "#6B7280" }}>{item.desc}</p>
                <svg
                  className="w-4 h-4 flex-shrink-0 ml-auto md:ml-0 transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: "#D1D5DB" }}
                  fill="none" viewBox="0 0 24 24" aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-28 md:py-36 px-6 md:px-10" style={{ background: "#F9FAFB" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20 items-start mb-16">
            <div className="pt-1">
              <span
                className="inline-block text-xs font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded"
                style={{ background: "#F0FDFA", color: "#0D9488" }}
              >
                Services
              </span>
            </div>
            <h2
              className="text-4xl md:text-[3.25rem] font-black leading-tight"
              style={{ color: "#111827", letterSpacing: "-0.025em" }}
            >
              3つの柱で、<br />DXを完成させる。
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                no: "01", title: "ITコンサルティング",
                desc: "経営戦略と連動したIT戦略の立案。現状診断から課題を明確化し、最適なデジタル変革ロードマップをご提案します。",
                tags: ["DX戦略", "IT診断", "ロードマップ"],
                kpi: "平均6ヶ月でROI実現",
                icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                accent: "#0D9488",
                bg: "#F0FDFA",
                border: "#CCFBF1",
              },
              {
                no: "02", title: "システム開発",
                desc: "要件定義からリリースまで一貫対応。Webアプリ・モバイルApp・基幹システムまで、幅広い実績をもとに構築します。",
                tags: ["Web開発", "モバイル開発", "API連携"],
                kpi: "95%+ のQCD達成率",
                icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
                accent: "#EA580C",
                bg: "#FFF7ED",
                border: "#FED7AA",
              },
              {
                no: "03", title: "運用・保守サポート",
                desc: "リリース後のシステムを安定稼働させるための監視・保守・改善を継続提供。長期的なパートナーとして伴走します。",
                tags: ["24h監視", "保守運用", "改善提案"],
                kpi: "99.9% の稼働率保証",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                accent: "#0D9488",
                bg: "#F0FDFA",
                border: "#CCFBF1",
              },
            ].map((s) => (
              <div
                key={s.no}
                className="rounded-2xl overflow-hidden bg-white group hover:-translate-y-1 transition-all duration-300 cursor-default"
                style={{ border: `1.5px solid ${s.border}`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              >
                {/* アクセントトップバー */}
                <div className="h-1" style={{ background: s.accent }} />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: s.bg }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={s.icon} stroke={s.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-black font-mono" style={{ color: "#E5E7EB" }}>{s.no}</span>
                  </div>
                  <h3 className="text-xl font-black mb-3" style={{ color: "#111827" }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "#6B7280" }}>{s.desc}</p>
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold mb-6"
                    style={{ color: s.accent, background: s.bg }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke={s.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {s.kpi}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{ background: "#F9FAFB", color: "#6B7280", border: "1px solid #E5E7EB" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKS ── */}
      <section id="works" className="py-28 md:py-36 px-6 md:px-10" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20 items-start mb-20">
            <div className="pt-1">
              <span
                className="inline-block text-xs font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded mb-5"
                style={{ background: "#F0FDFA", color: "#0D9488" }}
              >
                Works
              </span>
              <p className="text-sm font-medium leading-relaxed" style={{ color: "#9CA3AF" }}>
                120社以上の<br className="hidden md:block" />支援実績より抜粋
              </p>
            </div>
            <h2
              className="text-4xl md:text-[3.25rem] font-black leading-tight"
              style={{ color: "#111827", letterSpacing: "-0.025em" }}
            >
              数字が証明する、<br />確かな成果。
            </h2>
          </div>

          {/* フィーチャードケース */}
          <div
            className="rounded-2xl overflow-hidden grid md:grid-cols-[3fr_2fr] mb-5"
            style={{ border: "1.5px solid #CCFBF1", boxShadow: "0 4px 30px rgba(13,148,136,0.07)" }}
          >
            <div className="p-8 md:p-12 bg-white">
              <span
                className="inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-5"
                style={{ background: "#F0FDFA", color: "#0D9488", border: "1.5px solid #CCFBF1" }}
              >
                Featured — 製造業 · 2023
              </span>
              <p className="text-xs font-medium mb-5" style={{ color: "#9CA3AF" }}>大手自動車部品メーカー</p>
              <h3
                className="text-2xl md:text-3xl font-black leading-snug mb-5"
                style={{ color: "#111827", letterSpacing: "-0.02em" }}
              >
                基幹システム全面刷新で<br />
                <span style={{ color: "#0D9488" }}>リードタイム30%短縮</span>を達成
              </h3>
              <p className="text-sm leading-relaxed mb-8 max-w-lg" style={{ color: "#6B7280" }}>
                老朽化した基幹システムをモダンアーキテクチャへ移行。ERPカスタマイズと
                業務プロセス改革を同時並行で推進し、製造リードタイムの30%短縮と
                在庫コストの20%削減を同時に実現しました。
              </p>
              <div className="flex flex-wrap gap-2">
                {["システム移行", "ERPカスタマイズ"].map((t) => (
                  <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{ background: "#F0FDFA", color: "#0D9488", border: "1.5px solid #CCFBF1" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center gap-8" style={{ background: "#F0FDFA" }}>
              {[
                { value: "30%", label: "リードタイム短縮", color: "#0D9488" },
                { value: "20%", label: "在庫コスト削減", color: "#EA580C" },
                { value: "8ヶ月", label: "プロジェクト期間", color: "#0D9488" },
              ].map((m) => (
                <div key={m.label} className="pl-5" style={{ borderLeft: `4px solid ${m.color}` }}>
                  <div className="text-4xl md:text-5xl font-black" style={{ color: m.color, letterSpacing: "-0.03em" }}>
                    {m.value}
                  </div>
                  <div className="text-sm font-medium mt-1" style={{ color: "#6B7280" }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* サブケース */}
          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                industry: "小売・EC", company: "全国展開チェーン",
                title: "EC・実店舗統合でオムニチャネル化を実現",
                metric: "+42%", metricLabel: "売上増加", year: "2024",
                tags: ["EC構築", "在庫一元管理"],
                color: "#EA580C", bg: "#FFF7ED", border: "#FED7AA",
              },
              {
                industry: "医療・ヘルスケア", company: "医療法人グループ",
                title: "電子カルテ連携APIで診療効率を大幅改善",
                metric: "−65%", metricLabel: "処理時間削減", year: "2024",
                tags: ["API開発", "セキュリティ強化"],
                color: "#0D9488", bg: "#F0FDFA", border: "#CCFBF1",
              },
            ].map((w) => (
              <div
                key={w.title}
                className="rounded-2xl p-8 md:p-10 bg-white hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                style={{ border: `1.5px solid ${w.border}`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span
                      className="inline-block text-xs font-bold px-2.5 py-1 rounded mb-2"
                      style={{ color: w.color, background: w.bg }}
                    >
                      {w.industry} · {w.year}
                    </span>
                    <p className="text-xs font-medium" style={{ color: "#9CA3AF" }}>{w.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black" style={{ color: w.color, letterSpacing: "-0.02em" }}>{w.metric}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: "#9CA3AF" }}>{w.metricLabel}</div>
                  </div>
                </div>
                <h3 className="font-black text-lg leading-snug mb-5" style={{ color: "#111827" }}>{w.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-full"
                      style={{ color: w.color, background: w.bg, border: `1.5px solid ${w.border}` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" className="py-28 md:py-36 px-6 md:px-10" style={{ background: "#F9FAFB" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20 items-start mb-20">
            <div className="pt-1">
              <span
                className="inline-block text-xs font-black tracking-[0.3em] uppercase px-3 py-1.5 rounded"
                style={{ background: "#F0FDFA", color: "#0D9488" }}
              >
                Process
              </span>
            </div>
            <h2
              className="text-4xl md:text-[3.25rem] font-black leading-tight"
              style={{ color: "#111827", letterSpacing: "-0.025em" }}
            >
              初回相談から、<br />確かな成果へ。
            </h2>
          </div>

          <div className="relative">
            {/* コネクションライン */}
            <div
              className="hidden md:block absolute top-6 left-6 right-6 h-0.5"
              style={{ background: "#E5E7EB" }}
            />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
              {[
                { step: "01", title: "無料相談", desc: "課題・ゴール・予算をヒアリング。方向性を共に整理します。", duration: "〜2週間", active: true },
                { step: "02", title: "調査・提案", desc: "現状診断と競合分析をもとに、具体的な改善プランを提案します。", duration: "〜4週間", active: false },
                { step: "03", title: "設計・開発", desc: "アジャイル開発で早期にプロトタイプを確認。週次で進捗共有。", duration: "2〜6ヶ月", active: false },
                { step: "04", title: "運用・改善", desc: "リリース後も継続的にモニタリングと改善提案を行います。", duration: "継続", active: false },
              ].map((p) => (
                <div key={p.step} className="flex md:block items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 relative z-10"
                    style={{
                      background: p.active ? "#0D9488" : "white",
                      border: p.active ? "none" : "2px solid #E5E7EB",
                      boxShadow: p.active ? "0 4px 14px rgba(13,148,136,0.3)" : "none",
                    }}
                  >
                    <span
                      className="text-xs font-black font-mono"
                      style={{ color: p.active ? "white" : "#9CA3AF" }}
                    >
                      {p.step}
                    </span>
                  </div>
                  <div className="md:mt-8">
                    <h3 className="font-black text-lg mb-2" style={{ color: "#111827" }}>{p.title}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "#6B7280" }}>{p.desc}</p>
                    <span
                      className="text-xs font-bold font-mono px-3 py-1.5 rounded-lg"
                      style={{ color: p.active ? "#0D9488" : "#9CA3AF", background: p.active ? "#F0FDFA" : "#F9FAFB", border: `1.5px solid ${p.active ? "#CCFBF1" : "#E5E7EB"}` }}
                    >
                      {p.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 md:px-10" style={{ background: "white", borderTop: "1px solid #F3F4F6" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-widest uppercase text-center mb-12" style={{ color: "#9CA3AF" }}>
            お客様の声
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                quote: "単なる技術提案でなく、経営課題の本質から考えてくれる姿勢に信頼感を持てました。プロジェクト全体を通じて高品質な成果を出していただきました。",
                name: "田中 浩一", role: "製造業 IT部長",
                initial: "T", color: "#0D9488", bg: "#F0FDFA",
              },
              {
                quote: "毎週の進捗報告が的確で、常に安心感がありました。QCDを高いレベルで守っていただき、期待以上の成果が得られました。",
                name: "佐藤 美穂", role: "小売業 COO",
                initial: "S", color: "#EA580C", bg: "#FFF7ED",
              },
              {
                quote: "医療分野のセキュリティ要件にも精通しており、コンプライアンス対応力が際立っていました。引き続きパートナーとしてお願いしたい。",
                name: "山本 賢治", role: "医療法人 事務局長",
                initial: "Y", color: "#0D9488", bg: "#F0FDFA",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-8 cursor-default"
                style={{ border: "1.5px solid #F3F4F6", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              >
                {/* 星 */}
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#374151" }}>{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black"
                    style={{ background: t.bg, color: t.color }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: "#111827" }}>{t.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: "#9CA3AF" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="py-28 md:py-36 px-6 md:px-10 relative overflow-hidden" style={{ background: "#111827" }}>
        {/* 微細グリッド */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* ティールのアクセントブロック */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "500px", height: "500px",
            bottom: "-200px", right: "-100px",
            background: "#0D9488",
            borderRadius: "50%",
            opacity: 0.06,
          }}
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[3fr_2fr] gap-12 md:gap-20 items-center">
            <div>
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
                style={{ background: "rgba(13,148,136,0.15)", color: "#5EEAD4", border: "1.5px solid rgba(13,148,136,0.3)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                初回相談 無料
              </span>
              <h2
                className="text-5xl md:text-[4.5rem] font-black leading-tight mb-6"
                style={{ color: "white", letterSpacing: "-0.03em" }}
              >
                まずは、<br />
                <span style={{ color: "#2DD4BF" }}>話しましょう。</span>
              </h2>
              <p className="leading-relaxed max-w-lg" style={{ color: "#9CA3AF" }}>
                初回のご相談は無料です。貴社の課題や目標をお聞かせいただき、
                最適なアプローチをご提案いたします。まずはお気軽にご連絡ください。
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:info@nexora.co.jp"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200 hover:opacity-90"
                style={{ background: "#EA580C", color: "white", boxShadow: "0 8px 24px rgba(234,88,12,0.35)" }}
              >
                無料相談を申し込む
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="mailto:info@nexora.co.jp"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.06)", color: "#E5E7EB", border: "1.5px solid rgba(255,255,255,0.12)" }}
              >
                資料請求・詳しく話を聞く
              </a>
              <p className="text-xs text-center" style={{ color: "#4B5563" }}>
                平日 9:00〜18:00 対応 · 通常2営業日以内に返信
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6 md:px-10" style={{ background: "#0D1117", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#0D9488" }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
                <rect x="9" y="2" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
                <rect x="2" y="9" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
                <rect x="9" y="9" width="5" height="5" rx="1" fill="white" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-[0.12em]" style={{ color: "#6B7280" }}>NEXORA</span>
          </div>
          <nav className="flex items-center gap-6 text-xs font-medium" style={{ color: "#4B5563" }}>
            {["プライバシーポリシー", "利用規約", "会社概要"].map((item) => (
              <a key={item} href="#" className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">{item}</a>
            ))}
          </nav>
          <p className="text-xs" style={{ color: "#374151" }}>© 2026 Nexora Inc. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
