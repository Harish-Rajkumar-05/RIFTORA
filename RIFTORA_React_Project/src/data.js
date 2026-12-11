
import footballChampionshipImage from "./assets/riftora-football-championship.png";

/* --------------------------------
   GAMES
--------------------------------- */

const gameCatalog = [
  {
    id: 1,
    name: "PUBG BATTLEGROUNDS",
    genre: "Battle Royale",
    rating: "4.7",
    platform: "PC",
    category: "Battle Royale",
    art: "pubg",
    tone: "sand",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/578080/capsule_616x353.jpg",
    developer: "KRAFTON",
    releaseDate: "2017",
    description: "Enter an intense battle royale experience where survival, strategy and teamwork decide the winner."
  },
  {
    id: 2,
    name: "APEX LEGENDS",
    genre: "Hero Shooter",
    rating: "4.6",
    platform: "PC",
    category: "Action",
    art: "apex",
    tone: "orange",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/capsule_616x353.jpg",
    developer: "Respawn Entertainment",
    releaseDate: "2019",
    description: "Choose your legend, master unique abilities and compete in a fast-paced battle royale."
  },
  {
    id: 3,
    name: "CALL OF DUTY: WARZONE",
    genre: "Battle Royale",
    rating: "4.7",
    platform: "PC",
    category: "Shooter",
    art: "warzone",
    tone: "olive",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1962663/capsule_616x353.jpg",
    developer: "Activision",
    releaseDate: "2022",
    description: "Experience intense large-scale combat with tactical gameplay and competitive multiplayer action."
  },
  {
    id: 4,
    name: "GRAND THEFT AUTO V",
    genre: "Open World",
    rating: "4.9",
    platform: "PC",
    category: "Adventure",
    art: "gta",
    tone: "green",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/271590/capsule_616x353.jpg",
    developer: "Rockstar Games",
    releaseDate: "2015",
    description: "Explore Los Santos, experience an action-packed story and enjoy a massive open-world environment."
  },
  {
    id: 5,
    name: "CYBERPUNK 2077",
    genre: "Action RPG",
    rating: "4.8",
    platform: "PC",
    category: "RPG",
    art: "cyberpunk",
    tone: "yellow",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg",
    developer: "CD Projekt Red",
    releaseDate: "2020",
    description: "Explore Night City, a futuristic open world filled with technology, danger and unforgettable characters."
  },
  {
    id: 6,
    name: "ELDEN RING",
    genre: "Action RPG",
    rating: "4.9",
    platform: "PC",
    category: "RPG",
    art: "elden",
    tone: "gold",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/capsule_616x353.jpg",
    developer: "FromSoftware",
    releaseDate: "2022",
    description: "Discover a mysterious fantasy world filled with challenging enemies, exploration and powerful bosses."
  },
  {
    id: 7,
    name: "eFOOTBALL",
    genre: "Football Simulation",
    rating: "4.7",
    platform: "PC",
    category: "Sports",
    art: "efootball",
    tone: "blue",
    image: "https://i0.wp.com/www.vga4a.com/wp-content/uploads/eFootball-2026.webp?fit=1200%2C675&ssl=1",
    developer: "Konami",
    releaseDate: "2021",
    description: "Build your dream football team and experience competitive football matches against players worldwide."
  },
  {
    id: 8,
    name: "GARENA FREE FIRE",
    genre: "Battle Royale",
    rating: "4.6",
    platform: "Mobile / PC",
    category: "Battle Royale",
    art: "freefire",
    tone: "orange",
    image: "https://cdn.wildflamestudio.com/common/web_event/official2.ff.garena.all/202210/82fe305f7dbb9f25e68996f8f719e576.jpg",
    developer: "Garena",
    releaseDate: "2017",
    description: "Survive fast-paced battle royale matches, collect equipment and become the last player standing."
  },
  {
    id: 9,
    name: "COUNTER-STRIKE 2",
    genre: "Tactical Shooter",
    rating: "4.8",
    platform: "PC",
    category: "Shooter",
    art: "cs2",
    tone: "orange",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/730/capsule_616x353.jpg",
    developer: "Valve",
    releaseDate: "2023",
    description: "Compete in tactical team-based matches where precision, strategy and teamwork matter."
  },
  {
    id: 10,
    name: "DOTA 2",
    genre: "MOBA",
    rating: "4.8",
    platform: "PC",
    category: "MOBA",
    art: "dota",
    tone: "red",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/570/capsule_616x353.jpg",
    developer: "Valve",
    releaseDate: "2013",
    description: "Choose from a huge roster of heroes and battle opponents in strategic five-versus-five matches."
  },
  {
    id: 11,
    name: "ROCKET LEAGUE",
    genre: "Sports Racing",
    rating: "4.7",
    platform: "PC / Console",
    category: "Sports",
    art: "rocket",
    tone: "blue",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/252950/capsule_616x353.jpg",
    developer: "Psyonix",
    releaseDate: "2015",
    description: "Combine football and high-speed cars in an exciting competitive multiplayer experience."
  },
  {
    id: 12,
    name: "RAINBOW SIX SIEGE",
    genre: "Tactical Shooter",
    rating: "4.6",
    platform: "PC / Console",
    category: "Shooter",
    art: "rainbow",
    tone: "blue",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/359550/capsule_616x353.jpg",
    developer: "Ubisoft",
    releaseDate: "2015",
    description: "Master tactical operations, use unique operators and coordinate with your team."
  },
  {
    id: 13,
    name: "FORZA HORIZON 5",
    genre: "Open World Racing",
    rating: "4.8",
    platform: "PC / Xbox",
    category: "Racing",
    art: "forza",
    tone: "yellow",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/capsule_616x353.jpg",
    developer: "Playground Games",
    releaseDate: "2021",
    description: "Explore the beautiful landscapes of Mexico and compete in an exciting open-world racing festival."
  },
  {
    id: 14,
    name: "HOGWARTS LEGACY",
    genre: "Action RPG",
    rating: "4.7",
    platform: "PC / Console",
    category: "Adventure",
    art: "hogwarts",
    tone: "purple",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/990080/capsule_616x353.jpg",
    developer: "Avalanche Software",
    releaseDate: "2023",
    description: "Experience life as a student at Hogwarts and explore a magical open world."
  },
  {
    id: 15,
    name: "RED DEAD REDEMPTION 2",
    genre: "Open World Adventure",
    rating: "4.9",
    platform: "PC / Console",
    category: "Adventure",
    art: "rdr2",
    tone: "red",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg",
    developer: "Rockstar Games",
    releaseDate: "2019",
    description: "Experience an immersive western adventure through a vast world filled with stories and exploration."
  },
  {
    id: 16,
    name: "THE WITCHER 3",
    genre: "Fantasy RPG",
    rating: "4.9",
    platform: "PC / Console",
    category: "RPG",
    art: "witcher",
    tone: "grey",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/292030/capsule_616x353.jpg",
    developer: "CD Projekt Red",
    releaseDate: "2015",
    description: "Become Geralt of Rivia and explore a fantasy world filled with monsters, quests and difficult choices."
  },
  {
    id: 17,
    name: "HELLDIVERS 2",
    genre: "Co-op Shooter",
    rating: "4.7",
    platform: "PC / PS5",
    category: "Shooter",
    art: "helldivers",
    tone: "orange",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/553850/capsule_616x353.jpg",
    developer: "Arrowhead Game Studios",
    releaseDate: "2024",
    description: "Join the fight for Super Earth in intense cooperative missions against alien threats."
  },
  {
    id: 18,
    name: "STARDEW VALLEY",
    genre: "Farming Simulation",
    rating: "4.9",
    platform: "PC / Mobile",
    category: "Simulation",
    art: "stardew",
    tone: "green",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/413150/capsule_616x353.jpg",
    developer: "ConcernedApe",
    releaseDate: "2016",
    description: "Build your dream farm, grow crops, meet villagers and enjoy a relaxing countryside adventure."
  },
  {
    id: 19,
    name: "TERRARIA",
    genre: "Sandbox Adventure",
    rating: "4.8",
    platform: "PC / Mobile",
    category: "Adventure",
    art: "terraria",
    tone: "green",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/105600/capsule_616x353.jpg",
    developer: "Re-Logic",
    releaseDate: "2011",
    description: "Dig, build, explore and fight your way through a massive procedurally generated world."
  },
  {
    id: 20,
    name: "LEFT 4 DEAD 2",
    genre: "Co-op Zombie Shooter",
    rating: "4.8",
    platform: "PC",
    category: "Shooter",
    art: "left4dead",
    tone: "red",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/550/capsule_616x353.jpg",
    developer: "Valve",
    releaseDate: "2009",
    description: "Team up with friends and fight through hordes of infected in a cooperative survival shooter."
  },
  {
    id: 21,
    name: "OVERWATCH 2",
    genre: "Hero Shooter",
    rating: "4.5",
    platform: "PC / Console",
    category: "Shooter",
    art: "overwatch",
    tone: "orange",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2357570/capsule_616x353.jpg",
    developer: "Blizzard Entertainment",
    releaseDate: "2022",
    description: "Choose powerful heroes and compete in team-based objective matches."
  },
  {
    id: 22,
    name: "MARVEL RIVALS",
    genre: "Superhero Shooter",
    rating: "4.7",
    platform: "PC / Console",
    category: "Action",
    art: "marvel",
    tone: "red",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2767030/capsule_616x353.jpg",
    developer: "NetEase Games",
    releaseDate: "2024",
    description: "Build superhero teams and battle in action-packed matches featuring iconic Marvel characters."
  },
  {
    id: 23,
    name: "SEA OF THIEVES",
    genre: "Pirate Adventure",
    rating: "4.6",
    platform: "PC / Console",
    category: "Adventure",
    art: "sea",
    tone: "blue",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1172620/capsule_616x353.jpg",
    developer: "Rare",
    releaseDate: "2018",
    description: "Sail across a shared pirate world, discover treasure and explore the seas with your crew."
  },
  {
    id: 24,
    name: "MONSTER HUNTER WILDS",
    genre: "Action RPG",
    rating: "4.7",
    platform: "PC / Console",
    category: "RPG",
    art: "monsterhunter",
    tone: "sand",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2246340/capsule_616x353.jpg",
    developer: "Capcom",
    releaseDate: "2025",
    description: "Track powerful monsters, craft equipment and explore a dynamic wilderness."
  },
  {
    id: 25,
    name: "BALDUR'S GATE 3",
    genre: "Fantasy RPG",
    rating: "4.9",
    platform: "PC / Console",
    category: "RPG",
    art: "baldurs",
    tone: "purple",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/capsule_616x353.jpg",
    developer: "Larian Studios",
    releaseDate: "2023",
    description: "Shape your own fantasy adventure through tactical combat, exploration and meaningful choices."
  },
  {
    id: 26,
    name: "BLACK MYTH: WUKONG",
    genre: "Action RPG",
    rating: "4.8",
    platform: "PC / PS5",
    category: "RPG",
    art: "wukong",
    tone: "gold",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2358720/capsule_616x353.jpg",
    developer: "Game Science",
    releaseDate: "2024",
    description: "Become the Destined One and explore a stunning fantasy world inspired by Chinese mythology."
  },
  {
    id: 27,
    name: "GOD OF WAR RAGNARÖK",
    genre: "Action Adventure",
    rating: "4.9",
    platform: "PC / PS5",
    category: "Adventure",
    art: "godofwar",
    tone: "blue",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/capsule_616x353.jpg",
    developer: "Santa Monica Studio",
    releaseDate: "2024",
    description: "Join Kratos and Atreus on an epic journey through the Nine Realms as Ragnarök approaches."
  },
  {
    id: 28,
    name: "MINECRAFT",
    genre: "Sandbox",
    rating: "4.9",
    platform: "PC / Console / Mobile",
    category: "Simulation",
    art: "minecraft",
    tone: "green",
    image: "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/screenshots/PDP-Gallery_OV_2_16x9.jpg",
    developer: "Mojang Studios",
    releaseDate: "2011",
    description: "Explore endless worlds, gather resources, build anything you imagine and survive exciting adventures."
  }
];

