
import React, { useEffect, useMemo, useState } from "react";
import {
  Routes, Route, Navigate, Link, useLocation, useParams, useNavigate
} from "react-router-dom";
import {
  Gamepad2, Search, Bell, Menu, X, Flame, Play, Eye, Users,
  Trophy, MessageCircle, Heart, Star, CalendarDays, ArrowUpRight,
  Send, Radio, Medal, Clock3, ChevronRight, Shield, Crown,
  TrendingUp, Calendar, Share2, Sparkles
} from "lucide-react";

import { games, streams, tournaments, navItems } from "./data";
import heroArtwork from "./assets/riftora-hero.png";
import liveHeroImage from "./assets/Neon Arena Live Streams.png";

/* =========================
   SHARED DATA
========================= */

const news = [
  {
    category: "INDUSTRY",
    date: "DEC 02, 2026",
    title: "The future of competitive gaming is evolving",
    description: "Discover the trends, technology and communities shaping the next era of esports.",
    image: games.find(g => g.id === 2)?.image
  },
  {
    category: "GAMING",
    date: "DEC 01, 2026",
    title: "The most exciting open-world experiences",
    description: "Explore immersive worlds, unforgettable characters and new adventures.",
    image: games.find(g => g.id === 4)?.image
  },
  {
    category: "ESPORTS",
    date: "NOV 29, 2026",
    title: "Inside the competitive gaming arena",
    description: "Teams and players continue to raise the standard of competitive gaming.",
    image: games.find(g => g.id === 1)?.image
  },
  {
    category: "COMMUNITY",
    date: "NOV 27, 2026",
    title: "Why gaming communities matter",
    description: "How players connect, collaborate and create memorable experiences.",
    image: games.find(g => g.id === 8)?.image
  }
];

const events = [
  { name: "RIFTORA COMMUNITY NIGHT", type: "Community", date: "DEC 08", time: "7:00 PM" },
  { name: "PUBG SQUAD SHOWDOWN", type: "Tournament", date: "DEC 18", time: "6:00 PM" },
  { name: "GAMING CREATOR MEETUP", type: "Meetup", date: "DEC 22", time: "5:00 PM" },
  { name: "APEX CHAMPIONSHIP", type: "Tournament", date: "JAN 05", time: "8:00 PM" },
  { name: "RIFTORA WINTER FEST", type: "Festival", date: "JAN 12", time: "4:00 PM" }
];

const teams = [
  {
    name: "NOVA ESPORTS",
    game: "PUBG",
    members: 5,
    wins: 28,
    color: "green",
    image: games.find(game => game.id === 1)?.image
  },
  {
    name: "PHANTOM SQUAD",
    game: "Apex Legends",
    members: 4,
    wins: 24,
    color: "purple",
    image: games.find(game => game.id === 2)?.image
  },
  {
    name: "VORTEX GAMING",
    game: "Warzone",
    members: 5,
    wins: 21,
    color: "orange",
    image: games.find(game => game.id === 3)?.image
  },
  {
    name: "TITAN FORCE",
    game: "Free Fire",
    members: 4,
    wins: 19,
    color: "blue",
    image: games.find(game => game.id === 8)?.image
  }
];

const initialPosts = [
  {
    id: 1, name: "NeoGamer", time: "2h ago",
    topic: "Game Discussion",
    title: "Which battle royale game are you playing this week?",
    body: "PUBG, Apex or Free Fire? Let's hear your favourite and why!",
    likes: 124, comments: 32
  },
  {
    id: 2, name: "ApexVibe", time: "4h ago",
    topic: "Tips & Guides",
    title: "My top tips for improving my aim",
    body: "Practice your tracking, learn recoil patterns and focus on positioning.",
    likes: 98, comments: 18
  },
  {
    id: 3, name: "RoguePlayz", time: "6h ago",
    topic: "Team Recruitment",
    title: "Looking for squad members!",
    body: "Searching for friendly players who enjoy competitive matches and teamwork.",
    likes: 76, comments: 14
  },
  {
    id: 4, name: "PixelQuest", time: "Yesterday",
    topic: "General",
    title: "What game changed your gaming life?",
    body: "For me it was GTA V. The open world still feels incredible.",
    likes: 156, comments: 41
  }
];

const rankings = [
  { rank: 1, player: "ShadowWolf", game: "PUBG", points: "9,840", wins: 128 },
  { rank: 2, player: "ApexVibe", game: "Apex Legends", points: "9,210", wins: 114 },
  { rank: 3, player: "RoguePlayz", game: "Warzone", points: "8,960", wins: 102 },
  { rank: 4, player: "ZenithFPS", game: "Free Fire", points: "8,420", wins: 96 },
  { rank: 5, player: "NovaCast", game: "eFootball", points: "8,100", wins: 88 },
  { rank: 6, player: "PixelQuest", game: "GTA V", points: "7,850", wins: 82 },
  { rank: 7, player: "TitanRush", game: "PUBG", points: "7,420", wins: 79 },
  { rank: 8, player: "NightOwl", game: "Elden Ring", points: "7,100", wins: 72 }
];

/* =========================
   SHARED LAYOUT
========================= */

function Logo() {
  return (
    <Link to="/" className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <span className="brand-mark"><Gamepad2 size={22} /></span>
      <span>RIFTORA</span>
    </Link>
  );
}

