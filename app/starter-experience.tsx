"use client";

import { useMemo, useState } from "react";

const programs = [
  { title: "Systems Leadership Lab", provider: "Northstar Institute", topic: "Leadership", format: "Cohort", summary: "Build decision systems for complex, cross-functional teams." },
  { title: "Applied AI for Operators", provider: "Forge Academy", topic: "Technology", format: "Online", summary: "Turn AI experiments into reliable operating workflows." },
  { title: "Community-Led Growth", provider: "Fieldwork School", topic: "Growth", format: "Hybrid", summary: "Design a member community that compounds trust and referrals." },
  { title: "Strategic Finance Sprint", provider: "Ledger House", topic: "Finance", format: "Intensive", summary: "Read the business clearly and make sharper capital decisions." },
  { title: "Product Discovery Studio", provider: "Common Thread", topic: "Technology", format: "Cohort", summary: "Validate high-value problems before committing a roadmap." },
  { title: "Executive Communication", provider: "Signal School", topic: "Leadership", format: "In person", summary: "Communicate hard decisions with clarity, context, and trust." },
];

const posts = [
  { initials: "MK", name: "Mara Kim", role: "Learning lead", body: "Has anyone built a practical rubric for comparing cohort programs beyond price and duration? I’m testing outcomes, peer quality, and implementation support." },
  { initials: "JL", name: "Jon Lewis", role: "Founder", body: "We just finished our first peer circle. The best change was giving every member a real operating challenge to bring—not a generic discussion topic." },
  { initials: "SP", name: "Sana Patel", role: "Product director", body: "Sharing my notes from Applied AI for Operators. The section on human review gates was worth the entire program." },
];

const members = [
  { initials: "AR", name: "Alex Rivera", role: "Operations", focus: "Scaling teams without adding unnecessary process." },
  { initials: "NO", name: "Nia Okafor", role: "People & Culture", focus: "Leadership development and internal mobility." },
  { initials: "TC", name: "Theo Chen", role: "Product", focus: "Applied AI, research systems, and product strategy." },
];

const features = [
  ["⌕", "Searchable catalog", "Programs, courses, providers, topics, formats, and flexible filters."],
  ["⇄", "Compare and save", "Shortlist opportunities and compare the details that actually matter."],
  ["◎", "Member profiles", "Create a trusted directory around roles, interests, and shared experience."],
  ["✦", "Community feed", "Posts, comments, reactions, resources, and peer-to-peer questions."],
  ["✓", "Moderation foundation", "Roles, reporting, visibility controls, and admin-ready data models."],
  ["↗", "Deployment ready", "Demo data by default and a Supabase-ready production schema when needed."],
];

