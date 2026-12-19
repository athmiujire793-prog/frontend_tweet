import UserAvatar from "./UserAvatar";

const TRENDS = [
  { id: 1, category: "Trending in America", topic: "#loremipsum", tweets: "19,010 Tweets" },
  { id: 2, category: "Trending in America", topic: "#ReactJS", tweets: "14,520 Tweets" },
  { id: 3, category: "Trending in Tech", topic: "#BCAProjects", tweets: "8,340 Tweets" },
];

const SUGGESTED_USERS = [
  { id: 1, name: "Username", handle: "@username1" },
  { id: 2, name: "Username", handle: "@username2" },
];

// Right Sidebar Section (Search, Trends for you, Who to follow)
export default function RightSidebar() {
  return (
    <aside className="right-sidebar">
      <div className="search-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input type="text" className="search-input" placeholder="Search Twitter" />
      </div>

      <section className="sidebar-card">
        <div className="sidebar-card-header">
          <h2>Trends for you</h2>
        </div>

        {TRENDS.map((trend) => (
          <div key={trend.id} className="trend-item">
            <div>
              <div className="trend-category">{trend.category}</div>
              <div className="trend-topic">{trend.topic}</div>
              <div className="trend-count">{trend.tweets}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="sidebar-card">
        <div className="sidebar-card-header">
          <h2>Who to follow</h2>
        </div>

        {SUGGESTED_USERS.map((user) => (
          <div key={user.id} className="follow-item">
            <div className="follow-user">
              <UserAvatar small />
              <div>
                <div className="user-meta-name">{user.name}</div>
                <div className="user-meta-handle">{user.handle}</div>
              </div>
            </div>
            <button type="button" className="follow-btn">
              Follow
            </button>
          </div>
        ))}
      </section>
    </aside>
  );
}