const popularityOrder = [
  8, 9, 10, 1, 2, 3, 28, 4, 5, 13, 6, 15, 16, 21,
  22, 24, 26, 27, 25, 12, 7, 11, 14, 17, 18, 19, 20, 23
];

export const games = [...gameCatalog].sort(
  (a, b) => popularityOrder.indexOf(a.id) - popularityOrder.indexOf(b.id)
);

/* --------------------------------
   STREAMS
--------------------------------- */

export const streams = [
  {
    id: 1,
    gameId: 7,
    name: "ShadowWolf",
    game: "eFootball Live Match",
    viewers: "12.4K",
    art: "stream-one",
    tag: "eFOOTBALL",
    videoSearch: "https://www.youtube.com/results?search_query=eFootball+gameplay+live"
  },
  {
    id: 2,
    gameId: 11,
    name: "PixelGamer",
    game: "Rocket League Competitive",
    viewers: "8.1K",
    art: "stream-two",
    tag: "ROCKET LEAGUE",
    videoSearch: "https://www.youtube.com/results?search_query=Rocket+League+gameplay+live"
  },
  {
    id: 3,
    gameId: 1,
    name: "RoguePlayz",
    game: "PUBG Ranked Battle",
    viewers: "5.6K",
    art: "stream-three",
    tag: "PUBG",
    videoSearch: "https://www.youtube.com/results?search_query=PUBG+gameplay+live"
  },
  {
    id: 4,
    gameId: 16,
    name: "ZenithFPS",
    game: "The Witcher 3 Adventure",
    viewers: "3.2K",
    art: "stream-four",
    tag: "THE WITCHER 3",
    videoSearch: "https://www.youtube.com/results?search_query=The+Witcher+3+gameplay"
  },
  {
    id: 5,
    gameId: 3,
    name: "NovaCast",
    game: "Call of Duty Warzone",
    viewers: "2.8K",
    art: "stream-five",
    tag: "CALL OF DUTY",
    videoSearch: "https://www.youtube.com/results?search_query=Call+of+Duty+Warzone+gameplay+live"
  }
];

