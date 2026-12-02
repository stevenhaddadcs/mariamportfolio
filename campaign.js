/* campaign.js – campaign page: fills details and runs the slider. Needs data.js first. */
var id = parseInt(new URLSearchParams(location.search).get("id"), 10);
if (!(id >= 0 && id < ADS.length)) id = 0;

var d = ADS[id], total = d.slides.length, cur = 0, slide = $("slide");

document.title = d.t + " – Mariam Chaparian";
$("meta").textContent = d.b + " · " + d.y;
$("title").textContent = d.t;
$("text").textContent = d.s + " Replace this with the idea, the problem it solved, and how it did.";
$("fmt").textContent = d.f;
$("role").textContent = d.r;
$("team").textContent = d.tm;
slide.style.setProperty("--tint", d.c);

$("prevc").href = "campaign.html?id=" + ((id + ADS.length - 1) % ADS.length);
$("nextc").href = "campaign.html?id=" + ((id + 1) % ADS.length);

var dots = [];
d.slides.forEach(function (s, i) {
  var b = document.createElement("button");
  b.className = "dot"; b.type = "button";
  b.setAttribute("aria-label", "Go to image " + (i + 1) + " of " + total);
  b.addEventListener("click", function () { show(i); });
  $("dots").appendChild(b);
  dots.push(b);
});

function show(n) {
  cur = (n + total) % total;
  slide.style.animation = "none"; void slide.offsetWidth; slide.style.animation = "";
  slide.innerHTML = picHtml(d, cur, "Ad image " + (cur + 1) + " of " + total);
  $("cap").textContent = d.slides[cur];
  dots.forEach(function (b, i) { b.setAttribute("aria-current", i === cur ? "true" : "false"); });
}

$("prev").addEventListener("click", function () { show(cur - 1); });
$("next").addEventListener("click", function () { show(cur + 1); });
addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

var x0 = null;
$("box").addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
$("box").addEventListener("touchend", function (e) {
  if (x0 === null) return;
  var dx = e.changedTouches[0].clientX - x0; x0 = null;
  if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
});

if (total < 2) { $("prev").hidden = true; $("next").hidden = true; $("dots").hidden = true; }
show(0);