function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
  const params = new URLSearchParams(location.search);
  setQuery(params.get("search") || "");
}, [location.search]);

const links = [
  ...navItems,
  ["Events", "/events"]
];

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (!searchValue) return;

    navigate({
      pathname: "/games",
      search: `?search=${encodeURIComponent(searchValue)}`
    });

    setMenu(false);
  };

  return (
    <header className="topbar">
      <Logo />

      <button
        className="mobile-menu icon-btn"
        onClick={() => setMenu((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        {menu ? <X /> : <Menu />}
      </button>

      <nav className={menu ? "nav open" : "nav"}>
        {links.map(([name, path]) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? "active" : ""}
            onClick={() => setMenu(false)}
          >
            {name}
          </Link>
        ))}
      </nav>

      <div className="header-tools">
        <Link
          className="icon-btn"
          to="/notifications"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <i className="notification-dot" />
        </Link>

        <Link
          to="/profile"
          className="avatar tiny-avatar"
        >
          HR
        </Link>
      </div>
    </header>
  );
}



function Ticker({ bottom = false }) {
  const message = bottom
    ? "DISCOVER NEW GAMES • JOIN THE COMMUNITY • WATCH LIVE STREAMS • COMPETE IN ESPORTS •"
    : "PLAY • WATCH • COMPETE • CONNECT • YOUR NEXT GAMING ADVENTURE STARTS HERE •";

  return (
    <div className={bottom ? "ticker ticker-bottom" : "ticker"}>
      <b>{bottom ? "RIFTORA UPDATES" : "RIFTORA FEED"}</b>
      <div className="ticker-window">
        <div className="ticker-track">
          {Array.from({ length: 4 }, (_, i) => <span key={i}>{message}</span>)}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <Logo />
        <p>One universe. Endless ways to play.</p>
      </div>
      <div className="footer-links">
        <Link to="/games">Games</Link>
        <Link to="/live">Live</Link>
        <Link to="/esports">Esports</Link>
        <Link to="/community">Community</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <span>© 2026 RIFTORA. ALL RIGHTS RESERVED.</span>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

function ScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const root = document.querySelector(".page-wrap");
    if (!root) return;

    const selectors = [
      ".page-intro", ".section", ".hero", ".platform-stats",
      ".live-feature", ".tournament-feature-banner", ".news-grid",
      ".event-feature", ".community-layout", ".profile-layout",
      ".info-panel", ".game-detail-layout", ".contact-layout",
      ".about-layout", ".leaderboard-table", ".tournament-grid",
      ".game-grid", ".stream-grid", ".news-card", ".tournament-card",
      ".event-card", ".stat-card", ".team-card"
    ].join(",");

    const elements = root.querySelectorAll(selectors);

    elements.forEach((element, index) => {
      element.classList.add("riftora-reveal");
      element.style.setProperty("--reveal-delay", `${(index % 5) * 70}ms`);
    });

    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px"
    });

    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}

function Shell({ children }) {
  const location = useLocation();
  const pageName = location.pathname.split("/").filter(Boolean)[0] || "home";

  return (
    <>
      <ScrollToTop />
      <Header />
      <Ticker />
      <main className={`page-wrap page-${pageName}`}>
        <ScrollReveal />
        {children}
      </main>
      <Ticker bottom />
      <Footer />
    </>
  );
}

/* =========================
   COMMON COMPONENTS
========================= */

function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <small className="eyebrow">{eyebrow}</small>}
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function GameCard({ game }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="game-card">
      <Link to={`/games/${game.id}`}>
        <div className="game-art">
          <img
            src={game.image}
            alt={`${game.name} cover`}
            className="game-cover-image"
            loading="lazy"
          />
          <span className="game-card-category">{game.category}</span>
        </div>
      </Link>

      <div className="game-card-info">
        <div>
          <Link to={`/games/${game.id}`} className="game-name">{game.name}</Link>
          <small>{game.genre}</small>
        </div>
        <button
          className={`heart-btn ${liked ? "liked" : ""}`}
          onClick={() => setLiked(v => !v)}
          aria-label="Favourite game"
          aria-pressed={liked}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="rating">
        <Star size={13} fill="currentColor" />
        {game.rating}
        <span>• {game.platform}</span>
      </div>
    </article>
  );
}

function StreamCard({ stream }) {
  const game = games.find(item => item.id === Number(stream.gameId));

  return (
    <article className="stream-card">
      <div className={`stream-art ${stream.art}`}>
        <img
          src={game?.image || games[0]?.image}
          alt={`${stream.game} stream thumbnail`}
          className="stream-thumbnail"
          loading="lazy"
        />
        <div className="stream-thumbnail-overlay" />
        <span className="live-pill"><i /> LIVE</span>
        <span className="viewer-pill"><Eye size={12} /> {stream.viewers}</span>
        <button
          className="play-float"
          onClick={() => alert("Video playback will be connected next.")}
          aria-label={`Watch ${stream.name}`}
        >
          <Play fill="currentColor" size={19} />
        </button>
      </div>

      <div className="stream-info">
        <div className="avatar">{stream.name.slice(0, 2).toUpperCase()}</div>
        <div>
          <b>{stream.name}</b>
          <small>{stream.game}</small>
          <small className="muted">{stream.tag}</small>
        </div>
      </div>
    </article>
  );
}