/* --------------------------------
   TOURNAMENTS
--------------------------------- */

const getGameImage = (gameId) =>
  games.find((game) => game.id === gameId)?.image || "";

export const tournaments = [
  {
    id: 1,
    name: "RIFTORA CAR RACING CUP",
    date: "DEC 18",
    type: "Sports",
    category: "Car Racing",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
  },
  {
    id: 2,
    name: "RIFTORA FOOTBALL CHAMPIONSHIP",
    date: "DEC 22",
    type: "Sports",
    category: "Football",
    tone: "green",
    image: footballChampionshipImage
  },
  {
    id: 3,
    name: "RIFTORA CRICKET CUP",
    date: "JAN 05",
    type: "Sports",
    category: "Cricket",
    tone: "blue",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900"
  },
  {
    id: 4,
    name: "BASKETBALL SHOWDOWN",
    date: "JAN 08",
    type: "Sports",
    category: "Basketball",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900"
  },
  {
    id: 5,
    name: "eFOOTBALL CHAMPIONSHIP",
    date: "JAN 12",
    type: "Gaming",
    category: "eFootball",
    tone: "blue",
    image: "https://i0.wp.com/www.vga4a.com/wp-content/uploads/eFootball-2026.webp?fit=1200%2C675&ssl=1"
  },
  {
    id: 6,
    name: "PUBG PRO LEAGUE",
    date: "JAN 15",
    type: "Gaming",
    category: "PUBG",
    tone: "sand",
    gameId: 1,
    image: getGameImage(1)
  },
  {
    id: 7,
    name: "FREE FIRE CUP",
    date: "JAN 18",
    type: "Gaming",
    category: "Free Fire",
    tone: "red",
    gameId: 8,
    image: getGameImage(8)
  },
  {
    id: 8,
    name: "APEX CHAMPIONSHIP",
    date: "JAN 22",
    type: "Gaming",
    category: "Apex Legends",
    tone: "orange",
    gameId: 2,
    image: getGameImage(2)
  },
  {
    id: 9,
    name: "ROCKET LEAGUE CUP",
    date: "JAN 25",
    type: "Gaming",
    category: "Rocket League",
    tone: "blue",
    gameId: 11,
    image: getGameImage(11)
  },
  {
    id: 10,
    name: "CS2 GLOBAL SHOWDOWN",
    date: "JAN 28",
    type: "Gaming",
    category: "Counter-Strike 2",
    tone: "green",
    gameId: 9,
    image: getGameImage(9)
  }
];

/* --------------------------------
   NAVIGATION
--------------------------------- */

export const navItems = [
  ["Home", "/"],
  ["Games", "/games"],
  ["Live", "/live"],
  ["Esports", "/esports"],
  ["Community", "/community"]
];
