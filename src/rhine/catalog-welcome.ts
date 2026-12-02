import { archiveColumns, columnFiles, records } from "./data";
import { escapeHtml } from "./html";
import "./catalog-welcome.css";

// One drafting layer per physical archive lane. Its front edge carries the
// same category colour as its legend, including when a lane's size changes.
const inks = ["#8fb9c1", "#c5a88e", "#dab67a", "#b7b7cf", "#95b1a0"];

export function catalogWelcome() {
  const lanes = archiveColumns.map((label, i) => ({
    label: escapeHtml(label), count: columnFiles(i).length, ink: inks[i],
  }));
  const folios = lanes.map(({ ink }, i) => {
    const top = 28 + i * 27;
    return `<g transform="translate(0 ${top})"><g class="folio-leaf" style="--offset:${(4 - i) * 27}px">
      <path d="M25 102 212 10 369 65 181 159Z" fill="#21343f" stroke="${ink}" stroke-width="1.65"/>
      <path d="M25 102v7l156 58v-8z" fill="#192831" stroke="${ink}" stroke-width="1"/>
      <path d="M181 159 369 65v7l-188 95z" fill="#15232b" stroke="${ink}" stroke-width="1"/>
      <path d="m213 23 133 45m-143-40 77 27M46 103l105 38" fill="none" stroke="${ink}" opacity=".45" stroke-width="1"/>
      <path d="m286 106 38-19" fill="none" stroke="${ink}" stroke-width="5"/>
    </g></g>`;
  }).reverse().join("");
  const legend = lanes.map(({ label, count, ink }) =>
    `<li style="--lane-ink:${ink}"><i aria-hidden="true"></i><span>${label}</span><b>${count}</b></li>`
  ).join("");
  return `<section class="catalog-welcome" aria-label="资料馆片头" aria-hidden="true">
    <div class="catalog-cover">
      <div class="catalog-copy">
        <p class="catalog-author" lang="en">Shuyang Xing</p>
        <h2 lang="en">GameDev<span>X</span>Lib</h2>
        <p class="catalog-subject">Unreal Engine 与游戏设计资料馆</p>
        <p class="catalog-total"><b>${records.length}</b> 篇研读资料</p>
      </div>
      <svg class="catalog-folios" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#718791" stroke-width="1" opacity=".55" stroke-dasharray="4 7"><path d="M24 111V250m345-170v144M181 194v91M213 34v112"/></g>
        ${folios}
        <g fill="none" stroke="#a8bbc0" opacity=".52" stroke-width="1"><path d="m19 256 153 57 192-97m-346 35v8m343-47 4 7M180 306v11"/></g>
      </svg>
      <ul class="catalog-lanes" aria-label="各档案列收录篇数">${legend}</ul>
    </div>
  </section>`;
}
