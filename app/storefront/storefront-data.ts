export type StorefrontProduct = {
  sku: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  swatch: string;
  imageSrc?: string;
  tiktokListingId: string;
  inventoryStatus: "In stock" | "Low stock" | "Selling fast";
  tags: string[];
};

export type StorefrontCreator = {
  id: string;
  handle: string;
  name: string;
  niche: string;
  followers: string;
  conversion: string;
  avatarTone: string;
  avatarSrc?: string;
  bio: string;
};

export type UGCAsset = {
  id: string;
  tiktokVideoId: string;
  creatorId: string;
  caption: string;
  thumbnailTone: string;
  thumbnailSrc?: string;
  heroSrc?: string;
  trendScore: number;
  linkedSkus: string[];
  linkedTikTokShopProductId: string;
  moderationStatus: "approved" | "pending";
  views: string;
};

export const storefrontProducts: StorefrontProduct[] = [
  {
    sku: "FB-TECH-1001",
    title: "Glow Pop LED Strip Lights",
    category: "Tech",
    price: 5.55,
    rating: 4.8,
    swatch: "#00a6ff",
    imageSrc: "/stitch-assets/product-keyboard.jpg",
    tiktokListingId: "TT-FB-9001",
    inventoryStatus: "Selling fast",
    tags: ["Dorm refresh", "Creator favorite", "Ships from TikTok order"],
  },
  {
    sku: "FB-BEAUTY-2204",
    title: "Berry Cloud Lip Mask Duo",
    category: "Beauty",
    price: 4.25,
    rating: 4.7,
    swatch: "#ff4fa3",
    imageSrc: "/stitch-assets/product-beauty-container.jpg",
    tiktokListingId: "TT-FB-9002",
    inventoryStatus: "In stock",
    tags: ["GRWM", "Bundle ready", "Approved listing"],
  },
  {
    sku: "FB-ROOM-3188",
    title: "Mini Mushroom Desk Lamp",
    category: "Room",
    price: 5.0,
    rating: 4.9,
    swatch: "#ffe04f",
    imageSrc: "/stitch-assets/product-stationery.jpg",
    tiktokListingId: "TT-FB-9003",
    inventoryStatus: "Low stock",
    tags: ["Cozy setup", "Low stock", "TikTok eligible"],
  },
  {
    sku: "FB-CANDY-4410",
    title: "Sour Blast Candy Flight",
    category: "Candy",
    price: 3.75,
    rating: 4.6,
    swatch: "#65d45e",
    imageSrc: "/stitch-assets/product-candy-flatlay.jpg",
    tiktokListingId: "TT-FB-9004",
    inventoryStatus: "In stock",
    tags: ["Taste test", "Party table", "Creator bundle"],
  },
  {
    sku: "FB-SPORT-5501",
    title: "Neon Paddle Ball Set",
    category: "Sports",
    price: 5.0,
    rating: 4.5,
    swatch: "#ff7a1a",
    imageSrc: "/stitch-assets/ugc-fitness.jpg",
    tiktokListingId: "TT-FB-9005",
    inventoryStatus: "In stock",
    tags: ["Backyard", "Weekend pick", "Shop the look"],
  },
];

export const storefrontCreators: StorefrontCreator[] = [
  {
    id: "mika",
    handle: "@mikafinds",
    name: "Mika Torres",
    niche: "Room resets + cozy tech",
    followers: "482K",
    conversion: "8.4%",
    avatarTone: "#00a6ff",
    avatarSrc: "/stitch-assets/creator-lexi.jpg",
    bio: "Makes small-space room refreshes feel quick, bright, and affordable.",
  },
  {
    id: "jay",
    handle: "@jaytriesit",
    name: "Jay Brooks",
    niche: "Candy reviews + party hauls",
    followers: "319K",
    conversion: "6.9%",
    avatarTone: "#65d45e",
    avatarSrc: "/stitch-assets/avatar-leo.jpg",
    bio: "Turns snack flights, party tables, and challenge videos into shoppable moments.",
  },
  {
    id: "nia",
    handle: "@niaglowup",
    name: "Nia Chen",
    niche: "Beauty under $5",
    followers: "611K",
    conversion: "9.1%",
    avatarTone: "#ff4fa3",
    avatarSrc: "/stitch-assets/avatar-sarah.jpg",
    bio: "Builds fast GRWM routines around low-price beauty finds and seasonal bundles.",
  },
];

export const ugcAssets: UGCAsset[] = [
  {
    id: "vid-room-reset",
    tiktokVideoId: "7421903301",
    creatorId: "mika",
    caption: "Dorm desk reset with a $5 glow-up trio.",
    thumbnailTone: "#00a6ff",
    thumbnailSrc: "/stitch-assets/hero-storefront.jpg",
    heroSrc: "/stitch-assets/hero-storefront.jpg",
    trendScore: 98,
    linkedSkus: ["FB-TECH-1001", "FB-ROOM-3188"],
    linkedTikTokShopProductId: "TT-FB-9001",
    moderationStatus: "approved",
    views: "2.4M",
  },
  {
    id: "vid-lip-mask",
    tiktokVideoId: "7421903302",
    creatorId: "nia",
    caption: "GRWM: berry lip mask that fits in a mini bag.",
    thumbnailTone: "#ff4fa3",
    thumbnailSrc: "/stitch-assets/ugc-headphones.jpg",
    trendScore: 94,
    linkedSkus: ["FB-BEAUTY-2204"],
    linkedTikTokShopProductId: "TT-FB-9002",
    moderationStatus: "approved",
    views: "1.8M",
  },
  {
    id: "vid-candy-flight",
    tiktokVideoId: "7421903303",
    creatorId: "jay",
    caption: "Ranking the sour candy flight before movie night.",
    thumbnailTone: "#65d45e",
    thumbnailSrc: "/stitch-assets/product-candy-flatlay.jpg",
    trendScore: 90,
    linkedSkus: ["FB-CANDY-4410"],
    linkedTikTokShopProductId: "TT-FB-9004",
    moderationStatus: "approved",
    views: "934K",
  },
  {
    id: "vid-backyard",
    tiktokVideoId: "7421903304",
    creatorId: "jay",
    caption: "Backyard games haul: every pick is TikTok Shop mapped.",
    thumbnailTone: "#ff7a1a",
    thumbnailSrc: "/stitch-assets/ugc-fitness.jpg",
    trendScore: 86,
    linkedSkus: ["FB-SPORT-5501", "FB-CANDY-4410"],
    linkedTikTokShopProductId: "TT-FB-9005",
    moderationStatus: "approved",
    views: "768K",
  },
  {
    id: "vid-lamp",
    tiktokVideoId: "7421903305",
    creatorId: "mika",
    caption: "The tiny lamp everyone asks about in my setup tour.",
    thumbnailTone: "#ffe04f",
    thumbnailSrc: "/stitch-assets/ugc-desk.jpg",
    trendScore: 83,
    linkedSkus: ["FB-ROOM-3188"],
    linkedTikTokShopProductId: "TT-FB-9003",
    moderationStatus: "pending",
    views: "512K",
  },
];

export function getCreator(id: string) {
  return storefrontCreators.find((creator) => creator.id === id);
}

export function getProduct(sku: string) {
  return storefrontProducts.find((product) => product.sku === sku);
}

export function getCreatorAssets(creatorId: string) {
  return ugcAssets.filter((asset) => asset.creatorId === creatorId);
}

export function getProductAssets(sku: string) {
  return ugcAssets.filter((asset) => asset.linkedSkus.includes(sku));
}
