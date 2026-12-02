/* data.js – shared by index.html and campaign.html
   Fields: t title, b brand, y year, s description, f format, r role,
   tm team, c placeholder tint, slides = one caption per image.
   To add real images later, put files in /img and set img:["img/a1.jpg", ...]
   (same count as slides). */

var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M3 17l5-4 4 3 3-2 6 4"/></svg>';

var ADS = [
  { t: "Fresh Never Waits", b: "Brand A", y: "2025", c: "#f4b6c2", s: "A full page that sells in one line.", f: "National print, full page", r: "Art direction, layout", tm: "Copywriter, photographer, retoucher", slides: ["Final ad", "Close-up of the headline", "In the magazine", "First sketch"] },
  { t: "Pour It Cold", b: "Brand B", y: "2025", c: "#bcd4ea", s: "A magazine spread with plenty of white space.", f: "Magazine double-page spread", r: "Concept, art direction", tm: "Copywriter, illustrator", slides: ["Final spread", "Left page", "Right page"] },
  { t: "Not Sorry", b: "Brand C", y: "2024", c: "#f7c9a8", s: "A bold voice across every format.", f: "Print and out-of-home", r: "Art direction, type design", tm: "Copywriter, production artist", slides: ["Print ad", "Billboard", "Transit shelter", "Type specimen"] },
  { t: "Made in the Dark", b: "Brand D", y: "2024", c: "#d9d2c3", s: "A dramatic full-page launch ad.", f: "Full-page launch ad", r: "Concept, art direction, press check", tm: "Copywriter, photographer", slides: ["Final ad", "Behind the scenes", "Press proof"] },
  { t: "Small Print, Big Deal", b: "Brand E", y: "2023", c: "#cfe0b5", s: "A newspaper series with a twist.", f: "Newspaper series, four ads", r: "Art direction, layout", tm: "Copywriter", slides: ["Ad 1", "Ad 2", "Ad 3", "Ad 4"] },
  { t: "Hot Take", b: "Brand F", y: "2023", c: "#f2a58e", s: "A spicy poster campaign.", f: "Posters, transit shelters", r: "Concept, art direction", tm: "Copywriter, illustrator", slides: ["Poster", "Shelter mockup", "Illustration detail"] },
  { t: "The Foundation", b: "Brand G", y: "2022", c: "#e6dcc6", s: "A brand relaunch built from the ground up.", f: "Print campaign, six ads", r: "Art direction, brand look", tm: "Copywriter, designer", slides: ["Hero ad", "Ad 2", "Ad 3", "Ad 4", "Ad 5", "Ad 6"] }
];

function $(id) { return document.getElementById(id); }

// Placeholder (or real image if d.img exists) for slide n of campaign d.
function picHtml(d, n, label) {
  if (d.img && d.img[n]) return '<img src="' + d.img[n] + '" alt="' + d.slides[n] + '">';
  return ICON + '<span>' + (label || "Ad image") + '</span>';
}
