import type { CSSProperties } from 'react';

type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

/* ============================================================
   NAVIGATION
   ============================================================ */
export function Nav() {
  return (
    <nav id="main-nav">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo" data-nav>
          <span className="nav-logo-mark">▣</span>
          <span className="nav-logo-text">LOVE DOG</span>
          <span className="nav-logo-sub">INTL.</span>
        </a>
        <ul className="nav-links">
          <li><a href="#worldview" data-nav>ARCHIVE</a></li>
          <li><a href="#dogma" data-nav>DOGMA</a></li>
          <li><a href="#creatures" data-nav>CREATURES</a></li>
          <li><a href="#classes" data-nav>CLASSES</a></li>
          <li><a href="#contracts" data-nav>CONTRACTS</a></li>
          <li><a href="#dna" data-nav>DNA</a></li>
          <li><a href="#soul" data-nav>SOUL</a></li>
          <li><a href="#kennel" data-nav>KENNEL</a></li>
        </ul>
        <div className="nav-status">
          <span className="nav-status-dot" />
          <span className="nav-status-text">SYS: ONLINE</span>
        </div>
      </div>
      <div className="nav-scanline" />
    </nav>
  );
}

/* ============================================================
   HERO
   ============================================================ */
export function Hero() {
  return (
    <section id="hero" className="section-hero">
      <div className="hero-grid-bg" />
      <div className="hero-content">
        <div className="hero-tag">
          <span className="hero-tag-bracket">&gt;</span> NODE 07 / SYSTEM ACTIVE / CLEARANCE: GUEST
          <span className="hero-tag-bracket">_</span>
        </div>
        <h1 className="hero-title" data-glitch="LOVE DOG INTERNATIONAL">
          <span className="hero-title-line">LOVE DOG</span>
          <span className="hero-title-line hero-title-line-2">INTERNATIONAL</span>
        </h1>
        <div className="hero-subtitle">
          <p className="hero-sub-en">UNDERGROUND CREATURE MANAGEMENT SYSTEM</p>
          <p className="hero-sub-cn">地下生物管理系统</p>
        </div>
        <div className="hero-year">1999</div>
        <div className="hero-desc">
          <p>&gt; CREATURE DATABASE: ONLINE</p>
          <p className="hero-desc-en">&gt; RECORDS: 48,291 / CORRUPTED: 37% / SYSTEM: UNSTABLE</p>
        </div>
        <div className="hero-cta-group">
          <a href="#creatures" className="btn-primary" data-nav>
            <span className="btn-text">OPEN DATABASE</span>
            <span className="btn-sub">&gt; ACCESS CREATURES</span>
          </a>
          <a href="#contracts" className="btn-secondary" data-nav>
            <span className="btn-text">VIEW MISSIONS</span>
            <span className="btn-sub">&gt; OPEN CONTRACT BOARD</span>
          </a>
          <button className="btn-secondary" id="hero-register-btn">
            <span className="btn-text">REGISTER</span>
            <span className="btn-sub">&gt; BECOME A CREATURE</span>
          </button>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>SCROLL TO ACCESS</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

/* ============================================================
   WORLD VIEW
   ============================================================ */
export function WorldView() {
  return (
    <section id="worldview" className="section-worldview">
      <div className="section-header">
        <span className="section-num">// 001</span>
        <h2 className="section-title">SYSTEM LOG</h2>
        <span className="section-cn">系统日志</span>
      </div>

      <div className="worldview-content">
        <div className="worldview-narrative">
          <div className="wv-year-marker">
            <span className="wv-year">1999</span>
            <div className="wv-year-line" />
          </div>

          <div className="wv-text-block" data-reveal>
            <p className="wv-lead">&gt; LOG_ENTRY: 1999.03.15</p>
            <p className="wv-lead-en">&gt; NODE ESTABLISHED. LD.INTL ONLINE.</p>
          </div>

          <div className="wv-text-block" data-reveal>
            <p>&gt; 2035.01.01 — CAREER SYSTEM: OFFLINE</p>
            <p className="wv-text-en">&gt; CREDENTIAL DATABASE: CORRUPTED // CLASSIFICATION PROTOCOL: FAILED</p>
          </div>

          <div className="wv-creatures-list" data-reveal>
            <div className="wv-creature-type"><span className="wv-ct-icon">▲</span><span className="wv-ct-text">独立艺术家 / Independent Artists</span></div>
            <div className="wv-creature-type"><span className="wv-ct-icon">◆</span><span className="wv-ct-text">AI创作者 / AI Creators</span></div>
            <div className="wv-creature-type"><span className="wv-ct-icon">●</span><span className="wv-ct-text">地下音乐人 / Underground Musicians</span></div>
            <div className="wv-creature-type"><span className="wv-ct-icon">■</span><span className="wv-ct-text">游戏开发者 / Game Developers</span></div>
            <div className="wv-creature-type"><span className="wv-ct-icon">✦</span><span className="wv-ct-text">另类设计师 / Alternative Designers</span></div>
          </div>

          <div className="wv-text-block wv-conclusion" data-reveal>
            <p className="wv-lead">&gt; UNCLASSIFIED ENTITIES DETECTED:</p>
            <p className="wv-lead-en">&gt; SCANNING... 48,291 CREATURES FOUND</p>
          </div>
        </div>

        <div className="wv-manifesto" data-reveal>
          <div className="manifesto-header">
            <span className="manifesto-stamp">CLASSIFIED</span>
            <span className="manifesto-id">DOC-LD-001</span>
          </div>
          <div className="manifesto-body">
            <p className="manifesto-quote">&gt; CLASSIFICATION PROTOCOL: FAILED</p>
            <p className="manifesto-quote-en">&gt; STANDARD ANSWERS: REJECTED</p>
            <p className="manifesto-quote manifesto-quote-final">&gt; WRONG ANSWERS: ARCHIVED</p>
            <p className="manifesto-quote-en manifesto-quote-final-en">&gt; UNCLASSIFIED ENTITIES: ACCEPTED</p>
          </div>
          <div className="manifesto-footer">
            <span>— LD.FOUNDATION</span>
            <span className="manifesto-seal">⚑ SEALED</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CREATURE FILES
   ============================================================ */
const creatures = [
  { id: 'LD-039281', glyph: '⚙', name: 'KEMA', species: 'Industrial Designer', origin: 'China', cls: 'Mechanical Dreamer', threat: 'Creative', status: 'Searching', blood: '247' },
  { id: 'LD-071604', glyph: '🦇', name: 'NOCTURNE', species: 'Sound Architect', origin: 'Germany', cls: 'Night Producer', threat: 'Volatile', status: 'On Mission', blood: '1,892' },
  { id: 'LD-020557', glyph: '🧬', name: 'VOID-7', species: 'AI Whisperer', origin: 'Unknown', cls: 'Digital Alchemist', threat: 'Extreme', status: 'Dormant', blood: '5,104' },
  { id: 'LD-054830', glyph: '🩸', name: 'SCARLET', species: 'Visual Predator', origin: 'Japan', cls: 'Blood Artist', threat: 'Creative', status: 'Searching', blood: '893' },
];

const statusClass: Record<string, string> = {
  Searching: 'status-searching',
  'On Mission': 'status-active',
  Dormant: 'status-dormant',
};

export function CreatureFiles() {
  return (
    <section id="creatures" className="section-creatures">
      <div className="section-header">
        <span className="section-num">// 002</span>
        <h2 className="section-title">CREATURE FILES</h2>
        <span className="section-cn">生物档案</span>
      </div>

      <div className="creatures-intro" data-reveal>
        <p>&gt; CREATURE DATABASE — ACCESS GRANTED</p>
        <p className="creatures-intro-en">&gt; 4 FILES DISPLAYED / 48,287 FILES HIDDEN / CLEARANCE: GUEST</p>
      </div>

      <div className="creatures-grid">
        {creatures.map((c) => (
          <div className="creature-card" data-reveal data-creature key={c.id}>
            <div className="creature-card-header">
              <span className="cc-label">CREATURE ID</span>
              <span className="cc-id">{c.id}</span>
            </div>
            <div className="creature-card-body">
              <div className="cc-portrait">
                <div className="cc-portrait-glyph">{c.glyph}</div>
                <div className="cc-portrait-scan" />
              </div>
              <div className="cc-info">
                <div className="cc-row"><span className="cc-key">NAME</span><span className="cc-val">{c.name}</span></div>
                <div className="cc-row"><span className="cc-key">SPECIES</span><span className="cc-val">{c.species}</span></div>
                <div className="cc-row"><span className="cc-key">ORIGIN</span><span className="cc-val">{c.origin}</span></div>
                <div className="cc-row"><span className="cc-key">CLASS</span><span className="cc-val cc-val-class">{c.cls}</span></div>
                <div className="cc-row"><span className="cc-key">THREAT LEVEL</span><span className="cc-val cc-val-threat">{c.threat}</span></div>
                <div className="cc-row"><span className="cc-key">STATUS</span><span className="cc-val cc-val-status"><span className={`status-dot ${statusClass[c.status]}`} />{c.status}</span></div>
              </div>
            </div>
            <div className="creature-card-footer">
              <button className="cc-btn">OBSERVE →</button>
              <span className="cc-blood">BLOOD ACCEPTED: {c.blood}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   DOGMA 100
   ============================================================ */
export function Dogma() {
  return (
    <section id="dogma" className="section-dogma">
      <div className="section-header">
        <span className="section-num">// 003</span>
        <h2 className="section-title">DOGMA 100</h2>
        <span className="section-cn">文化档案</span>
      </div>

      <div className="dogma-intro" data-reveal>
        <p className="dogma-tagline">CULTURE ARCHIVE // PROTOCOL 100</p>
        <p>&gt; 400 FILES RECOVERED FROM CORRUPTED SECTOR</p>
        <p className="dogma-intro-en">&gt; BOOKS: 100 / MUSIC: 100 / FILMS: 100 / RITUALS: 100 / STATUS: PARTIALLY RECOVERED</p>
      </div>

      <div className="dogma-dashboard" data-reveal>
        <div className="dd-overall">
          <div className="dd-overall-circle">
            <svg viewBox="0 0 120 120" className="dd-progress-ring">
              <circle className="dd-ring-bg" cx="60" cy="60" r="52" />
              <circle className="dd-ring-fill" id="dd-ring" cx="60" cy="60" r="52" />
            </svg>
            <div className="dd-overall-text">
              <span className="dd-overall-num" id="dd-total">0</span>
              <span className="dd-overall-label">/ 400</span>
              <span className="dd-overall-sub">RITUALS COMPLETE</span>
            </div>
          </div>
        </div>
        <div className="dd-categories">
          {[
            { k: 'books', g: '📚', n: 'BOOKS', l: '知识血统 / Knowledge Bloodline' },
            { k: 'music', g: '🎵', n: 'MUSIC', l: '灵魂频率 / Soul Frequency' },
            { k: 'movies', g: '🎬', n: 'MOVIES', l: '视觉记忆 / Visual Memory' },
            { k: 'experiences', g: '🩸', n: 'EXPERIENCES', l: '人生仪式 / Life Rituals' },
          ].map((c) => (
            <div className="dd-cat" data-cat={c.k} key={c.k}>
              <div className="dd-cat-header">
                <span className="dd-cat-glyph">{c.g}</span>
                <span className="dd-cat-name">{c.n}</span>
              </div>
              <div className="dd-cat-bar"><div className="dd-cat-fill" id={`dd-fill-${c.k}`} /></div>
              <div className="dd-cat-stats">
                <span className="dd-cat-num" id={`dd-num-${c.k}`}>0</span>
                <span className="dd-cat-total">/ 100</span>
              </div>
              <span className="dd-cat-label">{c.l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dogma-tabs" data-reveal>
        {[
          { k: 'books', g: '📚', n: 'BOOKS' },
          { k: 'music', g: '🎵', n: 'MUSIC' },
          { k: 'movies', g: '🎬', n: 'MOVIES' },
          { k: 'experiences', g: '🩸', n: 'EXPERIENCES' },
        ].map((t, i) => (
          <button className={`dogma-tab${i === 0 ? ' active' : ''}`} data-tab={t.k} key={t.k}>
            <span className="dt-glyph">{t.g}</span>
            <span className="dt-name">{t.n}</span>
            <span className="dt-count" id={`tab-count-${t.k}`}>0/100</span>
          </button>
        ))}
      </div>

      <div className="dogma-panel active" id="panel-books" data-reveal>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🦇</span> GOTHIC LITERATURE <span className="dsc-cn">哥特血统</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="b1"><div className="di-check">☑</div><div className="di-content"><div className="di-name">德古拉 <span className="di-en">Dracula</span></div><div className="di-author">Bram Stoker</div></div><div className="di-num">001</div></div>
            <div className="dogma-item" data-id="b2"><div className="di-check">☑</div><div className="di-content"><div className="di-name">弗兰肯斯坦 <span className="di-en">Frankenstein</span></div><div className="di-author">Mary Shelley</div></div><div className="di-num">002</div></div>
            <div className="dogma-item" data-id="b3"><div className="di-check">☑</div><div className="di-content"><div className="di-name">道林·格雷的画像 <span className="di-en">The Picture of Dorian Gray</span></div><div className="di-author">Oscar Wilde</div></div><div className="di-num">003</div></div>
            <div className="dogma-item" data-id="b4"><div className="di-check">☑</div><div className="di-content"><div className="di-name">呼啸山庄 <span className="di-en">Wuthering Heights</span></div><div className="di-author">Emily Brontë</div></div><div className="di-num">004</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🧠</span> SUBCULTURE THEORY <span className="dsc-cn">反文化理论</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="b5"><div className="di-check">☑</div><div className="di-content"><div className="di-name">亚文化：风格的意义 <span className="di-en">Subculture: The Meaning of Style</span></div><div className="di-author">Dick Hebdige</div></div><div className="di-num">005</div></div>
            <div className="dogma-item" data-id="b6"><div className="di-check">☑</div><div className="di-content"><div className="di-name">景观社会 <span className="di-en">The Society of the Spectacle</span></div><div className="di-author">Guy Debord</div></div><div className="di-num">006</div></div>
            <div className="dogma-item" data-id="b7"><div className="di-check">☑</div><div className="di-content"><div className="di-name">规训与惩罚 <span className="di-en">Discipline and Punish</span></div><div className="di-author">Michel Foucault</div></div><div className="di-num">007</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🕯</span> DARK PHILOSOPHY <span className="dsc-cn">黑暗哲学</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="b8"><div className="di-check">☑</div><div className="di-content"><div className="di-name">存在主义是一种人道主义 <span className="di-en">Existentialism is a Humanism</span></div><div className="di-author">Jean-Paul Sartre</div></div><div className="di-num">008</div></div>
            <div className="dogma-item" data-id="b9"><div className="di-check">☑</div><div className="di-content"><div className="di-name">查拉图斯特拉如是说 <span className="di-en">Thus Spoke Zarathustra</span></div><div className="di-author">Friedrich Nietzsche</div></div><div className="di-num">009</div></div>
            <div className="dogma-item" data-id="b10"><div className="di-check">☑</div><div className="di-content"><div className="di-name">局外人 <span className="di-en">The Stranger</span></div><div className="di-author">Albert Camus</div></div><div className="di-num">010</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">👁</span> SCI-FI / DYSTOPIA <span className="dsc-cn">科幻/反乌托邦</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="b11"><div className="di-check">☑</div><div className="di-content"><div className="di-name">1984</div><div className="di-author">George Orwell</div></div><div className="di-num">011</div></div>
            <div className="dogma-item" data-id="b12"><div className="di-check">☑</div><div className="di-content"><div className="di-name">美丽新世界 <span className="di-en">Brave New World</span></div><div className="di-author">Aldous Huxley</div></div><div className="di-num">012</div></div>
            <div className="dogma-item" data-id="b13"><div className="di-check">☑</div><div className="di-content"><div className="di-name">神经漫游者 <span className="di-en">Neuromancer</span></div><div className="di-author">William Gibson</div></div><div className="di-num">013</div></div>
            <div className="dogma-item" data-id="b14"><div className="di-check">☑</div><div className="di-content"><div className="di-name">仿生人会梦见电子羊吗 <span className="di-en">Do Androids Dream of Electric Sheep?</span></div><div className="di-author">Philip K. Dick</div></div><div className="di-num">014</div></div>
          </div>
        </div>
      </div>

      <div className="dogma-panel" id="panel-music">
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🦇</span> GOTH / DARKWAVE <span className="dsc-cn">哥特/暗潮</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="m1"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Bela Lugosi&apos;s Dead</div><div className="di-author">Bauhaus — 哥特音乐起源</div></div><div className="di-num">001</div></div>
            <div className="dogma-item" data-id="m2"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Floodland</div><div className="di-author">The Sisters of Mercy</div></div><div className="di-num">002</div></div>
            <div className="dogma-item" data-id="m3"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Unknown Pleasures</div><div className="di-author">Joy Division</div></div><div className="di-num">003</div></div>
            <div className="dogma-item" data-id="m4"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Juju</div><div className="di-author">Siouxsie and the Banshees</div></div><div className="di-num">004</div></div>
            <div className="dogma-item" data-id="m5"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Disintegration</div><div className="di-author">The Cure</div></div><div className="di-num">005</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">⚙</span> INDUSTRIAL <span className="dsc-cn">机械血统</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="m6"><div className="di-check">☑</div><div className="di-content"><div className="di-name">The Downward Spiral</div><div className="di-author">Nine Inch Nails</div></div><div className="di-num">006</div></div>
            <div className="dogma-item" data-id="m7"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Psalm 69</div><div className="di-author">Ministry</div></div><div className="di-num">007</div></div>
            <div className="dogma-item" data-id="m8"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Too Dark Park</div><div className="di-author">Skinny Puppy</div></div><div className="di-num">008</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🖤</span> ALTERNATIVE <span className="dsc-cn">另类</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="m9"><div className="di-check">☑</div><div className="di-content"><div className="di-name">OK Computer</div><div className="di-author">Radiohead</div></div><div className="di-num">009</div></div>
            <div className="dogma-item" data-id="m10"><div className="di-check">☑</div><div className="di-content"><div className="di-name">In Utero</div><div className="di-author">Nirvana</div></div><div className="di-num">010</div></div>
            <div className="dogma-item" data-id="m11"><div className="di-check">☑</div><div className="di-content"><div className="di-name">Violator</div><div className="di-author">Depeche Mode</div></div><div className="di-num">011</div></div>
          </div>
        </div>
      </div>

      <div className="dogma-panel" id="panel-movies">
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🩸</span> HORROR ARCHIVE <span className="dsc-cn">恐怖片档案</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="v1"><div className="di-check">☑</div><div className="di-content"><div className="di-name">闪灵 <span className="di-en">The Shining</span></div><div className="di-author">Stanley Kubrick · 1980</div></div><div className="di-num">001</div></div>
            <div className="dogma-item" data-id="v2"><div className="di-check">☑</div><div className="di-content"><div className="di-name">异形 <span className="di-en">Alien</span></div><div className="di-author">Ridley Scott · 1979</div></div><div className="di-num">002</div></div>
            <div className="dogma-item" data-id="v3"><div className="di-check">☑</div><div className="di-content"><div className="di-name">驱魔人 <span className="di-en">The Exorcist</span></div><div className="di-author">William Friedkin · 1973</div></div><div className="di-num">003</div></div>
            <div className="dogma-item" data-id="v4"><div className="di-check">☑</div><div className="di-content"><div className="di-name">遗传厄运 <span className="di-en">Hereditary</span></div><div className="di-author">Ari Aster · 2018</div></div><div className="di-num">004</div></div>
            <div className="dogma-item" data-id="v5"><div className="di-check">☑</div><div className="di-content"><div className="di-name">仲夏魇 <span className="di-en">Midsommar</span></div><div className="di-author">Ari Aster · 2019</div></div><div className="di-num">005</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🦇</span> GOTHIC CINEMA <span className="dsc-cn">哥特电影</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="v6"><div className="di-check">☑</div><div className="di-content"><div className="di-name">乌鸦 <span className="di-en">The Crow</span></div><div className="di-author">Alex Proyas · 1994</div></div><div className="di-num">006</div></div>
            <div className="dogma-item" data-id="v7"><div className="di-check">☑</div><div className="di-content"><div className="di-name">剪刀手爱德华 <span className="di-en">Edward Scissorhands</span></div><div className="di-author">Tim Burton · 1990</div></div><div className="di-num">007</div></div>
            <div className="dogma-item" data-id="v8"><div className="di-check">☑</div><div className="di-content"><div className="di-name">夜访吸血鬼 <span className="di-en">Interview with the Vampire</span></div><div className="di-author">Neil Jordan · 1994</div></div><div className="di-num">008</div></div>
            <div className="dogma-item" data-id="v9"><div className="di-check">☑</div><div className="di-content"><div className="di-name">吸血鬼诺斯费拉图 <span className="di-en">Nosferatu</span></div><div className="di-author">F.W. Murnau · 1922</div></div><div className="di-num">009</div></div>
            <div className="dogma-item" data-id="v10"><div className="di-check">☑</div><div className="di-content"><div className="di-name">圣鹿之死 <span className="di-en">The Killing of a Sacred Deer</span></div><div className="di-author">Yorgos Lanthimos · 2017</div></div><div className="di-num">010</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🧬</span> CULT FILM <span className="dsc-cn">邪典电影</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="v11"><div className="di-check">☑</div><div className="di-content"><div className="di-name">搏击俱乐部 <span className="di-en">Fight Club</span></div><div className="di-author">David Fincher · 1999</div></div><div className="di-num">011</div></div>
            <div className="dogma-item" data-id="v12"><div className="di-check">☑</div><div className="di-content"><div className="di-name">发条橙 <span className="di-en">A Clockwork Orange</span></div><div className="di-author">Stanley Kubrick · 1971</div></div><div className="di-num">012</div></div>
            <div className="dogma-item" data-id="v13"><div className="di-check">☑</div><div className="di-content"><div className="di-name">猜火车 <span className="di-en">Trainspotting</span></div><div className="di-author">Danny Boyle · 1996</div></div><div className="di-num">013</div></div>
            <div className="dogma-item" data-id="v14"><div className="di-check">☑</div><div className="di-content"><div className="di-name">低俗小说 <span className="di-en">Pulp Fiction</span></div><div className="di-author">Quentin Tarantino · 1994</div></div><div className="di-num">014</div></div>
            <div className="dogma-item" data-id="v15"><div className="di-check">☑</div><div className="di-content"><div className="di-name">穆赫兰道 <span className="di-en">Mulholland Drive</span></div><div className="di-author">David Lynch · 2001</div></div><div className="di-num">015</div></div>
          </div>
        </div>
      </div>

      <div className="dogma-panel" id="panel-experiences">
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🌲</span> NATURE EXPLORATION <span className="dsc-cn">自然探索</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="e1"><div className="di-check">☑</div><div className="di-content"><div className="di-name">凌晨三点独自走路听完整张专辑</div><div className="di-author">Walk alone at 3AM, listen to a full album</div></div><div className="di-num">001</div></div>
            <div className="dogma-item" data-id="e2"><div className="di-check">☑</div><div className="di-content"><div className="di-name">去废弃建筑外观察</div><div className="di-author">Observe an abandoned building from outside</div></div><div className="di-num">002</div></div>
            <div className="dogma-item" data-id="e3"><div className="di-check">☑</div><div className="di-content"><div className="di-name">拍一卷黑白胶片</div><div className="di-author">Shoot a roll of black &amp; white film</div></div><div className="di-num">003</div></div>
            <div className="dogma-item" data-id="e4"><div className="di-check">☑</div><div className="di-content"><div className="di-name">看一次日出</div><div className="di-author">Watch a sunrise in complete silence</div></div><div className="di-num">004</div></div>
            <div className="dogma-item" data-id="e5"><div className="di-check">☑</div><div className="di-content"><div className="di-name">一个人旅行</div><div className="di-author">Travel somewhere alone, no plan</div></div><div className="di-num">005</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🎨</span> CREATOR TASKS <span className="dsc-cn">创造者任务</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="e6"><div className="di-check">☑</div><div className="di-content"><div className="di-name">做一个自己的Logo</div><div className="di-author">Design your own personal logo</div></div><div className="di-num">006</div></div>
            <div className="dogma-item" data-id="e7"><div className="di-check">☑</div><div className="di-content"><div className="di-name">设计一件衣服</div><div className="di-author">Design a piece of clothing</div></div><div className="di-num">007</div></div>
            <div className="dogma-item" data-id="e8"><div className="di-check">☑</div><div className="di-content"><div className="di-name">写一本私人日记</div><div className="di-author">Keep a private journal for 30 days</div></div><div className="di-num">008</div></div>
            <div className="dogma-item" data-id="e9"><div className="di-check">☑</div><div className="di-content"><div className="di-name">制作一个短片</div><div className="di-author">Make a short film, any length</div></div><div className="di-num">009</div></div>
            <div className="dogma-item" data-id="e10"><div className="di-check">☑</div><div className="di-content"><div className="di-name">发布一个没人理解的作品</div><div className="di-author">Release something nobody understands</div></div><div className="di-num">010</div></div>
          </div>
        </div>
        <div className="dogma-subcategory">
          <h4 className="dsc-title"><span className="dsc-glyph">🩸</span> DARK AESTHETIC TASKS <span className="dsc-cn">黑暗美学任务</span></h4>
          <div className="dogma-items">
            <div className="dogma-item" data-id="e11"><div className="di-check">☑</div><div className="di-content"><div className="di-name">看100部恐怖电影</div><div className="di-author">Watch 100 horror films</div></div><div className="di-num">011</div></div>
            <div className="dogma-item" data-id="e12"><div className="di-check">☑</div><div className="di-content"><div className="di-name">收藏一个奇怪物件</div><div className="di-author">Collect a strange object that speaks to you</div></div><div className="di-num">012</div></div>
            <div className="dogma-item" data-id="e13"><div className="di-check">☑</div><div className="di-content"><div className="di-name">去地下Livehouse</div><div className="di-author">Attend an underground livehouse show</div></div><div className="di-num">013</div></div>
            <div className="dogma-item" data-id="e14"><div className="di-check">☑</div><div className="di-content"><div className="di-name">听一次实验音乐现场</div><div className="di-author">Experience an experimental music performance</div></div><div className="di-num">014</div></div>
            <div className="dogma-item" data-id="e15"><div className="di-check">☑</div><div className="di-content"><div className="di-name">参观墓园建筑艺术</div><div className="di-author">Study the architecture of a cemetery</div></div><div className="di-num">015</div></div>
          </div>
        </div>
      </div>

      <div className="dogma-dna" id="dogma-dna-section" data-reveal>
        <div className="dna-section-header">
          <span className="dna-section-glyph">🧬</span>
          <h3 className="dna-section-title">CULTURE_DNA.exe</h3>
          <span className="dna-section-sub">文化基因分析程序</span>
        </div>
        <p className="dogma-dna-desc">&gt; CULTURE_DNA.exe — RUN ANALYSIS ON COMPLETED RITUALS</p>
        <p className="dogma-dna-desc-en">&gt; OUTPUT: ARCHETYPE CLASSIFICATION + NEXT FILE RECOMMENDATION</p>
        <button className="dogma-dna-btn" id="dogma-analyze-btn">
          <span className="dda-text">RUN CULTURE_DNA.exe</span>
          <span className="dda-sub">运行分析程序</span>
        </button>
        <div className="dogma-dna-result hidden" id="dogma-dna-result">
          <div className="ddr-header">
            <span className="ddr-label">&gt; CULTURE_DNA RESULT</span>
            <span className="ddr-date" id="ddr-date">SCAN: 2026.07.29</span>
          </div>
          <div className="ddr-archetype">
            <div className="ddr-archetype-label">&gt; ARCHETYPE MATCHED</div>
            <div className="ddr-archetype-name" id="ddr-archetype">THE INDUSTRIAL ROMANTIC</div>
            <div className="ddr-archetype-cn" id="ddr-archetype-cn">工业浪漫主义者</div>
          </div>
          <div className="ddr-traits" id="ddr-traits" />
          <div className="ddr-recommendations">
            <div className="ddr-rec-label">&gt; NEXT FILES — RECOMMENDED</div>
            <div className="ddr-rec-list" id="ddr-recs" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SPECIES CLASSIFICATION
   ============================================================ */
export function SpeciesClasses() {
  const classes = [
    { g: '🩸', n: 'THE BLOOD ARTIST', cn: '血液艺术家', d: '> VISUAL / PAINTING / PHOTOGRAPHY', t: ['Visual', 'Painting', 'Photography'] },
    { g: '⚙', n: 'THE MACHINE WITCH', cn: '机械女巫', d: '> HARDWARE / ROBOTICS / ENGINEERING', t: ['Hardware', 'Robotics', 'Engineering'] },
    { g: '🦇', n: 'THE NIGHT PRODUCER', cn: '夜行制造者', d: '> MUSIC / VIDEO / CULTURE', t: ['Music', 'Video', 'Culture'] },
    { g: '🧬', n: 'THE DIGITAL ALCHEMIST', cn: '数字炼金术士', d: '> AI / CODE / GENERATIVE ART', t: ['AI', 'Code', 'Generative Art'] },
    { g: '🕯', n: 'THE STORY NECROMANCER', cn: '故事亡灵法师', d: '> FILM / FICTION / WORLDBUILDING', t: ['Film', 'Fiction', 'Worldbuilding'] },
  ];
  return (
    <section id="classes" className="section-classes">
      <div className="section-header">
        <span className="section-num">// 004</span>
        <h2 className="section-title">SPECIES CLASSIFICATION</h2>
        <span className="section-cn">人格分类</span>
      </div>
      <div className="classes-intro" data-reveal>
        <p>&gt; SPECIES CLASSIFICATION DATABASE</p>
        <p className="classes-intro-en">&gt; 5 ARCHETYPES INDEXED / ASSIGNMENT: AUTOMATIC ON REGISTRATION</p>
      </div>
      <div className="classes-grid">
        {classes.map((c) => (
          <div className="class-card" data-reveal key={c.n}>
            <div className="class-card-glyph">{c.g}</div>
            <div className="class-card-name">{c.n}</div>
            <div className="class-card-cn">{c.cn}</div>
            <div className="class-card-desc">{c.d}</div>
            <div className="class-card-tags">
              {c.t.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CONTRACT MARKET
   ============================================================ */
const missions = [
  { id: 'MISSION 00882', status: 'OPEN', statusCls: 'mission-open', title: '寻找：未来感潮流品牌视觉设计', en: 'Futuristic Streetwear Brand Visual System', danger: 3, reward: '¥20,000', reqs: ['Blender', '产品设计', '黑暗美学'], patron: 'GHOSTWEAR LTD.' },
  { id: 'MISSION 00891', status: 'OPEN', statusCls: 'mission-open', title: '寻找：AI生成音乐专辑封面', en: 'AI-Generated Album Cover Series', danger: 4, reward: '¥45,000', reqs: ['Midjourney', 'Stable Diffusion', '专辑设计'], patron: 'NIGHT FREQUENCY' },
  { id: 'MISSION 00904', status: 'URGENT', statusCls: 'mission-urgent', title: '寻找：独立游戏世界观构建', en: 'Indie Game Worldbuilding & Narrative', danger: 5, reward: '¥120,000', reqs: ['世界观', '叙事设计', 'Lore', '反乌托邦'], patron: 'VOIDLINE STUDIOS' },
];

export function ContractMarket() {
  return (
    <section id="contracts" className="section-contracts">
      <div className="section-header">
        <span className="section-num">// 005</span>
        <h2 className="section-title">CONTRACT MARKET</h2>
        <span className="section-cn">契约市场</span>
      </div>
      <div className="contracts-intro" data-reveal>
        <p>&gt; CONTRACT BOARD — 3 ACTIVE FILES</p>
        <p className="contracts-intro-en">&gt; PATRONS: 3 / OPEN CONTRACTS: 3 / ACCESS LEVEL: GUEST</p>
      </div>
      <div className="contracts-grid">
        {missions.map((m) => (
          <div className="mission-card" data-reveal key={m.id}>
            <div className="mission-header">
              <span className="mission-id">{m.id}</span>
              <span className={`mission-status ${m.statusCls}`}>{m.status}</span>
            </div>
            <div className="mission-body">
              <h3 className="mission-title">{m.title}</h3>
              <p className="mission-title-en">{m.en}</p>
              <div className="mission-meta">
                <div className="mission-meta-row">
                  <span className="mm-key">DANGER</span>
                  <span className="mm-stars">{'★'.repeat(m.danger)}<span className="mm-stars-empty">{'★'.repeat(5 - m.danger)}</span></span>
                </div>
                <div className="mission-meta-row">
                  <span className="mm-key">REWARD</span>
                  <span className="mm-val mm-reward">{m.reward}</span>
                </div>
              </div>
              <div className="mission-reqs">
                <div className="req-label">REQUIRED SKILLS</div>
                <div className="req-tags">
                  {m.reqs.map((r) => <span className="req-tag" key={r}>{r}</span>)}
                </div>
              </div>
            </div>
            <div className="mission-footer">
              <span className="mission-patron">PATRON: {m.patron}</span>
              <button className="mission-btn">ACCEPT CONTRACT →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CREATIVE DNA
   ============================================================ */
const dnaTraits = [
  { n: 'ENGINEER', v: 80 },
  { n: 'REBEL', v: 65 },
  { n: 'EXPLORER', v: 92 },
  { n: 'DREAMER', v: 74 },
];

export function CreativeDNA() {
  return (
    <section id="dna" className="section-dna">
      <div className="section-header">
        <span className="section-num">// 006</span>
        <h2 className="section-title">CREATIVE DNA</h2>
        <span className="section-cn">创造DNA</span>
      </div>
      <div className="dna-intro" data-reveal>
        <p>&gt; NEURAL_SCAN COMPLETE — DISPLAYING RESULTS</p>
        <p className="dna-intro-en">&gt; SUBJECT: LD-039281 / TRAITS: 4 / MATCHES: 3</p>
      </div>
      <div className="dna-container">
        <div className="dna-visual" data-reveal>
          <div className="dna-helix">
            <div className="helix-strand helix-left" />
            <div className="helix-strand helix-right" />
            <div className="dna-bars">
              {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((d, i) => (
                <div className="dna-bar" style={{ '--bar-delay': `${d}s` } as CSSVars} key={i} />
              ))}
            </div>
          </div>
          <div className="dna-scan-label">
            <span className="dna-scan-dot" />
            NEURAL SCAN COMPLETE
          </div>
        </div>
        <div className="dna-results" data-reveal>
          <div className="dna-result-header">
            <span className="dna-result-id">CREATURE: LD-039281</span>
            <span className="dna-result-date">SCAN: 2026.07.29</span>
          </div>
          <div className="dna-bars-section">
            {dnaTraits.map((t) => (
              <div className="dna-trait" key={t.n}>
                <div className="dna-trait-header">
                  <span className="dt-name">{t.n}</span>
                  <span className="dt-value">{t.v}%</span>
                </div>
                <div className="dt-bar"><div className="dt-bar-fill" data-fill={t.v} /></div>
              </div>
            ))}
          </div>
          <div className="dna-creation-style">
            <div className="dcs-label">&gt; CREATION TYPE</div>
            <div className="dcs-value">Industrial Romanticism</div>
            <div className="dcs-sub">工业浪漫主义</div>
          </div>
          <div className="dna-similar">
            <div className="ds-label">&gt; SIMILAR ENTITIES IN DATABASE</div>
            <div className="ds-list">
              <div className="ds-item"><span className="ds-name">Dieter Rams</span><span className="ds-match">87% MATCH</span></div>
              <div className="ds-item"><span className="ds-name">H.R. Giger</span><span className="ds-match">71% MATCH</span></div>
              <div className="ds-item"><span className="ds-name">Hayao Miyazaki</span><span className="ds-match">64% MATCH</span></div>
            </div>
          </div>
          <button className="dna-btn">
            <span>SACRIFICE ARTIFACT</span>
            <span className="dna-btn-sub">献祭遗物以分析</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SOUL SCANNER (section)
   ============================================================ */
export function SoulScanner({ onOpenScan }: { onOpenScan?: () => void }) {
  const chapters = [
    ['01', 'PERSONALITY CORE', '人格核心'],
    ['02', 'EMOTIONAL BOND', '情感依恋'],
    ['03', 'MASTER / DOG DYNAMIC', '关系动态'],
    ['04', 'AESTHETIC DNA', '审美基因'],
    ['05', 'CULTURE GENOME', '文化血统'],
    ['06', 'CREATOR PROFILE', '创造者属性'],
    ['07', 'LIFESTYLE PATTERN', '生活模式'],
    ['08', 'VALUE SYSTEM', '价值系统'],
    ['09', 'SHADOW SELF', '阴影人格'],
    ['10', 'DEEP DIVE', '随机深挖'],
  ];
  return (
    <section id="soul" className="section-soul">
      <div className="section-header">
        <span className="section-num">// 007</span>
        <h2 className="section-title glitch-text" data-text="SOUL SCANNER">SOUL SCANNER</h2>
        <span className="section-cn">灵魂扫描</span>
      </div>
      <div className="soul-intro" data-reveal>
        <p>&gt; SOUL_SCANNER.exe — READY</p>
        <p className="soul-intro-en">&gt; DEPTH: 100 QUESTIONS / 10 MODULES / EST. RUNTIME: 15 MIN</p>
      </div>
      <div className="soul-desc-card" data-reveal>
        <div className="soul-desc-header">
          <span className="soul-desc-label">PERSONALITY_SCAN.exe</span>
          <span className="soul-desc-version">v7.92</span>
        </div>
        <div className="soul-chapters-grid">
          {chapters.map((c) => (
            <div className="soul-chapter-item" key={c[0]}>
              <span className="soul-ch-num">{c[0]}</span>
              <span className="soul-ch-title">{c[1]}</span>
              <span className="soul-ch-cn">{c[2]}</span>
            </div>
          ))}
        </div>
        <div className="soul-scan-cta">
          <div className="soul-scan-info">
            <span className="soul-scan-stat"><strong>100</strong> QUESTIONS</span>
            <span className="soul-scan-sep">·</span>
            <span className="soul-scan-stat"><strong>10</strong> CHAPTERS</span>
            <span className="soul-scan-sep">·</span>
            <span className="soul-scan-stat"><strong>∞</strong> ARCHETYPES</span>
          </div>
          <button className="soul-scan-btn" id="soul-scan-trigger" onClick={() => onOpenScan?.()}>
            <span className="soul-scan-btn-en">RUN SOUL_SCANNER.exe</span>
            <span className="soul-scan-btn-cn">运行扫描程序</span>
            <span className="soul-scan-btn-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   THE KENNEL
   ============================================================ */
const kennel = [
  { g: '⚰', n: 'GRAVEYARD', cn: '墓地', d: '> FAILED.WORKS — BURIAL PROTOCOL ACTIVE', v: '2,847', l: 'FAILED WORKS', active: true, a: '3 creatures burying remains' },
  { g: '⚗', n: 'LABORATORY', cn: '实验室', d: '> EXPERIMENT.LOG — UNFINISHED IDEAS ARCHIVE', v: '1,204', l: 'EXPERIMENTS', active: true, a: '17 creatures experimenting' },
  { g: '🎭', n: 'STAGE', cn: '舞台', d: '> AUDIO/VIDEO — LIVE BROADCAST NODE', v: '956', l: 'PERFORMANCES', active: true, a: '5 creatures on stage now' },
  { g: '☠', n: 'BLACK MARKET', cn: '黑市', d: '> TRADE.NODE — ASSETS / MODELS / SOUNDS / MATERIALS', v: '4,521', l: 'ARTIFACTS', active: false, a: 'Market opens at midnight' },
];

export function Kennel() {
  return (
    <section id="kennel" className="section-kennel">
      <div className="section-header">
        <span className="section-num">// 008</span>
        <h2 className="section-title">THE KENNEL</h2>
        <span className="section-cn">犬舍</span>
      </div>
      <div className="kennel-intro" data-reveal>
        <p>&gt; KENNEL.NODE — 4 CHANNELS ACTIVE</p>
        <p className="kennel-intro-en">&gt; GRAVEYARD / LABORATORY / STAGE / BLACK_MARKET</p>
      </div>
      <div className="kennel-grid">
        {kennel.map((k) => (
          <div className="kennel-channel" data-reveal key={k.n}>
            <div className="kc-glyph">{k.g}</div>
            <div className="kc-name">{k.n}</div>
            <div className="kc-cn">{k.cn}</div>
            <div className="kc-desc">{k.d}</div>
            <div className="kc-stats">
              <span className="kc-stat"><span className="kc-stat-val">{k.v}</span> {k.l}</span>
            </div>
            <div className="kc-activity">
              <span className={`kc-dot ${k.active ? 'kc-dot-active' : 'kc-dot-dormant'}`} />
              <span>{k.a}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   ARTIFACT ROOM
   ============================================================ */
export function ArtifactRoom() {
  return (
    <section id="artifact" className="section-artifact">
      <div className="section-header">
        <span className="section-num">// 009</span>
        <h2 className="section-title">ARTIFACT ROOM</h2>
        <span className="section-cn">遗物收藏室</span>
      </div>
      <div className="artifact-intro" data-reveal>
        <p>&gt; ARTIFACT_ROOM — FILE: LD-039281</p>
        <p className="artifact-intro-en">&gt; DISPLAYED: 3 ARTIFACTS / DESK: 3 ITEMS / STATUS: ACCESSIBLE</p>
      </div>
      <div className="artifact-room" data-reveal>
        <div className="ar-creature-header">
          <div className="ar-portrait"><div className="ar-portrait-glyph">⚙</div></div>
          <div className="ar-creature-info">
            <div className="ar-id">LD-039281</div>
            <div className="ar-name">KEMA</div>
            <div className="ar-species">Industrial Designer · Mechanical Dreamer</div>
            <div className="ar-tags"><span>Blender</span><span>Rhino</span><span>Keyshot</span><span>黑暗美学</span></div>
          </div>
          <button className="ar-observe-btn">OBSERVE →</button>
        </div>
        <div className="ar-room-grid">
          <div className="ar-wall">
            <div className="ar-wall-label">// WALL — DISPLAYED WORKS</div>
            <div className="ar-works">
              <div className="ar-work-item"><div className="ar-work-glyph">▣</div><div className="ar-work-name">VOID-01 Speaker</div><div className="ar-work-type">Product Design</div></div>
              <div className="ar-work-item"><div className="ar-work-glyph">◢</div><div className="ar-work-name">FRACTURE Lamp</div><div className="ar-work-type">Lighting Design</div></div>
              <div className="ar-work-item"><div className="ar-work-glyph">◎</div><div className="ar-work-name">BLOOD Engine</div><div className="ar-work-type">Concept Art</div></div>
            </div>
          </div>
          <div className="ar-desk">
            <div className="ar-desk-label">// DESK — CREATION PROCESS</div>
            <div className="ar-desk-items">
              <div className="ar-desk-item"><span className="ar-di-glyph">✎</span><span className="ar-di-name">Sketches &amp; Manuscripts</span></div>
              <div className="ar-desk-item"><span className="ar-di-glyph">♪</span><span className="ar-di-name">Music Player — Now Playing</span><span className="ar-di-now">▼ Godspeed You! Black Emperor</span></div>
              <div className="ar-desk-item"><span className="ar-di-glyph">◈</span><span className="ar-di-name">Inspiration Sources</span></div>
            </div>
          </div>
        </div>
        <div className="ar-footer">
          <div className="ar-footer-stat"><span className="ar-fs-val">47</span><span className="ar-fs-label">ARTIFACTS</span></div>
          <div className="ar-footer-stat"><span className="ar-fs-val">247</span><span className="ar-fs-label">BLOOD ACCEPTED</span></div>
          <div className="ar-footer-stat"><span className="ar-fs-val">12</span><span className="ar-fs-label">CONTRACTS</span></div>
          <div className="ar-footer-stat"><span className="ar-fs-val">89</span><span className="ar-fs-label">OBSERVERS</span></div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FUTURE — LD.CITY
   ============================================================ */
export function Future() {
  return (
    <section id="future" className="section-future">
      <div className="section-header">
        <span className="section-num">// 010</span>
        <h2 className="section-title">LD.CITY</h2>
        <span className="section-cn">虚拟节点</span>
      </div>
      <div className="future-content" data-reveal>
        <p className="future-lead">&gt; PHASE 04 — VIRTUAL NODE PROTOCOL</p>
        <p className="future-lead-en">&gt; STATUS: IN DEVELOPMENT</p>
        <p className="future-desc">&gt; CREATURE ASSIGNED: PERSONAL ROOM / ARTIFACT DISPLAY / EXHIBITION ACCESS / ALLY SEARCH</p>
        <p className="future-desc-en">&gt; PROTOCOL: SPATIAL. PERSISTENT. UNDERGROUND.</p>
      </div>
      <div className="future-roadmap" data-reveal>
        {[
          { n: '01', t: 'CULTURE', d: '> ARCHIVE.BUILD — CREATURE AGGREGATION NODE' },
          { n: '02', t: 'TRADE', d: '> CONTRACT.BOARD — PATRON ACCESS PROTOCOL' },
          { n: '03', t: 'ECOSYSTEM', d: '> IP.NETWORK — MERCH / VINYL / FILM / EXHIBIT' },
        ].map((p, i) => (
          <div className="future-phase-group" key={p.n} style={{ display: 'contents' }}>
            <div className="roadmap-phase">
              <div className="rp-num">{p.n}</div>
              <div className="rp-title">{p.t}</div>
              <div className="rp-desc">{p.d}</div>
            </div>
            {i < 2 && <div className="roadmap-line" />}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
export function SiteFooter() {
  return (
    <footer id="footer">
      <div className="footer-content">
        <div className="footer-manifesto">
          <p className="fm-line">&gt; STANDARD.ANSWERS: REJECTED</p>
          <p className="fm-line fm-emphasis">&gt; WRONG.ANSWERS: ARCHIVED</p>
          <p className="fm-line-en">&gt; UNCLASSIFIED.ENTITIES: ACCEPTED</p>
          <p className="fm-final">&gt; LD-OS v7.92 // EST. 1999 // NODE 07</p>
          <p className="fm-final-en">&gt; SYSTEM: UNSTABLE // SIGNAL: PERSISTENT // ARCHIVE: INTACT</p>
        </div>
        <div className="footer-grid">
          <div className="footer-col">
            <div className="fc-title">LD.INTL</div>
            <div className="fc-links">
              <a href="#hero" data-nav>Archive</a>
              <a href="#creatures" data-nav>Creatures</a>
              <a href="#contracts" data-nav>Contracts</a>
            </div>
          </div>
          <div className="footer-col">
            <div className="fc-title">NETWORK</div>
            <div className="fc-links">
              <a href="#kennel" data-nav>The Kennel</a>
              <a href="#dna" data-nav>Creative DNA</a>
              <a href="#future" data-nav>LD City</a>
            </div>
          </div>
          <div className="footer-col">
            <div className="fc-title">SIGNAL</div>
            <div className="fc-links">
              <a href="#">Telegram</a>
              <a href="#">Discord</a>
              <a href="#">Signal</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="fb-left">
            <span className="fb-mark">▣</span>
            <span>LOVE DOG INTERNATIONAL</span>
            <span className="fb-sep">/</span>
            <span>LD-OS v7.92</span>
            <span className="fb-sep">/</span>
            <span>NODE 07 / SECTOR 7G</span>
          </div>
          <div className="fb-right">
            <span className="fb-status"><span className="fb-dot" /> SYSTEM ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
