import { useState } from "react";

type MenuItem = {
  name: string;
  price: number;
  img?: string;
  ingredients?: string;
};

type Section = {
  id: string;
  title: string;
  jp: string;
  emoji: string;
  note?: string;
  hero?: string;
  items: MenuItem[];
};

const menuSections: Section[] = [
  {
    id: "lunch",
    title: "Lunch Specials",
    jp: "ランチスペシャル",
    emoji: "🌸",
    note: "Available during lunch hours",
    hero: "/food/tuna-roll.jpg",
    items: [
      { name: "Chicken Teriyaki", price: 10.95, img: "/food/chicken-teriyaki.jpg", ingredients: "grilled chicken, teriyaki glaze, steamed rice, garden salad" },
      { name: "Beef Teriyaki", price: 12.95, img: "/food/beef-teriyaki.jpg", ingredients: "sliced beef, sweet teriyaki sauce, steamed rice, salad" },
      { name: "Salmon Teriyaki", price: 12.95, img: "/food/salmon-teriyaki.jpg", ingredients: "fresh salmon fillet, teriyaki glaze, rice, salad" },
      { name: "Spicy Chicken", price: 11.95, img: "/food/spicy-chicken.jpg", ingredients: "chicken, spicy chili sauce, sesame, green onion, rice" },
      { name: "Shrimp Tempura", price: 12.95, img: "/food/shrimp-tempura.jpg", ingredients: "tiger shrimp, light tempura batter, dipping sauce, rice" },
      { name: "Two California Roll", price: 8.50, img: "/food/california-roll.jpg", ingredients: "crabmeat, avocado, cucumber, tobiko, nori" },
      { name: "Two Tuna Roll", price: 8.50, img: "/food/tuna-roll.jpg", ingredients: "fresh tuna, sushi rice, nori, sesame seeds" },
      { name: "California & Salmon Skin Roll", price: 8.95, img: "/food/salmon-skin-roll.jpg", ingredients: "crabmeat, avocado, salmon skin, cucumber, nori" },
      { name: "California & Spicy Tuna Roll", price: 8.95, img: "/food/spicy-tuna-roll.jpg", ingredients: "crabmeat, avocado, spicy tuna, sriracha, nori" },
      { name: "California & Spicy Salmon Roll", price: 8.95, img: "/food/spicy-salmon-roll.jpg", ingredients: "crabmeat, avocado, spicy salmon, cucumber, nori" },
      { name: "Sushi Regular Lunch", price: 10.95, img: "/food/sushi-lunch.jpg", ingredients: "chef's selection of nigiri, miso soup" },
      { name: "Sushi Deluxe Lunch", price: 12.95, img: "/food/sushi-deluxe.jpg", ingredients: "premium nigiri selection, tuna, salmon, yellowtail" },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    jp: "前菜",
    emoji: "🥢",
    hero: "/food/gyoza.jpg",
    items: [
      { name: "Shumai", price: 5.95, img: "/food/shumai.jpg", ingredients: "shrimp & pork, wonton wrapper, steamed, ponzu dip" },
      { name: "Gyoza", price: 5.95, img: "/food/gyoza.jpg", ingredients: "pork, cabbage, ginger, garlic, pan-fried, dipping sauce" },
      { name: "Edamame", price: 4.95, img: "/food/edamame.jpg", ingredients: "salted steamed soybeans, sea salt" },
      { name: "Kani Salad", price: 6.50, img: "/food/kani-salad.jpg", ingredients: "crabmeat, cucumber, masago, mayo dressing" },
      { name: "Beef Negimaki", price: 7.95, img: "/food/beef-negimaki.jpg", ingredients: "thinly sliced beef, scallion, teriyaki glaze, sesame" },
      { name: "Ebi-Su", price: 7.95, img: "/food/ebi-su.jpg", ingredients: "shrimp, spicy sauce, avocado, masago" },
      { name: "Sunomono", price: 8.95, img: "/food/sunomono.jpg", ingredients: "cucumber, rice vinegar, sesame, light ponzu dressing" },
      { name: "Tako-Su", price: 8.95, img: "/food/octopus-nigiri.jpg", ingredients: "octopus, cucumber, rice vinegar, sesame dressing" },
      { name: "Sushi (4 pcs)", price: 8.95, img: "/food/sushi-4pcs.jpg", ingredients: "chef's choice nigiri, wasabi, pickled ginger" },
      { name: "Sashimi (6 pcs)", price: 11.95, img: "/food/sashimi.jpg", ingredients: "fresh sliced fish, wasabi, ginger, daikon radish" },
      { name: "Shrimp Tempura (3 pcs)", price: 8.95, img: "/food/shrimp-tempura-app.jpg", ingredients: "tiger shrimp, tempura batter, tentsuyu dipping sauce" },
      { name: "Soft Shell Crab Tempura", price: 10.95, img: "/food/soft-shell-crab.jpg", ingredients: "whole soft shell crab, light batter, spicy mayo" },
      { name: "Tatsutage", price: 7.95, img: "/food/tatsutage.jpg", ingredients: "marinated fried chicken, ginger, soy, lemon" },
      { name: "Tuna Tataki", price: 10.95, img: "/food/tuna-tataki.jpg", ingredients: "seared ahi tuna, ponzu, scallion, grated ginger" },
      { name: "Tuna Tartar", price: 9.95, img: "/food/tuna-tartar.jpg", ingredients: "diced tuna, avocado, sesame oil, tobiko, wonton chip" },
    ],
  },
  {
    id: "soups-salads",
    title: "Soups & Salads",
    jp: "スープ・サラダ",
    emoji: "🍜",
    hero: "/food/miso-soup.jpg",
    items: [
      { name: "Miso Soup", price: 2.50, img: "/food/miso-soup.jpg", ingredients: "white miso, tofu, wakame seaweed, scallion, dashi" },
      { name: "Miso Soup w/Mushroom", price: 3.25, img: "/food/miso-mushroom.jpg", ingredients: "white miso, shiitake mushroom, tofu, scallion" },
      { name: "Miso Soup w/Shumai", price: 3.95, img: "/food/miso-shumai.jpg", ingredients: "white miso, shrimp shumai, tofu, scallion" },
      { name: "Green Salad", price: 3.75, img: "/food/green-salad.jpg", ingredients: "mixed greens, cucumber, tomato, ginger dressing" },
      { name: "Avocado Salad", price: 5.25, img: "/food/avocado-salad.jpg", ingredients: "fresh avocado, mixed greens, sesame dressing, tobiko" },
      { name: "Seaweed Salad", price: 5.75, img: "/food/seaweed-salad.jpg", ingredients: "wakame, sesame oil, rice vinegar, chili flakes, sesame seeds" },
      { name: "Shrimp Salad", price: 6.25, img: "/food/shrimp-salad.jpg", ingredients: "poached shrimp, mixed greens, avocado, ponzu dressing" },
    ],
  },
  {
    id: "teriyaki",
    title: "Teriyaki",
    jp: "照り焼き",
    emoji: "🔥",
    note: "Served with steamed rice and garden salad",
    hero: "/food/salmon-teriyaki.jpg",
    items: [
      { name: "Chicken Teriyaki", price: 14.95, img: "/food/chicken-teriyaki.jpg", ingredients: "grilled chicken, house teriyaki glaze, sesame, scallion" },
      { name: "Beef Teriyaki", price: 21.95, img: "/food/beef-teriyaki.jpg", ingredients: "sliced beef sirloin, sweet teriyaki sauce, sesame seeds" },
      { name: "Salmon Teriyaki", price: 17.95, img: "/food/salmon-teriyaki.jpg", ingredients: "fresh salmon fillet, teriyaki glaze, ginger, sesame" },
      { name: "Shrimp Teriyaki", price: 17.95, img: "/food/shrimp-teriyaki.jpg", ingredients: "tiger shrimp, teriyaki glaze, scallion, sesame" },
      { name: "Tofu Teriyaki", price: 14.95, img: "/food/tofu-teriyaki.jpg", ingredients: "firm tofu, teriyaki glaze, sesame seeds, scallion" },
      { name: "Lobster Teriyaki", price: 23.95, img: "/food/lobster-teriyaki.jpg", ingredients: "whole lobster tail, sweet teriyaki, butter, scallion" },
      { name: "Tuna Teriyaki", price: 17.95, img: "/food/tuna-teriyaki.jpg", ingredients: "ahi tuna steak, teriyaki glaze, sesame, daikon" },
      { name: "Scallop Teriyaki", price: 19.95, img: "/food/scallop-teriyaki.jpg", ingredients: "sea scallops, teriyaki glaze, sesame seeds, microgreens" },
      { name: "Broiled Eel Teriyaki", price: 23.95, img: "/food/eel-teriyaki.jpg", ingredients: "freshwater eel, sweet kabayaki sauce, sansho pepper" },
      { name: "Shrimp & Beef Teriyaki", price: 23.95, img: "/food/shrimp-teriyaki.jpg", ingredients: "tiger shrimp, beef sirloin, teriyaki glaze, sesame" },
      { name: "Scallop & Beef Teriyaki", price: 23.95, img: "/food/scallop-tempura.jpg", ingredients: "sea scallops, beef sirloin, teriyaki glaze, scallion" },
      { name: "Spicy Chicken", price: 14.95, img: "/food/spicy-chicken.jpg", ingredients: "chicken thigh, chili garlic sauce, sesame, green onion" },
      { name: "Beef Negimaki", price: 21.95, img: "/food/beef-negimaki.jpg", ingredients: "thinly sliced beef, scallion rolls, teriyaki glaze" },
    ],
  },
  {
    id: "tempura",
    title: "Tempura",
    jp: "天ぷら",
    emoji: "✨",
    note: "Served with tentsuyu dipping sauce",
    hero: "/food/shrimp-tempura.jpg",
    items: [
      { name: "Shrimp Tempura", price: 15.95, img: "/food/shrimp-tempura.jpg", ingredients: "tiger shrimp, light tempura batter, tentsuyu sauce, radish" },
      { name: "Shrimp & Vegetable Tempura", price: 15.95, img: "/food/shrimp-veg-tempura.jpg", ingredients: "shrimp, zucchini, sweet potato, carrot, tempura batter" },
      { name: "Vegetable Tempura", price: 14.95, img: "/food/vegetable-tempura.jpg", ingredients: "seasonal vegetables, sweet potato, zucchini, mushroom, batter" },
      { name: "Chicken Tempura", price: 14.95, img: "/food/chicken-tempura.jpg", ingredients: "tender chicken, crispy tempura batter, tentsuyu sauce" },
      { name: "Scallop Tempura", price: 19.95, img: "/food/scallop-tempura.jpg", ingredients: "fresh sea scallops, light batter, tentsuyu, daikon" },
      { name: "Soft Shell Crab Tempura", price: 19.95, img: "/food/soft-shell-crab.jpg", ingredients: "whole soft shell crab, tempura batter, spicy mayo, lemon" },
    ],
  },
  {
    id: "katsu",
    title: "Katsu",
    jp: "カツ",
    emoji: "🍱",
    hero: "/food/chicken-teriyaki.jpg",
    items: [
      { name: "Pork Katsu", price: 15.95, img: "/food/pork-katsu.jpg", ingredients: "pork loin, panko breadcrumbs, tonkatsu sauce, shredded cabbage" },
      { name: "Chicken Katsu", price: 15.95, img: "/food/chicken-katsu.jpg", ingredients: "chicken breast, panko crust, tonkatsu sauce, rice, cabbage" },
      { name: "Fish Katsu", price: 14.95, img: "/food/fish-katsu.jpg", ingredients: "white fish fillet, panko, tartare sauce, lemon, rice" },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    jp: "麺類",
    emoji: "🍝",
    hero: "/food/udon.jpg",
    items: [
      { name: "Yaki Soba", price: 14.95, img: "/food/yaki-soba.jpg", ingredients: "buckwheat noodles, vegetables, pork, yakisoba sauce, bonito" },
      { name: "Vegetable Udon", price: 13.95, img: "/food/udon.jpg", ingredients: "thick udon noodles, dashi broth, seasonal vegetables, scallion" },
      { name: "Nabeyaki Udon", price: 15.95, img: "/food/nabeyaki-udon.jpg", ingredients: "udon, shrimp tempura, egg, mushroom, dashi broth, fishcake" },
    ],
  },
  {
    id: "donburi",
    title: "Donburi",
    jp: "丼",
    emoji: "🍚",
    note: "Japanese rice bowl dishes",
    hero: "/food/chirashi.jpg",
    items: [
      { name: "Tekadon", price: 19.95, img: "/food/tekadon.jpg", ingredients: "fresh tuna sashimi, sushi rice, nori, sesame, pickled ginger" },
      { name: "Unagidon", price: 19.95, img: "/food/unagidon.jpg", ingredients: "broiled freshwater eel, kabayaki sauce, sushi rice, sansho" },
      { name: "Chirashi", price: 19.95, img: "/food/chirashi.jpg", ingredients: "assorted sashimi over sushi rice, wasabi, pickled ginger" },
      { name: "Spicy Chirashi", price: 20.95, img: "/food/spicy-chirashi.jpg", ingredients: "spicy mixed sashimi, sriracha, sushi rice, tobiko, scallion" },
    ],
  },
  {
    id: "sushi-sashimi",
    title: "Sushi & Sashimi",
    jp: "寿司・刺身",
    emoji: "🍣",
    hero: "/food/nigiri.jpg",
    items: [
      { name: "Sushi Regular", price: 18.95, img: "/food/sushi-regular.jpg", ingredients: "6 pcs chef's nigiri + 1 tuna roll, wasabi, ginger" },
      { name: "Sushi Deluxe", price: 21.95, img: "/food/sushi-deluxe.jpg", ingredients: "8 pcs premium nigiri + 1 roll, wasabi, ginger" },
      { name: "Sushi Super", price: 23.95, img: "/food/sushi-super.jpg", ingredients: "10 pcs nigiri + 1 roll, tuna, salmon, yellowtail, eel" },
      { name: "Love Boat for Two", price: 37.95, img: "/food/love-boat-2.jpg", ingredients: "nigiri, sashimi, rolls — perfect for sharing" },
      { name: "Love Boat for Three", price: 59.95, img: "/food/love-boat-3.jpg", ingredients: "expanded selection of nigiri, sashimi & specialty rolls" },
      { name: "Love Boat for Four", price: 89.95, img: "/food/love-boat-4.jpg", ingredients: "grand platter — nigiri, sashimi, rolls for the table" },
      { name: "Sashimi Regular", price: 27.95, img: "/food/sashimi.jpg", ingredients: "9 pcs fresh sliced fish — tuna, salmon, yellowtail" },
      { name: "Sashimi Deluxe", price: 39.95, img: "/food/sashimi-deluxe.jpg", ingredients: "15 pcs premium sashimi, chef's seasonal selection" },
      { name: "Sushi & Sashimi Combo Regular", price: 49.95, img: "/food/sushi-combo.jpg", ingredients: "nigiri + sashimi combo, chef's selection, miso soup" },
      { name: "Sushi & Sashimi Combo Deluxe", price: 65.95, img: "/food/sushi-combo-deluxe.jpg", ingredients: "premium nigiri & sashimi, toro, uni, seasonal specials" },
      { name: "Sushi & Sashimi Combo Special", price: 120.95, img: "/food/sushi-omakase.jpg", ingredients: "omakase-style grand platter — the full experience" },
    ],
  },
  {
    id: "nigiri",
    title: "Nigiri",
    jp: "にぎり",
    emoji: "🫴",
    note: "Price per piece",
    hero: "/food/nigiri.jpg",
    items: [
      { name: "Tuna", price: 2.50, img: "/food/tuna-nigiri.jpg", ingredients: "bluefin tuna, hand-pressed sushi rice, wasabi" },
      { name: "Smoked Salmon", price: 3.00, img: "/food/smoked-salmon.jpg", ingredients: "cold-smoked salmon, sushi rice, light soy" },
      { name: "Yellow Tail", price: 3.00, img: "/food/yellowtail.jpg", ingredients: "hamachi yellowtail, sushi rice, scallion, wasabi" },
      { name: "Shrimp", price: 2.50, img: "/food/shrimp-nigiri.jpg", ingredients: "boiled tiger shrimp, sushi rice, wasabi" },
      { name: "Red Clam", price: 2.50, img: "/food/red-clam.jpg", ingredients: "surf clam, sushi rice, nori band, wasabi" },
      { name: "Uni", price: 4.00, img: "/food/uni.jpg", ingredients: "fresh sea urchin roe, sushi rice, nori, delicate brine" },
      { name: "Tobiko", price: 3.00, img: "/food/tobiko.jpg", ingredients: "flying fish roe, sushi rice, nori, light wasabi" },
      { name: "Tamago", price: 2.50, img: "/food/tamago.jpg", ingredients: "sweet layered egg omelette, sushi rice, nori band" },
      { name: "Scallop", price: 3.00, img: "/food/scallop-teriyaki.jpg", ingredients: "fresh sea scallop, sushi rice, citrus zest, wasabi" },
      { name: "Mackerel", price: 2.50, img: "/food/mackerel.jpg", ingredients: "cured saba mackerel, sushi rice, pickled ginger" },
      { name: "Sweet Shrimp", price: 3.50, img: "/food/sweet-shrimp.jpg", ingredients: "raw amaebi sweet shrimp, sushi rice, yuzu zest" },
      { name: "Ikura or Uni w/Quail Eggs", price: 7.00, img: "/food/ikura-quail.jpg", ingredients: "salmon roe or sea urchin, quail egg, nori cup, sushi rice" },
      { name: "White Tuna", price: 2.75, img: "/food/white-tuna.jpg", ingredients: "escolar white tuna, sushi rice, wasabi, light soy" },
      { name: "Salmon", price: 2.50, img: "/food/salmon-nigiri.jpg", ingredients: "fresh atlantic salmon, sushi rice, wasabi" },
      { name: "Fluke", price: 2.50, img: "/food/fluke.jpg", ingredients: "delicate hirame fluke, sushi rice, yuzu, wasabi" },
      { name: "Eel", price: 2.75, img: "/food/eel-teriyaki.jpg", ingredients: "broiled freshwater eel, kabayaki glaze, sushi rice" },
      { name: "Octopus", price: 2.75, img: "/food/octopus-nigiri.jpg", ingredients: "tender tako octopus, sushi rice, wasabi, nori" },
      { name: "Toro (Fatty Tuna)", price: 3.50, img: "/food/toro.jpg", ingredients: "fatty bluefin tuna belly, sushi rice, wasabi — chef's favorite" },
      { name: "Ikura (Salmon Roe)", price: 4.00, img: "/food/ikura-roe.jpg", ingredients: "salmon roe, nori cup, sushi rice, yuzu soy" },
      { name: "Crabmeat", price: 2.50, img: "/food/crabmeat.jpg", ingredients: "real crabmeat, sushi rice, light mayo, nori" },
      { name: "Squid", price: 2.50, img: "/food/squid.jpg", ingredients: "lightly scored ika squid, sushi rice, shiso, wasabi" },
      { name: "Red Snapper", price: 2.50, img: "/food/red-snapper.jpg", ingredients: "madai red snapper, sushi rice, yuzu, sea salt" },
      { name: "Tile Fish", price: 2.50, img: "/food/tile-fish.jpg", ingredients: "delicate tile fish, sushi rice, wasabi, nori" },
    ],
  },
  {
    id: "rolls",
    title: "Roll Combinations",
    jp: "ロール盛り合わせ",
    emoji: "🌀",
    hero: "/food/roll-combo.jpg",
    items: [
      { name: "Combination 8 Roll", price: 37.95, img: "/food/combo-8-roll.jpg", ingredients: "8 specialty rolls — chef's daily selection" },
      { name: "Combination 12 Roll", price: 57.95, img: "/food/combo-12-roll.jpg", ingredients: "12 specialty rolls — great for sharing" },
      { name: "Combination 15 Roll", price: 67.95, img: "/food/combo-15-roll.jpg", ingredients: "15 specialty rolls — premium variety" },
      { name: "Combination 18 Roll", price: 79.95, img: "/food/combo-18-roll.jpg", ingredients: "18 specialty rolls — feast platter" },
    ],
  },
  {
    id: "sushi-party",
    title: "Sushi Party Trays",
    jp: "寿司パーティー",
    emoji: "🎉",
    hero: "/food/nigiri.jpg",
    items: [
      { name: "16 pcs Sushi & 4 Roll", price: 52.95, img: "/food/sushi-party-tray.jpg", ingredients: "16 assorted nigiri + 4 rolls, wasabi, ginger, soy" },
      { name: "20 pcs Sushi & 6 Roll", price: 69.95, img: "/food/sushi-combo.jpg", ingredients: "20 assorted nigiri + 6 rolls — perfect for a party" },
      { name: "26 pcs Sushi & 8 Roll", price: 89.95, img: "/food/sushi-super.jpg", ingredients: "26 premium nigiri + 8 specialty rolls" },
      { name: "30 pcs Sushi & 10 Roll", price: 139.95, img: "/food/sushi-30pcs.jpg", ingredients: "30 premium nigiri + 10 rolls — grand celebration tray" },
    ],
  },
  {
    id: "combo-party",
    title: "Sushi & Sashimi Party Trays",
    jp: "寿司刺身パーティー",
    emoji: "🎊",
    hero: "/food/sashimi.jpg",
    items: [
      { name: "20 pcs Sushi, 20 pcs Sashimi & 3 Roll", price: 97.95, img: "/food/sashimi.jpg", ingredients: "nigiri, sliced sashimi & rolls — the ultimate combo" },
      { name: "26 pcs Sushi, 25 pcs Sashimi & 4 Roll", price: 139.95, img: "/food/sashimi-deluxe.jpg", ingredients: "premium nigiri, sashimi & specialty rolls" },
      { name: "30 pcs Sushi, 30 pcs Sashimi & 5 Roll", price: 179.95, img: "/food/sushi-grand.jpg", ingredients: "grand omakase-style platter for the whole party" },
    ],
  },
  {
    id: "desserts",
    title: "Desserts & Beverages",
    jp: "デザート・飲み物",
    emoji: "🍵",
    hero: "/food/mochi.jpg",
    items: [
      { name: "Green Tea Ice Cream", price: 4.00, img: "/food/green-tea-icecream.jpg", ingredients: "matcha green tea, premium cream, delicate bitterness" },
      { name: "Red Bean Ice Cream", price: 4.00, img: "/food/red-bean-icecream.jpg", ingredients: "sweet azuki red bean, creamy ice cream, traditional flavor" },
      { name: "Mochi Ice Cream", price: 4.00, img: "/food/mochi.jpg", ingredients: "sweet rice cake, ice cream filling, choice of flavors" },
      { name: "Soda Bottle", price: 2.50, img: "/food/soda.jpg", ingredients: "assorted sodas" },
      { name: "Water Bottle", price: 1.50, img: "/food/water.jpg", ingredients: "still water" },
      { name: "Ice Tea", price: 2.50, img: "/food/ice-tea.jpg", ingredients: "fresh-brewed iced tea" },
    ],
  },
];

const tabs = menuSections.map((s) => ({ id: s.id, title: s.title, jp: s.jp, emoji: s.emoji }));

function ItemCard({ item }: { item: MenuItem }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative cursor-pointer group"
      style={{ perspective: "1000px", height: "220px" }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.5s ease",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            overflow: "hidden",
          }}
        >
          {item.img && (
            <img
              src={item.img}
              alt={item.name}
              style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }}
            />
          )}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "130px",
              background: "linear-gradient(to top, rgba(10,8,6,0.7) 0%, transparent 60%)",
            }}
          />
          <div style={{ padding: "10px 14px 12px" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-primary)", fontSize: "1.05rem", lineHeight: 1.3, marginBottom: "6px" }}>
              {item.name}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Cinzel', serif", color: "var(--gold)", fontSize: "0.85rem", fontWeight: 600 }}>
                ${item.price.toFixed(2)}
              </span>
              <span style={{ fontFamily: "'Cinzel', serif", color: "var(--text-muted)", fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                tap for details
              </span>
            </div>
          </div>
          {/* Top gold line on hover */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }}
          />
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "#110c06",
            border: "1px solid var(--gold-dim)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            textAlign: "center",
            gap: "12px",
          }}
        >
          <p style={{ fontFamily: "'Cinzel', serif", color: "var(--gold)", fontSize: "0.85rem", letterSpacing: "0.1em" }}>
            {item.name}
          </p>
          <div style={{ width: "40px", height: "1px", background: "var(--gold-dim)" }} />
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7, fontStyle: "italic" }}>
            {item.ingredients}
          </p>
          <div style={{ width: "40px", height: "1px", background: "var(--gold-dim)" }} />
          <span style={{ fontFamily: "'Cinzel', serif", color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600 }}>
            ${item.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState("lunch");
  const section = menuSections.find((s) => s.id === activeTab)!;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>

      {/* Hero Banner */}
      <div className="relative overflow-hidden" style={{ height: "340px" }}>
        <img
          src={section.hero}
          alt={section.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.35)", transition: "all 0.6s ease" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(10,8,6,0.3) 0%, rgba(10,8,6,0.85) 100%)",
          }}
        />
        {/* Padding for nav */}
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", paddingBottom: "40px", paddingTop: "96px" }}>
          <span style={{ fontSize: "2.8rem", marginBottom: "10px" }}>{section.emoji}</span>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, textAlign: "center" }}>
            {section.title}
          </h1>
          <div style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--gold-dim)", fontSize: "0.9rem", letterSpacing: "0.55em", opacity: 0.7, marginTop: "4px" }}>
            {section.jp}
          </div>
          {section.note && (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-muted)", fontSize: "0.95rem", fontStyle: "italic", marginTop: "8px" }}>
              ✦ {section.note}
            </p>
          )}
        </div>
      </div>

      {/* Sticky Tab Bar */}
      <div
        className="sticky top-24 z-30 overflow-x-auto"
        style={{ background: "rgba(10,8,6,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)" }}
      >
        <div style={{ display: "flex", minWidth: "max-content", padding: "0 16px" }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "2px",
                  padding: "12px 18px",
                  borderBottom: isActive ? "2px solid var(--gold)" : "2px solid transparent",
                  background: "transparent",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: "1.2rem" }}>{tab.emoji}</span>
                <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.6rem", letterSpacing: "0.08em", color: isActive ? "var(--gold)" : "var(--text-muted)", textTransform: "uppercase" }}>
                  {tab.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 80px" }}>

        <p style={{ textAlign: "center", fontFamily: "'Cormorant Garamond', serif", color: "var(--text-muted)", fontSize: "0.95rem", fontStyle: "italic", marginBottom: "36px", opacity: 0.7 }}>
          Tap any dish to see the ingredients
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
          {section.items.map((item) => (
            <ItemCard key={item.name} item={item} />
          ))}
        </div>

        {/* Prev / Next */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "60px", paddingTop: "32px", borderTop: "1px solid var(--border)" }}>
          {(() => {
            const idx = menuSections.findIndex((s) => s.id === activeTab);
            const prev = menuSections[idx - 1];
            const next = menuSections[idx + 1];
            return (
              <>
                <button
                  onClick={() => prev && setActiveTab(prev.id)}
                  style={{ display: "flex", alignItems: "center", gap: "12px", opacity: prev ? 1 : 0.2, pointerEvents: prev ? "auto" : "none", background: "transparent", cursor: "pointer" }}
                >
                  <span style={{ color: "var(--gold)", fontSize: "1.2rem" }}>←</span>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontFamily: "'Cinzel', serif", color: "var(--text-muted)", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Previous</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-primary)", fontSize: "1rem" }}>{prev?.title}</div>
                  </div>
                </button>
                <span style={{ color: "var(--gold-dim)" }}>✦</span>
                <button
                  onClick={() => next && setActiveTab(next.id)}
                  style={{ display: "flex", alignItems: "center", gap: "12px", opacity: next ? 1 : 0.2, pointerEvents: next ? "auto" : "none", background: "transparent", cursor: "pointer" }}
                >
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Cinzel', serif", color: "var(--text-muted)", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Next</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-primary)", fontSize: "1rem" }}>{next?.title}</div>
                  </div>
                  <span style={{ color: "var(--gold)", fontSize: "1.2rem" }}>→</span>
                </button>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
