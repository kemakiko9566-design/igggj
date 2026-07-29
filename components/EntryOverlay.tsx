'use client';

export default function EntryOverlay({ onEnter }: { onEnter: () => void }) {
  return (
    <div id="entry-overlay">
      <div className="entry-archive" id="entry-archive">
        <div className="entry-archive-brand">LOVE DOG</div>
        <div className="entry-archive-brand-2">INTERNATIONAL</div>

        <div className="entry-archive-node">SYSTEM BOOT // NODE 07</div>

        <div className="entry-archive-data">
          <div className="entry-data-row">
            <span className="entry-data-key">SYSTEM</span>
            <span className="entry-data-val">LD-OS v7.92</span>
          </div>
          <div className="entry-data-row">
            <span className="entry-data-key">DATABASE</span>
            <span className="entry-data-val online blink">ONLINE</span>
          </div>
          <div className="entry-data-row">
            <span className="entry-data-key">CREATURE RECORDS</span>
            <span className="entry-data-val">48,291</span>
          </div>
          <div className="entry-data-row">
            <span className="entry-data-key">CLEARANCE</span>
            <span className="entry-data-val">GUEST</span>
          </div>
          <div className="entry-data-row">
            <span className="entry-data-key">SIGNAL</span>
            <span className="entry-data-val">UNSTABLE</span>
          </div>
          <div className="entry-data-row">
            <span className="entry-data-key">LAST BOOT</span>
            <span className="entry-data-val">2026.07.29</span>
          </div>
        </div>

        <button className="boot-enter-btn" id="boot-enter" onClick={onEnter}>
          <span className="boot-enter-text">ACCESS TERMINAL</span>
          <span className="boot-enter-sub">[ ENTER ]</span>
        </button>
      </div>

      <div className="entry-hud entry-hud-tl">LD-OS v7.92</div>
      <div className="entry-hud entry-hud-tr">SECTOR 7G</div>
      <div className="entry-hud entry-hud-bl">EST. 1999</div>
      <div className="entry-hud entry-hud-br">SIGNAL: UNSTABLE</div>
    </div>
  );
}
