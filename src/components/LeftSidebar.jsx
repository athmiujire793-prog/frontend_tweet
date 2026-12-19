import UserAvatar from "./UserAvatar";

// Left Navigation Sidebar Section
export default function LeftSidebar() {
  return (
    <aside className="left-sidebar">
      <div>
        <a href="#home" className="brand-logo" aria-label="Twitter Home">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.229 13.229 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.647 4.647 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.692 4.692 0 0 1-2.104.08 4.661 4.661 0 0 0 4.352 3.234 9.348 9.348 0 0 1-5.786 1.995c-.376 0-.747-.022-1.112-.065a13.175 13.175 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602a9.47 9.47 0 0 0 2.323-2.41z" />
          </svg>
        </a>

        <nav className="nav-menu">
          <button type="button" className="nav-item active">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.1L1 12h3v9h6v-6h4v6h6v-9h3L12 2.1z" />
              </svg>
            </span>
            <span className="nav-label">Home</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" />
              </svg>
            </span>
            <span className="nav-label">Explore</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="nav-badge">1</span>
            </span>
            <span className="nav-label">Notifications</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <span className="nav-label">Messages</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <span className="nav-label">Bookmarks</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M8 9h8M8 13h8M8 17h5" />
              </svg>
            </span>
            <span className="nav-label">Lists</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
            </span>
            <span className="nav-label">Profile</span>
          </button>

          <button type="button" className="nav-item">
            <span className="nav-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <span className="nav-label">More</span>
          </button>
        </nav>

        <button type="button" className="sidebar-tweet-btn">
          Tweet
        </button>
      </div>

      <div className="user-profile-pill">
        <div className="user-profile-left">
          <UserAvatar small />
          <div className="user-meta">
            <div className="user-meta-name">Username</div>
            <div className="user-meta-handle">@username1</div>
          </div>
        </div>
        <span className="user-chevron">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </div>
    </aside>
  );
}
