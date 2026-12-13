document.documentElement.classList.add("js");

const scripting = [
  { id: "oathbound-wallslam", title: "Oathbound: wall slam", role: "Lead scripter", dur: "0:26", feature: true,
    desc: "Oathbound's arena combat: combos, wall slams into breakable rocks, ground cracks, yields and the crowd funding HUD." },
  { id: "kaller-gunship", title: "Kaller: flyable gunship", role: "Lead coder", dur: "0:18",
    desc: "One of the 8 flyable vehicles in Kaller. Hangar takeoff, flight controls and chase camera over the snow map." },
  { id: "kro-chi", title: "KRO: Chi Scissors style", role: "Battlegrounds combat", dur: "0:25",
    desc: "A full fighting style for Killer Rankings Online: combo, chi vortex, slashes and hit effects. Cut from the game's official showcase." },
  { id: "oathbound-pinball", title: "Oathbound: pinball combo", role: "Lead scripter", dur: "0:21",
    desc: "Knocking a fighter round the arena like a pinball: slashes, dashes, ground cracks and hit stop on every bounce." },
  { id: "kro-indestructible", title: "KRO: Indestructible style", role: "Battlegrounds combat", dur: "0:22",
    desc: "M1 combo, Indestructible Punch, Slam, Seven Second Lock and the Indestructible Body stages. Cut from the game's official showcase." },
  { id: "gun-system", title: "Gun system", role: "Commission", dur: "0:24",
    desc: "Third and first person shooting, recoil, ammo, hit markers and damage numbers, ragdoll deaths and respawn, tested across clients." },
  { id: "cooking-loop", title: "Cooking game loop", role: "Commission", dur: "0:28",
    desc: "Customers order, you work the stations (cutting board, pot, stirring) with progress bars, serve the dish and get paid." },
  { id: "nuclear-nations", title: "Nuclear Nations: island economy", role: "Lead programmer", dur: "0:18",
    desc: "Power based economy. Buy from the shop, place on the grid, and buildings only earn while they have power." },
  { id: "kaller-ui", title: "Kaller: menu flow (old)", role: "Lead coder", dur: "0:26",
    desc: "The first version of Kaller's menus: team select, galaxy map, deploy, loadout, skill trees, quests and settings. It has since been fully redone. Played at 2x speed." }
];

const sound = [
  { id: "sfx-cardinal-sword", title: "Cardinal: sword combo", dur: "0:12",
    desc: "The four hit sword combo for Cardinal: air on the swings, a metal ring riding each blade, and heavier impacts. It became the template for every weapon in the game." },
  { id: "sfx-gear5", title: "Gear 5 giant fist", dur: "0:09",
    desc: "Synced ultimate sound: the transformation, the wind up and the giant fist landing." },
  { id: "sfx-cid", title: "Atomic ultimate", dur: "0:10",
    desc: "The build up, the eye flash and the blast, timed to the frame." },
  { id: "sfx-icefreeze", title: "Ice time freeze", dur: "0:09",
    desc: "Charge, burst, the freeze and the shatter." },
  { id: "sfx-gate", title: "Gate of Babylon", dur: "0:08",
    desc: "Portals opening and weapons firing out of them." },
  { id: "sfx-drop", title: "Drop cutscene", dur: "0:09",
    desc: "An impact, the slam and the drill reveal for a block character game." },
  { id: "sfx-gurren", title: "Mech transformation", dur: "0:10",
    desc: "Drill, roar and the leap into a giant spiral form." }
];

const canHover = matchMedia("(hover: hover)").matches;

function render(list, gridId, meta) {
  const grid = document.getElementById(gridId);
  list.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "card reveal" + (c.feature ? " feature" : "");
    b.style.setProperty("--d", (i % 4) * 60 + "ms");
    b.innerHTML = `
      <div class="thumb">
        <img src="assets/posters/${c.id}.jpg" alt="" loading="lazy">
        <video muted loop playsinline preload="none"></video>
        <span class="dur mono">${c.dur}</span>
      </div>
      <h3>${c.title}</h3>
      <p class="meta mono">${meta(c)}</p>`;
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
    b.addEventListener("click", () => openClip(list, i));
    grid.appendChild(b);
  });
}

render(scripting, "grid-scripting", c => c.role);
render(sound, "grid-sound", () => "Sound design");

const dlg = document.getElementById("viewer");
const vv = document.getElementById("v-video");
const reel = document.getElementById("reel");
let curList = scripting, cur = 0;

function openClip(list, i) {
  curList = list;
  cur = i;
  const c = list[i];
  vv.src = `assets/clips/${c.id}.mp4`;
  vv.poster = `assets/posters/${c.id}.jpg`;
  document.getElementById("v-title").textContent = c.title;
  document.getElementById("v-desc").textContent = c.desc;
  document.getElementById("v-tags").textContent = c.role || "Sound design";
  if (!dlg.open) dlg.showModal();
  vv.muted = false;
  vv.play().catch(() => {});
  reel.pause();
}

function step(d) {
  openClip(curList, (cur + d + curList.length) % curList.length);
}

document.getElementById("v-prev").onclick = () => step(-1);
document.getElementById("v-next").onclick = () => step(1);
document.getElementById("v-close").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => {
  vv.pause();
  vv.removeAttribute("src");
  vv.load();
  reel.play().catch(() => {});
});
document.addEventListener("keydown", e => {
  if (!dlg.open) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

const links = [...document.querySelectorAll(".nav nav a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("here", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => {
  const s = document.querySelector(a.getAttribute("href"));
  if (s) spy.observe(s);
});

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function countUp(el) {
  const m = el.textContent.trim().match(/^(\d+)(.*)$/);
  if (!m) return;
  const end = +m[1], suffix = m[2], dur = 1400 + Math.min(end, 50) * 10;
  if (still) return;
  const t0 = performance.now();
  const tick = now => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = "0" + suffix;
  requestAnimationFrame(tick);
}
const counts = document.querySelectorAll(".count");
counts.forEach(el => { el.style.minWidth = el.textContent.trim().length + "ch"; });
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
  });
}, { threshold: 0.6 });
counts.forEach(el => cio.observe(el));

const depthEl = document.getElementById("depth");
const marks = [["#about", 200], ["#scripting", 1000], ["#sound", 2000], ["#games", 4000], ["#contact", 6000]];
function depthAt() {
  const probe = scrollY + innerHeight * 0.35;
  const pts = [[innerHeight * 0.35, 0]];
  marks.forEach(([sel, m]) => {
    const el = document.querySelector(sel);
    if (el) pts.push([el.getBoundingClientRect().top + scrollY, m]);
  });
  pts.push([document.documentElement.scrollHeight - innerHeight * 0.65, 10994]);
  for (let i = 1; i < pts.length; i++) {
    const [y0, m0] = pts[i - 1], [y1, m1] = pts[i];
    if (probe <= y1) return m0 + (m1 - m0) * Math.max(0, (probe - y0) / (y1 - y0));
  }
  return 10994;
}
let ticking = false;
function updateDepth() {
  depthEl.textContent = Math.round(depthAt()).toLocaleString("en-US");
  ticking = false;
}
addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateDepth); }
}, { passive: true });
addEventListener("resize", updateDepth);
updateDepth();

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
