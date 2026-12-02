/* home.js – builds the work grid on index.html. Needs data.js first. */
var grid = $("grid");
ADS.forEach(function (d, i) {
  var a = document.createElement("a");
  a.className = "card";
  a.href = "campaign.html?id=" + i;
  a.innerHTML =
    '<div class="img" style="--tint:' + d.c + '">' + picHtml(d, 0) + '</div>' +
    '<div class="cap"><span class="no">' + String(i + 1).padStart(2, "0") + '</span>' +
    '<b>' + d.t + '</b><i>' + d.b + ' · ' + d.y + '</i></div>';
  grid.appendChild(a);
});