export function StarterExperience() {
  const [view, setView] = useState<"catalog" | "community" | "members">("catalog");
  const [topic, setTopic] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const shownPrograms = useMemo(() => topic === "All" ? programs : programs.filter((p) => p.topic === topic), [topic]);

  const toggleSaved = (title: string) => {
    setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  };

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">O</span> OpenGuild</a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#features">Features</a><a href="#demo">Demo</a><a href="#launch">Launch guide</a>
        </nav>
        <a className="github-link" href="https://github.com/adamporsborg/community-learning-network-starter" target="_blank" rel="noreferrer">View on GitHub</a>
      </header>

      <section className="hero" id="top">
        <div>
          <span className="eyebrow">Open-source learning community starter</span>
          <h1>Turn a niche into a <span className="highlight">network.</span></h1>
          <p className="lede">A practical foundation for searchable programs, trusted member profiles, and a useful community—without rebuilding authentication, catalog structure, or social features from scratch.</p>
          <div className="hero-actions">
            <a className="primary" href="#demo">Explore the demo</a>
            <a className="secondary" href="#launch">Build yours in a day</a>
          </div>
          <div className="proof"><span>MIT licensed</span><span>Demo mode included</span><span>Supabase-ready schema</span></div>
        </div>
        <div className="preview-panel" aria-label="Product preview">
          <div className="app-window">
            <div className="window-bar"><span className="dot"/><span className="dot"/><span className="dot"/></div>
            <div className="app-body">
              <aside className="mini-sidebar"><span className="mini-nav active">⌕</span><span className="mini-nav">◎</span><span className="mini-nav">✦</span></aside>
              <div className="mini-main"><div className="mini-search">Search programs, topics, and providers…</div><div className="mini-grid">
                {programs.slice(0,4).map((program) => <div className="mini-card" key={program.title}><span className="mini-tag">{program.topic}</span><h3>{program.title}</h3><p>{program.provider} · {program.format}</p></div>)}
              </div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="section-head"><div><span className="eyebrow">Useful from day one</span><h2>The pieces most communities rebuild badly.</h2></div><p className="section-copy">Use the starter as a directory, association hub, alumni network, certification community, professional niche network, or curated learning marketplace.</p></div>
        <div className="feature-grid">{features.map(([icon,title,copy], index) => <article className="feature-card" key={title}><span className="feature-number">0{index+1}</span><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="section" id="demo">
        <div className="section-head"><div><span className="eyebrow">Interactive product slice</span><h2>See the core experience before you clone it.</h2></div><p className="section-copy">The public demo uses local sample content. Connect Supabase when you are ready for real accounts, data, moderation, and production email.</p></div>
        <div className="demo-shell">
          <aside className="demo-tabs"><h3>Workspace</h3>
            {(["catalog","community","members"] as const).map((item) => <button className={`tab-button ${view===item?"active":""}`} onClick={()=>setView(item)} key={item}>{item[0].toUpperCase()+item.slice(1)}</button>)}
          </aside>
          <div className="demo-main">
            {view === "catalog" && <><div className="demo-top"><h3>Learning catalog</h3><span className="counter">{saved.length} saved</span></div><div className="filters">{["All","Leadership","Technology","Growth","Finance"].map((item)=><button className={`filter ${topic===item?"active":""}`} onClick={()=>setTopic(item)} key={item}>{item}</button>)}</div><div className="catalog-grid">{shownPrograms.map((program)=><article className="program-card" key={program.title}><div className="program-meta"><span>{program.topic}</span><span>{program.format}</span></div><h4>{program.title}</h4><p>{program.summary}</p><button className={`save ${saved.includes(program.title)?"saved":""}`} onClick={()=>toggleSaved(program.title)}>{saved.includes(program.title)?"Saved ✓":"Save program"}</button></article>)}</div></>}
            {view === "community" && <><div className="demo-top"><h3>Community feed</h3><span className="counter">3 new posts</span></div><div className="feed" style={{marginTop:22}}>{posts.map((post)=><article className="post" key={post.name}><div className="post-head"><span className="avatar">{post.initials}</span><div><strong>{post.name}</strong><small>{post.role}</small></div></div><p>{post.body}</p><div className="post-actions">♡ 12 &nbsp; · &nbsp; 4 replies &nbsp; · &nbsp; Save</div></article>)}</div></>}
            {view === "members" && <><div className="demo-top"><h3>Member directory</h3><span className="counter">Verified profiles</span></div><div className="members" style={{marginTop:22}}>{members.map((member)=><article className="member" key={member.name}><span className="avatar">{member.initials}</span><strong>{member.name}</strong><small>{member.role}</small><p>{member.focus}</p></article>)}</div></>}
          </div>
        </div>
      </section>

      <section className="section" id="launch">
        <div className="section-head"><div><span className="eyebrow">One-day launch path</span><h2>Clone it. Name the niche. Ship the useful core.</h2></div><p className="section-copy">Start in demo mode, replace the sample content, then connect production services only when the product earns the need.</p></div>
        <div className="launch-grid">
          <article className="launch-card"><h3>From repository to working niche</h3><ol className="steps"><li>Clone the repository and install the pinned dependencies.</li><li>Update the brand tokens and starter content for your audience.</li><li>Use demo mode for a no-account prototype—or apply the included Supabase migration.</li><li>Configure authentication, transactional email, and approved redirect URLs.</li><li>Deploy, invite a controlled first cohort, and watch delivery and moderation signals.</li></ol></article>
          <article className="launch-card dark"><h3>Quick start</h3><pre className="code"><code>git clone https://github.com/adamporsborg/{"\n"}  community-learning-network-starter.git{"\n"}cd community-learning-network-starter{"\n"}npm install && npm run dev</code></pre><div className="callout"><strong>Production rule:</strong> never place a Supabase service-role key in the browser. Use publishable credentials client-side, RLS on exposed tables, and a verified transactional sender before opening signups at scale.</div></article>
        </div>
      </section>
      <footer className="footer"><div className="brand"><span className="brand-mark">O</span> OpenGuild</div><p>Built to help focused communities launch with less waste.</p></footer>
    </main>
  );
}