function TournamentGrid({ limit, items = tournaments }) {
  const navigate = useNavigate();
  const displayed = limit ? items.slice(0, limit) : items;

  return (
    <div className="tournament-grid">
      {displayed.map(item => {
        const game = item.gameId
          ? games.find(g => g.id === item.gameId)
          : null;
        const thumbnail = item.image || game?.image;

        return (
          <article
            className="tournament-card"
            key={item.id}
            onClick={() => navigate("/tournaments")}
            role="link"
            tabIndex={0}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate("/tournaments");
              }
            }}
          >
            <div className={`tournament-art tone-${item.tone}`}>
              {thumbnail && (
                <img
                  src={thumbnail}
                  alt={`${item.name} thumbnail`}
                  className="tournament-thumbnail"
                  loading="lazy"
                />
              )}
              <div className="tournament-thumbnail-overlay" />
              <b>{item.name}</b>
            </div>
            <div className="tournament-meta">
              <span>{item.date}</span>
              <span>{item.category}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function NewsCard({ item }) {
  return (
    <article className="news-card">
      <img src={item.image} alt="" loading="lazy" />
      <div className="news-card-content">
        <span className="eyebrow">{item.category} · {item.date}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <Link className="text-link" to="/news">
          READ STORY <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}

function EventCard({ item }) {
  return (
    <article className="event-card">
      <div className="event-date">
        <CalendarDays size={20} />
        <b>{item.date}</b>
      </div>
      <div className="event-info">
        <span className="eyebrow">{item.type}</span>
        <h3>{item.name}</h3>
        <small><Clock3 size={13} /> {item.time}</small>
      </div>
      <ChevronRight size={20} />
    </article>
  );
}

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="stat-card">
      <Icon size={23} />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

/* =========================
   HOME PAGE
========================= */

function Hero() {
  return (
    <section className="hero">
      <div className="hero-figure">
        <img src={heroArtwork} alt="RIFTORA gaming artwork" className="hero-character" />
      </div>

      <div className="hero-copy">
        <span className="eyebrow"><i /> PLAY · WATCH · COMPETE · CONNECT</span>
        <h1>ENTER THE<br /><em>NEXT REALM</em></h1>
        <p>Your ultimate destination for gaming discovery, live entertainment, esports competition and player communities.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/games">
            Explore Games <ArrowUpRight size={16} />
          </Link>
          <Link className="btn btn-outline" to="/live">
            <Play size={15} /> Watch Live
          </Link>
        </div>
      </div>

      <div className="hero-caption">
        <b>THE NEXT GENERATION</b>
        <small>YOUR ARENA. YOUR RULES.</small>
      </div>

      <div className="hero-stats">
        <div><Gamepad2 /><b>Discover Games</b><small>Explore game worlds</small></div>
        <div><Radio /><b>Watch Live</b><small>Meet creators</small></div>
        <div><Trophy /><b>Compete</b><small>Enter tournaments</small></div>
        <div><Users /><b>Connect</b><small>Find your people</small></div>
      </div>
    </section>
  );
}

function Home() {
  const trending = [9, 8, 10, 1, 2]
    .map(id => games.find(game => game.id === id))
    .filter(Boolean);

  const recent = [26, 27, 28, 24, 25]
    .map(id => games.find(game => game.id === id))
    .filter(Boolean);

  const categories = [
    { name: "Battle Royale", description: "Survive. Adapt. Win.", Icon: Flame, image: games.find(g => g.id === 8)?.image },
    { name: "Action & Shooter", description: "Enter the battlefield.", Icon: Shield, image: games.find(g => g.id === 9)?.image },
    { name: "RPG & Adventure", description: "Explore another world.", Icon: Sparkles, image: games.find(g => g.id === 6)?.image },
    { name: "Sports", description: "Play for the win.", Icon: Trophy, image: games.find(g => g.id === 7)?.image }
  ];

  return (
    <>
      <Hero />

      <section className="platform-stats section">
        <StatCard icon={Gamepad2} value="30+" label="Games to discover" />
        <StatCard icon={Radio} value="Live" label="Gaming broadcasts" />
        <StatCard icon={Trophy} value="Esports" label="Competitive arena" />
        <StatCard icon={Users} value="Community" label="Players together" />
      </section>

      <section className="section">
        <SectionTitle eyebrow="YOUR NEXT OBSESSION" title="Trending Games"
          action={<Link className="text-link" to="/games">EXPLORE ALL <ArrowUpRight size={14} /></Link>} />
        <div className="game-grid">
          {trending.map(game => <GameCard key={game.id} game={game} />)}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="FRESH FROM THE LIBRARY" title="Recently Added"
          action={<Link className="text-link" to="/games">VIEW LIBRARY <ArrowUpRight size={14} /></Link>} />
        <div className="game-grid">
          {recent.map(game => <GameCard key={game.id} game={game} />)}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="FIND YOUR PLAYSTYLE" title="Explore by Category" />
        <div className="category-grid">
          {categories.map(({ name, description, Icon, image }) => (
            <Link
              to={`/games?category=${encodeURIComponent(name)}`}
              className="category-card category-card-featured"
              key={name}
            >
              <img src={image} alt="" className="category-card-thumb" loading="lazy" />
              <div className="category-card-content">
                <Icon size={30} />
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight size={19} className="category-card-arrow" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="THE ARENA IS LIVE" title="Featured Streams"
          action={<Link className="text-link" to="/live">WATCH ALL <ArrowUpRight size={14} /></Link>} />
        <div className="stream-grid">
          {streams.slice(0, 3).map(stream => <StreamCard key={stream.name} stream={stream} />)}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="RISE TO THE CHALLENGE" title="Featured Tournaments"
          action={<Link className="text-link" to="/tournaments">ALL TOURNAMENTS <ArrowUpRight size={14} /></Link>} />
        <TournamentGrid limit={6} />
      </section>

      <section className="section">
        <SectionTitle eyebrow="MARK YOUR CALENDAR" title="Upcoming Events"
          action={<Link className="text-link" to="/events">ALL EVENTS <ArrowUpRight size={14} /></Link>} />
        <div className="event-list">
          {events.slice(0, 3).map(item => <EventCard key={item.name} item={item} />)}
        </div>
      </section>

      <section className="community-cta section">
        <div>
          <span className="eyebrow">YOUR PEOPLE. YOUR PLAY.</span>
          <h2>Every great game starts with a great community.</h2>
          <p>Share your stories, find teammates and join the conversation.</p>
        </div>
        <Link className="btn btn-primary" to="/community">
          Join the Community <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}

/* =========================
   GAMES PAGE
========================= */



function GamesPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [category, setCategory] = useState("All Games");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Popular");

  const categories = [
    "All Games",
    "Battle Royale",
    "Action & Shooter",
    "RPG & Adventure",
    "Action",
    "Shooter",
    "Adventure",
    "RPG",
    "Sports",
    "MOBA",
    "Racing",
    "Simulation"
  ];

  // Keep search and category synchronized with the URL.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchValue = params.get("search") || "";
    const requestedCategory = params.get("category") || "";

    setQuery(searchValue);

    if (requestedCategory) {
      setCategory(requestedCategory);
      return;
    }

    if (searchValue) {
      const matchingGames = games.filter((game) =>
        `${game.name} ${game.genre} ${game.category}`
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      );

      const matchingCategories = [
        ...new Set(matchingGames.map((game) => game.category))
      ];

      setCategory(
        matchingCategories.length === 1
          ? matchingCategories[0]
          : "All Games"
      );
    } else {
      setCategory("All Games");
    }
  }, [location.search]);

  const handleCategoryChange = (selectedCategory) => {
    if (selectedCategory === "All Games") {
      setQuery("");
      setCategory("All Games");
      navigate("/games", { replace: true });
      return;
    }

    setQuery("");
    setCategory(selectedCategory);

    navigate(
      `/games?category=${encodeURIComponent(selectedCategory)}`,
      { replace: true }
    );
  };

  const shown = useMemo(() => {
    let result = games.filter((game) => {
      const matchesCategory =
        category === "All Games" ||
        (category === "Action & Shooter"
          ? ["Action", "Shooter"].includes(game.category)
          : category === "RPG & Adventure"
            ? ["RPG", "Adventure"].includes(game.category)
            : game.category === category);

      const matchesQuery =
        `${game.name} ${game.genre} ${game.category}`
          .toLowerCase()
          .includes(query.toLowerCase());

      return matchesCategory && matchesQuery;
    });

    if (sort === "Top Rated") {
      result = [...result].sort(
        (a, b) => Number(b.rating) - Number(a.rating)
      );
    }

    if (sort === "A–Z") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [category, query, sort]);

  return (
    <>
      <PageIntro
        eyebrow="DISCOVER YOUR NEXT ADVENTURE"
        title={category === "All Games" ? "Game Library" : category}
        description={
          category === "All Games"
            ? "Explore different worlds, discover new favourites and find the next game for your collection."
            : `Explore our ${category} collection and discover your next favourite game.`
        }
      />

      <div className="library-banner">
        <div>
          <span className="eyebrow">THE RIFTORA COLLECTION</span>
          <h2>Find your next world.</h2>
          <p>
            Action, adventure, competition and everything in between.
          </p>
        </div>
        <Gamepad2 size={76} />
      </div>
      
      <label className="mobile-search">
  <Search size={16} />
  <input
    type="search"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search games..."
    autoComplete="off"
    spellCheck={false}
  />
</label>

<select
  value={sort}
  onChange={(e) => setSort(e.target.value)}
>
  <option value="Popular">Popular</option>
  <option value="Top Rated">Top Rated</option>
  <option value="A–Z">Name A–Z</option>
</select>

      <div className="chips category-chips">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "chip-active" : ""}
            onClick={() => handleCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <SectionTitle
        eyebrow={`${shown.length} TITLES FOUND`}
        title={category === "All Games" ? "Explore All Games" : category}
      />

      <div className="game-grid games-grid">
        {shown.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {shown.length === 0 && (
        <div className="empty-state">
          <h3>No games found</h3>
          <p>Try another search or category.</p>
          <button
            className="btn btn-primary"
            onClick={() => handleCategoryChange("All Games")}
          >
            Show All Games
          </button>
        </div>
      )}
    </>
  );
}

function GameDetails() {
  const { id } = useParams();
  const game = games.find(item => item.id === Number(id));

  if (!game) {
    return <div className="empty-state"><h2>Game not found</h2><Link to="/games">Back to Games</Link></div>;
  }

  const related = games
    .filter(item => item.id !== game.id && item.category === game.category)
    .slice(0, 3);

  return (
    <>
      <section className="detail-hero">
        <div className="detail-backdrop" style={{ backgroundImage: `url(${game.image})` }} />
        <div className="detail-game-image"><img src={game.image} alt={game.name} /></div>

        <div className="detail-copy">
          <span className="eyebrow">GAME / {game.category.toUpperCase()}</span>
          <h1>{game.name}</h1>
          <div className="chips">
            <span>{game.genre}</span><span>{game.platform}</span><span>Featured</span>
          </div>
          <div className="rating big"><Star fill="currentColor" /> {game.rating}<span>Community rating</span></div>
          <p>{game.description}</p>
          <div className="hero-actions">
            <button className="btn btn-primary"
              onClick={() => alert("Game launch is a demo in this frontend project.")}>
              Play Now <Play size={15} />
            </button>
            <button className="btn btn-outline"
              onClick={() => alert(`${game.name} added to your demo favourites.`)}>
              <Heart size={16} /> Add to favourites
            </button>
          </div>
        </div>
      </section>

      <div className="detail-columns">
        <div>
          <SectionTitle title="About This Game" />
          <p className="detail-description">{game.description}</p>
          <div className="trailer-placeholder">
            <Play size={40} /><span>GAMEPLAY TRAILER</span><small>Trailer preview coming soon</small>
          </div>
        </div>
        <aside className="info-panel">
          <h3>Game Information</h3>
          <dl>
            <dt>Developer</dt><dd>{game.developer || "Not listed"}</dd>
            <dt>Release Date</dt><dd>{game.releaseDate || "Not listed"}</dd>
            <dt>Platform</dt><dd>{game.platform}</dd>
            <dt>Genre</dt><dd>{game.genre}</dd>
            <dt>Category</dt><dd>{game.category}</dd>
            <dt>Rating</dt><dd>{game.rating} / 5</dd>
          </dl>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section">
          <SectionTitle title="You May Also Like" />
          <div className="game-grid">
            {related.map(item => <GameCard key={item.id} game={item} />)}
          </div>
        </section>
      )}
    </>
  );
}

/* =========================
   LIVE PAGE
========================= */

function LivePage() {
  const [filter, setFilter] = useState("All Streams");
  const [search, setSearch] = useState("");
  const filters = ["All Streams", ...new Set(streams.map(stream => stream.tag))];

  const shown = streams.filter(stream => {
    const matchFilter = filter === "All Streams" || stream.tag === filter;
    const matchSearch = `${stream.name} ${stream.game}`.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <>
      <PageIntro eyebrow="THE ARENA IS LIVE" title="Live Streams"
        description="Discover creators, watch gameplay and find your next favourite gaming channel." />

      <div className="live-feature">
        <div className="live-feature-art">
          <img src={liveHeroImage} alt="RIFTORA featured live gaming broadcast"
            className="live-feature-image" />
          <span className="live-pill"><i /> LIVE NOW</span>
          <div className="live-image-bottom">
            <span><Eye size={13} /> 12.4K Watching</span>
            <span className="live-status">LIVE</span>
          </div>
        </div>

        <div>
          <span className="eyebrow">FEATURED BROADCAST</span>
          <h2>Watch the action unfold.</h2>
          <p>Explore gaming sessions, squad challenges and creator broadcasts from the RIFTORA community.</p>
          <Link className="btn btn-primary" to="#live-list">
            Explore Streams <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="live-summary">
        <StatCard icon={Radio} value="05" label="Featured channels" />
        <StatCard icon={Eye} value="32.1K" label="Sample viewers" />
        <StatCard icon={Users} value="05" label="Top creators" />
      </div>

      <section className="section" id="live-list">
        <SectionTitle eyebrow="FIND YOUR CHANNEL" title="Browse Live Channels" />

        <label className="mobile-search">
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search streamers or games..." />
        </label>

        <div className="chips">
          {filters.map(item => (
            <button key={item} className={filter === item ? "chip-active" : ""}
              onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="live-layout">
          <div className="stream-grid">
            {shown.map(stream => <StreamCard key={stream.name} stream={stream} />)}
          </div>

          <aside className="side-widget">
            <h3><Crown size={17} /> Top Streamers</h3>
            {streams.map(stream => (
              <div className="streamer-row" key={stream.name}>
                <div className="avatar">{stream.name.slice(0, 2).toUpperCase()}</div>
                <b>{stream.name}</b>
                <span>{stream.viewers}</span>
              </div>
            ))}
            <h3 className="widget-gap">Streaming Schedule</h3>
            <p className="muted">Creator schedules are demo content and will be updated as channels are added.</p>
          </aside>
        </div>

        {shown.length === 0 && <div className="empty-state">No streams match your search.</div>}
      </section>

      <p className="demo-note">
        Stream cards are sample listings. Live playback and real viewer counts require a streaming provider integration.
      </p>
    </>
  );
}

/* =========================
   ESPORTS AND TOURNAMENTS
========================= */

function LeaderboardTable({ rows }) {
  return (
    <div className="leaderboard-table-wrap">
      <table className="leaderboard-table">
        <thead>
          <tr><th>Rank</th><th>Player</th><th>Game</th><th>Points</th><th>Wins</th></tr>
        </thead>
        <tbody>
          {rows.map(player => (
            <tr key={player.rank}>
              <td><b className="rank-number">#{player.rank}</b></td>
              <td>
                <div className="leader-player">
                  <span className="avatar">{player.player.slice(0, 2).toUpperCase()}</span>
                  <b>{player.player}</b>
                </div>
              </td>
              <td>{player.game}</td><td>{player.points}</td><td>{player.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Esports() {
  return (
    <>
      <PageIntro eyebrow="COMPETE AT THE HIGHEST LEVEL" title="Esports Arena"
        description="Follow tournaments, explore teams and discover the competitive side of gaming." />

      <section className="esports-banner">
        <div>
          <span className="eyebrow">THE RIFTORA SHOWDOWN</span>
          <h1>RISE. COMPETE. CONQUER.</h1>
          <p>Bring your squad, sharpen your skills and step into the arena.</p>
          <button className="btn btn-primary"
            onClick={() => alert("Tournament registration demo. Backend registration is not connected.")}>
            Register Interest <ArrowUpRight size={15} />
          </button>
        </div>
        <Trophy size={95} />
      </section>

      <section className="platform-stats section">
        <StatCard icon={Trophy} value="04" label="Featured tournaments" />
        <StatCard icon={Users} value="16" label="Demo teams" />
        <StatCard icon={Medal} value="08" label="Ranked players" />
        <StatCard icon={Calendar} value="2026" label="Season" />
      </section>

      <section className="section">
        <SectionTitle eyebrow="RISE TO THE CHALLENGE" title="Upcoming Tournaments" />
        <TournamentGrid />
      </section>

<section className="section">
  <SectionTitle eyebrow="THE COMPETITORS" title="Featured Teams" />

  <div className="team-grid">
    {teams.map((team, index) => (
      <article className="team-card" key={team.name}>

        <div className="team-card-image">
          <img src={team.image} alt={`${team.game} artwork`} />
        </div>

        <div className={`team-emblem team-${team.color}`}>
          <Shield size={32} />
        </div>

        <div className="team-card-content">
          <span className="eyebrow">TEAM #{index + 1}</span>

          <h3>{team.name}</h3>
          <p>{team.game}</p>

          <div className="team-stats">
            <span>
              <Users size={14} />
              {team.members} Members
            </span>

            <span>
              <Trophy size={14} />
              {team.wins} Wins
            </span>
          </div>
        </div>

      </article>
    ))}
  </div>
</section>

      <section className="section">
        <SectionTitle eyebrow="PLAYER SPOTLIGHT" title="Top Players"
          action={<Link className="text-link" to="/leaderboards">FULL RANKINGS <ArrowUpRight size={14} /></Link>} />
        <LeaderboardTable rows={rankings.slice(0, 5)} />
      </section>
    </>
  );
}

function AllTournaments() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Sports", "Gaming"];
  const filtered = tournaments.filter(item => filter === "All" || item.type === filter);

  return (
    <>
      <PageIntro eyebrow="THE RIFTORA COMPETITION ARENA" title="All Tournaments"
        description="Discover sports competitions, gaming championships and exciting tournaments." />

      <div className="tournament-feature-banner">
        <div>
          <span className="eyebrow">PLAY YOUR GAME. WIN YOUR ARENA.</span>
          <h2>Every competition has a champion.</h2>
          <p>Explore different sports and gaming tournaments.</p>
        </div>
        <Trophy size={70} />
      </div>

      <div className="chips tournament-filters">
        {filters.map(item => (
          <button key={item} className={filter === item ? "chip-active" : ""}
            onClick={() => setFilter(item)}>
            {item === "All" ? "All Tournaments" : item}
          </button>
        ))}
      </div>

      <SectionTitle eyebrow={`${filtered.length} TOURNAMENTS`}
        title={filter === "All" ? "Explore Competitions" : `${filter} Tournaments`} />
      <TournamentGrid items={filtered} />
    </>
  );
}

/* =========================
   COMMUNITY PAGE
========================= */

function Community() {
  const [posts, setPosts] = useState(initialPosts);
  const [text, setText] = useState("");
  const [topic, setTopic] = useState("General");
  const [filter, setFilter] = useState("All Posts");
  const [liked, setLiked] = useState([]);

  const visiblePosts = posts.filter(post => filter === "All Posts" || post.topic === filter);

  function publishPost() {
    if (!text.trim()) return;
    setPosts(current => [{
      id: Date.now(),
      name: "You",
      time: "Just now",
      topic,
      title: text.trim(),
      body: "",
      likes: 0,
      comments: 0
    }, ...current]);
    setText("");
  }

  return (
    <>
      <PageIntro eyebrow="YOUR PEOPLE. YOUR PLAY." title="Gaming Community"
        description="Share your gaming moments, discuss strategies, find teammates and connect with players." />

      <div className="community-highlights">
        <StatCard icon={Users} value="Players" label="Connect and collaborate" />
        <StatCard icon={MessageCircle} value="Discussions" label="Share your thoughts" />
        <StatCard icon={Trophy} value="Teams" label="Find your squad" />
      </div>

      <div className="community-layout">
        <aside className="filter-panel">
          <h3>Discover</h3>
          {["All Posts", "Game Discussion", "Tips & Guides", "Esports", "Team Recruitment", "General"].map(item => (
            <button key={item}
              className={`filter-option ${filter === item ? "selected" : ""}`}
              onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
          <h4>Community spaces</h4>
          <p className="muted">PUBG Players</p>
          <p className="muted">RPG Adventures</p>
          <p className="muted">Competitive Arena</p>
          <p className="muted">Casual Gaming</p>
        </aside>

        <section className="content-main">
          <div className="post-composer">
            <h3>Start a conversation</h3>
            <textarea value={text} onChange={e => setText(e.target.value)}
              placeholder="What's happening in your gaming world?" />
            <div className="composer-actions">
              <select value={topic} onChange={e => setTopic(e.target.value)}>
                {["General", "Game Discussion", "Tips & Guides", "Esports", "Team Recruitment"].map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <button className="btn btn-primary" disabled={!text.trim()} onClick={publishPost}>
                <Send size={15} /> Publish Post
              </button>
            </div>
          </div>

          <div className="community-feed-heading">
            <h2>{filter}</h2><span>{visiblePosts.length} posts</span>
          </div>

          {visiblePosts.map(post => {
            const isLiked = liked.includes(post.id);
            return (
              <article className="post-card" key={post.id}>
                <div className="post-author">
                  <div className="avatar">{post.name.slice(0, 2).toUpperCase()}</div>
                  <div><b>{post.name}</b><small>{post.time} · {post.topic}</small></div>
                </div>
                <h3>{post.title}</h3>
                {post.body && <p>{post.body}</p>}
                <div className="post-actions">
                  <button className={isLiked ? "liked" : ""}
                    onClick={() => setLiked(old => isLiked
                      ? old.filter(id => id !== post.id)
                      : [...old, post.id])}>
                    <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
                    {post.likes + (isLiked ? 1 : 0)}
                  </button>
                  <button onClick={() => alert("Comments are a frontend demo.")}>
                    <MessageCircle size={15} /> {post.comments} Comments
                  </button>
                  <button onClick={() => navigator.clipboard?.writeText(post.title)}>
                    <Share2 size={15} /> Share
                  </button>
                </div>
              </article>
            );
          })}

          {visiblePosts.length === 0 && (
            <div className="empty-state">No posts in this topic yet. Start the conversation!</div>
          )}
        </section>

        <aside className="side-widget">
          <h3><TrendingUp size={17} /> Trending Topics</h3>
          {["Battle Royale strategies", "Squad recruitment", "Gaming setups", "Esports predictions", "Open-world adventures"].map(item => (
            <p className="trending-topic" key={item}># {item}</p>
          ))}
          <h3 className="widget-gap">Community Guidelines</h3>
          <p className="muted">Be respectful, support fellow players and keep discussions friendly.</p>
        </aside>
      </div>
    </>
  );
}

/* =========================
   NEWS AND EVENTS
========================= */

function EventsPage() {
  const [type, setType] = useState("All Events");
  const types = ["All Events", "Tournament", "Community", "Meetup", "Festival"];
  const shown = events.filter(item => type === "All Events" || item.type === type);

  return (
    <>
      <PageIntro eyebrow="WHAT'S HAPPENING NEXT" title="Gaming Events"
        description="Keep track of tournaments, community sessions, meetups and special gaming events." />

      <div className="event-feature">
        <CalendarDays size={55} />
        <div>
          <span className="eyebrow">UPCOMING HIGHLIGHT</span>
          <h2>RIFTORA Winter Gaming Season</h2>
          <p>A season of friendly competition, community events and gaming sessions.</p>
        </div>
      </div>

      <div className="chips">
        {types.map(item => (
          <button key={item} className={type === item ? "chip-active" : ""}
            onClick={() => setType(item)}>{item}</button>
        ))}
      </div>
      <div className="event-list">
        {shown.map(item => <EventCard key={item.name} item={item} />)}
      </div>
    </>
  );
}


/* =========================
   PROFILE AND NOTIFICATIONS
========================= */

function Profile() {
  return (
    <div className="profile-layout">
      <aside className="filter-panel">
        <h3>MY PROFILE</h3>
        {["Overview", "My Games", "Achievements", "Favourites", "Settings"].map(item => (
          <button className="filter-option" key={item}>{item}</button>
        ))}
      </aside>

      <section className="content-main">
        <div className="profile-hero">
          <div className="avatar profile-avatar">HR</div>
          <div className="profile-name">
            <h1>HarishR <span className="verified">✓</span></h1>
            <p>Gaming Enthusiast · RIFTORA Member</p>
            <div className="profile-stats">
              <div><b>128</b><small>Followers</small></div>
              <div><b>64</b><small>Following</small></div>
              <div><b>2.4K</b><small>Matches</small></div>
              <div><b>4.8</b><small>Rating</small></div>
            </div>
          </div>
          <button className="btn btn-outline" onClick={() => alert("Profile editing demo.")}>Edit Profile</button>
        </div>

        <SectionTitle title="My Games" />
        <div className="game-grid">
          {games.slice(0, 4).map(game => <GameCard key={game.id} game={game} />)}
        </div>
      </section>
    </div>
  );
}

function Notifications() {
  const [read, setRead] = useState([]);

  const items = [
    ["trophy", "Esports Update", "RIFTORA tournament information has been updated.", "2m ago"],
    ["user", "Community", "A new discussion is trending in the community.", "20m ago"],
    ["video", "Live Stream", "A featured creator is broadcasting.", "1h ago"],
    ["game", "Game Discovery", "Explore the latest additions to the game library.", "Yesterday"]
  ];

  return (
    <section className="content-main notification-page">
      <SectionTitle eyebrow="STAY IN THE LOOP" title="Notifications"
        action={
          <button className="text-link" onClick={() => setRead(items.map((_, i) => i))}>
            MARK ALL AS READ
          </button>
        } />

      {items.map(([icon, title, body, time], index) => (
        <article className={`notification-card ${read.includes(index) ? "read" : ""}`} key={title}>
          <div className="notification-icon">
            {icon === "trophy" ? <Trophy /> :
              icon === "user" ? <Users /> :
                icon === "video" ? <Play /> : <Gamepad2 />}
          </div>
          <div><b>{title}</b><p>{body}</p><small>{time}</small></div>
          {!read.includes(index) && <i className="unread-dot" />}
        </article>
      ))}
    </section>
  );
}

/* =========================
   AUTHENTICATION
========================= */

function Auth({ signup = false }) {
  const [show, setShow] = useState(false);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-form">
          <Logo />
          <span className="eyebrow">WELCOME TO THE NEXT REALM</span>
          <h1>{signup ? "Create Account" : "Welcome Back"}</h1>
          <p>{signup ? "Join the RIFTORA gaming community" : "Log in to continue your gaming journey"}</p>

          <form onSubmit={e => {
            e.preventDefault();
            alert("Demo only: authentication is not connected to a backend.");
          }}>
            {signup && <input required placeholder="Username" />}
            <input required type={signup ? "email" : "text"}
              placeholder={signup ? "Email" : "Email or Username"} />

            <div className="password-field">
              <input required type={show ? "text" : "password"} placeholder="Password" />
              <button type="button" onClick={() => setShow(v => !v)}>
                {show ? "HIDE" : "SHOW"}
              </button>
            </div>

            {signup && <input required type="password" placeholder="Confirm Password" />}

            <div className="auth-options">
              <label>
                <input type="checkbox" />
                {signup ? "I agree to the Terms & Privacy" : "Remember me"}
              </label>
            </div>

            <button className="btn btn-primary auth-submit">
              {signup ? "Sign Up" : "Log In"}
            </button>
          </form>

          <div className="auth-switch">
            {signup ? "Already have an account? " : "Don't have an account? "}
            <Link to={signup ? "/login" : "/signup"}>{signup ? "Log In" : "Sign Up"}</Link>
          </div>
        </div>

        <div className="auth-art">
          <div className="auth-art-glow" />
          <span>RIFTORA / PLAYER ACCESS</span>
          <h2>{signup ? "YOUR NEXT REALM AWAITS" : "READY TO RETURN?"}</h2>
          <p>PLAY. WATCH. COMPETE. CONNECT.</p>
        </div>
      </div>
    </div>
  );
}

/* =========================
   ABOUT AND CONTACT
========================= */

function About() {
  return (
    <>
      <PageIntro eyebrow="WELCOME TO RIFTORA" title="One Universe. Endless Play."
        description="RIFTORA is a gaming platform concept bringing discovery, streaming, esports and community together in one place." />

      <div className="about-grid">
        <div><Gamepad2 size={35} /><h2>Discover</h2><p>Explore games, genres and experiences from across the gaming universe.</p></div>
        <div><Radio size={35} /><h2>Watch</h2><p>Find creators, broadcasts and gameplay worth tuning into.</p></div>
        <div><Trophy size={35} /><h2>Compete</h2><p>Follow tournaments, teams, player rankings and esports events.</p></div>
        <div><Users size={35} /><h2>Connect</h2><p>Share your passion and meet players who love the same games.</p></div>
      </div>
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageIntro eyebrow="GET IN TOUCH" title="Contact RIFTORA"
        description="Have feedback, ideas or questions? Send us a message." />

      <form className="contact-form" onSubmit={e => {
        e.preventDefault();
        setSent(true);
      }}>
        <label>Your name<input required placeholder="Enter your name" /></label>
        <label>Email address<input required type="email" placeholder="Enter your email" /></label>
        <label>Subject<input required placeholder="What is this about?" /></label>
        <label>Message<textarea required rows="6" placeholder="Write your message..." /></label>

        <button className="btn btn-primary">Send Message <Send size={15} /></button>
        {sent && (
          <p className="success-message">
            Thanks! This demo form is ready, but message delivery needs a backend connection.
          </p>
        )}
      </form>
    </>
  );
}

/* =========================
   MAIN ROUTES
========================= */

export default function App() {
  const location = useLocation();
  const isAuth = ["/login", "/signup"].includes(location.pathname);

  if (isAuth) {
    return (
      <Routes>
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth signup />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:id" element={<GameDetails />} />
        <Route path="/live" element={<LivePage />} />
        <Route path="/esports" element={<Esports />} />
        <Route path="/community" element={<Community />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tournaments" element={<AllTournaments />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
