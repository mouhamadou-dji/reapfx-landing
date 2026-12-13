const clips = [
  { id: "kaller-gunship", title: "Kaller: flyable gunship", role: "Lead coder", tags: ["systems"], dur: "0:18",
    desc: "One of the 8 flyable vehicles in Kaller. Hangar takeoff, flight controls and chase camera over the snow map." },
  { id: "oathbound-duel", title: "Oathbound: arena duel", role: "Lead scripter", tags: ["combat", "vfx"], dur: "0:19",
    desc: "A live duel in Oathbound. Telegraphed abilities, damage numbers, finishers and the crowd funding HUD." },
  { id: "kro-indestructible", title: "Indestructible moveset", role: "Commission", tags: ["combat", "vfx"], dur: "0:18",
    desc: "A full fighting style for a battlegrounds game: M1 combo, Indestructible Punch, Slam and Seven Second Lock, with the VFX." },
  { id: "nuclear-nations", title: "Nuclear Nations: island economy", role: "Lead programmer", tags: ["systems", "ui"], dur: "0:18",
    desc: "Power based economy. Buy from the shop, place on the grid, and buildings only earn while they have power." },
  { id: "pinball-combat", title: "Battlegrounds combat", role: "Commission", tags: ["combat", "vfx"], dur: "0:21",
    desc: "Battlegrounds style combat with slashes, ground cracks and dashes, built to feel heavy on every hit." },
  { id: "kaller-ui", title: "Kaller: menu flow", role: "Lead coder", tags: ["ui", "systems"], dur: "0:26",
    desc: "Team select, galaxy map, deploy, loadout, skill trees, quests and settings, all wired to live data. Played at 2x speed." },
  { id: "uryu-vfx", title: "Arrow rain skill", role: "Personal", tags: ["vfx"], dur: "0:11",
    desc: "A Quincy style arrow rain skill: charge, volley, impact and smoke, built from particles, beams and trails." },
  { id: "gate-babylon-sfx", title: "Ultimate cutscene sound", role: "Sound design", tags: ["sound"], dur: "0:08",
    desc: "Sound designed to picture for an ultimate cutscene. The cutscene is the client's, the full soundtrack is mine. Turn sound on." },
  { id: "harvest-crate", title: "Harvest Rite: legendary crate", role: "Co-founder", tags: ["ui", "vfx"], dur: "0:10",
    desc: "Crate opening for Harvest Rite: rarity build up, reveal and collect." }
];

const grid = document.getElementById("grid");
const canHover = matchMedia("(hover: hover)").matches;

clips.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "card";
  b.dataset.tags = c.tags.join(" ");
  b.innerHTML = `
    <div class="thumb">
      <img src="assets/posters/${c.id}.jpg" alt="" loading="lazy">
      <video muted loop playsinline preload="none"></video>
      <span class="dur mono">${c.dur}</span>
    </div>
    <h3>${c.title}</h3>
    <p class="meta mono">${c.role} · ${c.tags.map(t => t === "vfx" || t === "ui" ? t.toUpperCase() : t[0].toUpperCase() + t.slice(1)).join(", ")}</p>`;
  const v = b.querySelector("video");
  if (canHover) {
    b.addEventListener("pointerenter", () => {
      if (!v.src) v.src = `assets/clips/${c.id}.mp4`;
      v.play().then(() => b.classList.add("playing")).catch(() => {});
    });
    b.addEventListener("pointerleave", () => {
      v.pause();
      b.classList.remove("playing");
    });
  }
  b.addEventListener("click", () => openClip(i));
  grid.appendChild(b);
});

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === btn));
    const f = btn.dataset.f;
    grid.querySelectorAll(".card").forEach(card => {
      card.hidden = f !== "all" && !card.dataset.tags.split(" ").includes(f);
    });
  });
});

const dlg = document.getElementById("viewer");
const vv = document.getElementById("v-video");
let current = 0;

function visible() {
  return [...grid.querySelectorAll(".card")].map((c, i) => c.hidden ? -1 : i).filter(i => i >= 0);
}

function openClip(i) {
  current = i;
  const c = clips[i];
  vv.src = `assets/clips/${c.id}.mp4`;
  vv.poster = `assets/posters/${c.id}.jpg`;
  document.getElementById("v-title").textContent = c.title;
  document.getElementById("v-desc").textContent = c.desc;
  document.getElementById("v-tags").textContent = c.role;
  if (!dlg.open) dlg.showModal();
  vv.muted = false;
  vv.play().catch(() => {});
  document.getElementById("reel").pause();
}

function step(d) {
  const list = visible();
  const at = list.indexOf(current);
  openClip(list[(at + d + list.length) % list.length]);
}

document.getElementById("v-prev").onclick = () => step(-1);
document.getElementById("v-next").onclick = () => step(1);
document.getElementById("v-close").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => {
  vv.pause();
  vv.removeAttribute("src");
  vv.load();
  document.getElementById("reel").play().catch(() => {});
});
document.addEventListener("keydown", e => {
  if (!dlg.open) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

document.querySelectorAll(".copy").forEach(b => {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      const h = b.querySelector(".hint");
      b.classList.add("done");
      h.textContent = "Copied";
      setTimeout(() => { b.classList.remove("done"); h.textContent = "Copy"; }, 1600);
    } catch {
      location.href = "mailto:" + b.dataset.copy;
    }
  });
});
