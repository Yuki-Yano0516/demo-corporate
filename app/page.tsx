export default function Page() {
  return (
    <div className="min-h-screen bg-white text-[#0f172a] font-sans">

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-bold tracking-widest text-[#0f172a]">NEXORA</span>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-500">
            <a href="#about" className="hover:text-[#0f172a] transition-colors">About</a>
            <a href="#services" className="hover:text-[#0f172a] transition-colors">Services</a>
            <a href="#works" className="hover:text-[#0f172a] transition-colors">Works</a>
            <a href="#contact" className="hover:text-[#0f172a] transition-colors">Contact</a>
          </nav>
          <a href="#contact" className="text-sm bg-[#0f172a] text-white px-5 py-2 rounded-full hover:bg-slate-700 transition-colors">
            お問い合わせ
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-[#0f172a] text-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-slate-400 mb-6 uppercase">IT Consulting &amp; Development</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-8">
            テクノロジーで、<br />
            <span className="text-blue-400">未来を拓く。</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-xl leading-relaxed mb-12">
            Nexoraは企業のデジタル変革を伴走支援するITコンサルティング会社です。
            戦略立案からシステム開発・運用まで、一気通貫でお任せください。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#services" className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-colors">
              サービスを見る
            </a>
            <a href="#contact" className="border border-slate-500 hover:border-white text-white px-8 py-3.5 rounded-full text-sm font-medium transition-colors">
              お問い合わせ
            </a>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-blue-500 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
          {[
            { num: "120+", label: "支援企業数" },
            { num: "98%", label: "顧客継続率" },
            { num: "15年", label: "業界実績" },
            { num: "50名+", label: "エンジニア在籍" },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-4xl font-bold mb-1">{item.num}</div>
              <div className="text-sm text-blue-100">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.3em] text-slate-400 mb-4 uppercase">About</p>
            <h2 className="text-4xl font-bold leading-snug mb-6">
              「最適解」を<br />共に見つける
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              私たちは「テクノロジーは手段である」という信念のもと、
              お客様のビジネス課題に真剣に向き合います。
              業界・規模を問わず、実績に裏付けられた知見で最適なソリューションを提供します。
            </p>
            <p className="text-slate-600 leading-relaxed">
              単なるシステム開発に留まらず、DX戦略の策定から人材育成まで、
              デジタル変革の全プロセスを支援します。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "DX戦略策定", desc: "現状分析から中長期ロードマップの設計まで" },
              { title: "システム開発", desc: "要件定義・設計・開発・テスト・保守まで一貫対応" },
              { title: "クラウド移行", desc: "AWS/GCP/Azureを活用したインフラ最適化" },
              { title: "データ活用", desc: "BI・AI導入でデータドリブン経営を実現" },
            ].map((item) => (
              <div key={item.title} className="bg-slate-50 rounded-2xl p-5">
                <div className="text-sm font-semibold mb-2">{item.title}</div>
                <div className="text-xs text-slate-500 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-slate-400 mb-4 uppercase text-center">Services</p>
          <h2 className="text-4xl font-bold text-center mb-16">提供サービス</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                no: "01",
                title: "ITコンサルティング",
                desc: "経営戦略と連動したIT戦略の立案。現状のIT環境を診断し、課題を明確化した上で、最適なデジタル変革ロードマップをご提案します。",
                tags: ["DX戦略", "IT診断", "ロードマップ策定"],
              },
              {
                no: "02",
                title: "システム開発",
                desc: "要件定義からリリースまで一貫対応。Webアプリ・スマートフォンアプリ・基幹システムなど、幅広い開発実績をもとに最適なシステムを構築します。",
                tags: ["Web開発", "モバイル開発", "API連携"],
              },
              {
                no: "03",
                title: "運用・保守サポート",
                desc: "リリース後のシステムを安定稼働させるための監視・保守・改善を継続提供。障害対応から機能追加まで、長期的なパートナーとして伴走します。",
                tags: ["24h監視", "保守運用", "パフォーマンス改善"],
              },
            ].map((s) => (
              <div key={s.no} className="bg-white rounded-2xl p-8 border border-slate-100">
                <div className="text-5xl font-bold text-slate-100 mb-4">{s.no}</div>
                <h3 className="text-lg font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 px-6 bg-[#0f172a] text-white text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-slate-400 mb-4 uppercase">Contact</p>
          <h2 className="text-4xl font-bold mb-6">まずはご相談ください</h2>
          <p className="text-slate-300 leading-relaxed mb-10">
            初回のご相談は無料です。貴社の課題や目標をお聞かせいただき、
            最適なアプローチをご提案いたします。
          </p>
          <a href="mailto:info@nexora.co.jp" className="inline-block bg-blue-500 hover:bg-blue-400 text-white px-10 py-4 rounded-full text-sm font-medium transition-colors">
            無料相談を申し込む
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080e1a] text-slate-500 py-8 px-6 text-center text-xs">
        <p>© 2026 Nexora Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
