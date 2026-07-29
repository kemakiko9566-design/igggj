'use client';

import { useAuth } from './AuthProvider';

export default function NavBar() {
  const { user, openAuth, openCreature, signOut } = useAuth();
  const shortEmail = user?.email
    ? user.email.length > 18
      ? user.email.slice(0, 16) + '…'
      : user.email
    : '';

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
          <span className="nav-auth">
            {!user ? (
              <button
                onClick={openAuth}
                className="nav-auth-btn"
              >
                LOGIN
              </button>
            ) : (
              <>
                <button onClick={openCreature} className="nav-auth-btn">
                  RELEASE CREATURE
                </button>
                <span className="nav-auth-user" title={user.email ?? ''}>
                  {shortEmail}
                </span>
                <button onClick={signOut} className="nav-auth-btn nav-auth-logout">
                  OBSERVE [OUT]
                </button>
              </>
            )}
          </span>
        </div>
      </div>
      <div className="nav-scanline" />
    </nav>
  );
}
