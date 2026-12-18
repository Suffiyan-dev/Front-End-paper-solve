/**
 * Marked: an answer sheet on a desk under a lamp. The pointer moves the lamp;
 * its pool of light lands on one answer, that answer's lines brighten, and
 * the dot in the examiner's margin beside it is earned. Leaving puts the lamp
 * back over the first answer and the dots go dark again, spreading out from
 * the last answer lit. The read-out counts the marks earned. The slider is
 * how many marking points the question carries.
 *
 * The pattern: a continuous pointer (a spring for the lamp) choosing discrete
 * items (tweens for the dots), with the hit taken on the sheet's fixed plane
 * against the lamp's target, never its position.
 */
const {
  Cam, circ, clamp, extremes, fit, open, poly, prism, proj, ringAt, rings, seg,
  spring, stepS, tset, tval, tween, unproj, facing, disposer, mk, place, pointer, put, register, solid,
} = HL;

const W = 132, H = 100, T = 2.4, MX = W - 24;           // the sheet, its thickness, the margin rule
const LZ = 58, SR = 8.5, PR = 15;                       // lamp height, shade radius, pool radius
const BX = W + 22, BY = -16, PZ = 46;                   // the lamp's base, and the top of its post
const LEN = [[88, 62], [80, 92], [94, 50], [70, 84], [90, 66]]; // each answer's two line lengths

/** Row j of n: the y of its first line. */
const rowY = (j, n) => 18 + (j * (H - 40)) / Math.max(1, n - 1);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, 0], [W, 0, 0], [0, H, 0], [W, H, 0], [BX + 10, BY, 0], [BX, BY, PZ], [PR, PR, LZ + 6], [W - PR, H - PR, LZ + 6]], 200, 170);
  const P = proj(C), front = facing(C);
  const shift = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));

  let n = 0, rows = [], act = -1, g = null, lampEls = null, last = "";
  const lx = spring(0), ly = spring(0);

  /** Builds the sheet for n marking points. The lamp and its springs survive a rebuild. */
  function build(count) {
    n = clamp(Math.round(count), 2, 5);
    if (g) g.remove();
    g = mk("g", {}, svg);
    // the lamp's base and post, at the far side of the desk, painted first
    const [bRing, bIn] = rings(BX - 10, BY - 10, BX + 10, BY + 10, 10, 1.4);
    put(solid(g), prism(P, front, bRing, bIn, 0, 3.2));
    mk("path", { d: seg(P(BX, BY, 3.2), P(BX, BY, PZ)), class: "nf sil" }, g);
    // the sheet: a thin plate, the margin rule, and each answer as two written lines and a mark dot
    const [ring, inner] = rings(0, 0, W, H, 3, 1.2);
    put(solid(g), prism(P, front, ring, inner, 0, T));
    mk("path", { d: seg(P(MX, 6, T), P(MX, H - 6, T)), class: "nf lo" }, g);
    rows = [];
    for (let j = 0; j < n; j++) {
      const y = rowY(j, n), [a, b] = LEN[j % LEN.length];
      const line = mk("path", { d: seg(P(9, y, T), P(9 + a * (MX - 18) / 100, y, T)) + seg(P(9, y + 6, T), P(9 + b * (MX - 18) / 100, y + 6, T)), class: "nf lo" }, g);
      const dot = mk("circle", { r: 1.6, class: "dot off" }, g);
      place(dot, P((MX + W) / 2, y + 3, T));
      rows.push({ y, line, dot, m: tween(0), to: 0, on: false });
    }
    // the light, then the lamp's arm and shade, all above the sheet
    const pool = mk("path", { class: "nf" }, g), cone = mk("path", { class: "nf dash" }, g);
    const arm = mk("path", { class: "nf sil" }, g), shade = solid(g);
    lampEls = { pool, cone, arm, shade };
    last = "";
    act = -2;
    choose(-1);
  }

  /** The answer whose band holds world y on the sheet, or -1 off it. */
  function hit(wx, wy) {
    if (wx < -4 || wx > W + 4 || wy < -4 || wy > H + 4) return -1;
    let best = -1, bd = 1e9;
    rows.forEach((r, j) => { const d = Math.abs(wy - (r.y + 3)); if (d < bd) { bd = d; best = j; } });
    return bd < (H - 40) / Math.max(1, n - 1) / 2 + 6 ? best : -1;
  }

  /** Points the lamp at answer a (-1 sends it home to the first answer and clears every mark). */
  function choose(a, wx, wy) {
    const now = performance.now(), from = a >= 0 ? a : act;
    if (a >= 0) {
      lx.t = clamp(wx, PR, W - PR); ly.t = clamp(wy, PR - 4, H - PR + 4);
      tset(rows[a].m, 1, now, 0); rows[a].to = 1;
    } else {
      lx.t = 30; ly.t = rows[0].y + 3;
      rows.forEach((r, j) => { tset(r.m, 0, now, Math.abs(j - Math.max(0, from)) * 45); r.to = 0; });
    }
    if (a !== act) {
      act = a;
      const lit = a < 0 ? 0 : a;
      rows.forEach((r, j) => { r.line.classList.toggle("hi", j === lit); r.line.classList.toggle("lo", j !== lit && !r.on); });
    }
    const earned = rows.filter((r) => r.to === 1).length;
    read.textContent = a < 0 ? "rest" : "marks " + earned + "/" + n;
    B.wake();
  }

  /** Draws the lamp where its springs are, skipping frames where nothing moved. */
  function drawLamp() {
    if (!lampEls) return;
    const x = lx.x, y = ly.x, key = x.toFixed(2) + "," + y.toFixed(2);
    if (key === last) return;
    last = key;
    const poolRing = shift(circ(PR, 24), x, y), shadeRing = shift(circ(SR, 20), x, y), shadeIn = shift(circ(SR - 1.4, 20), x, y);
    lampEls.pool.setAttribute("d", poly(ringAt(P, poolRing, T)));
    const [pl, pr] = extremes(P, poolRing), [sl, sr] = extremes(P, shadeRing);
    lampEls.cone.setAttribute("d", seg(P(sl.u, sl.v, LZ), P(pl.u, pl.v, T)) + seg(P(sr.u, sr.v, LZ), P(pr.u, pr.v, T)));
    const elbow = [(BX + x) / 2 + 10, (BY + y) / 2 - 10, LZ + 22];
    lampEls.arm.setAttribute("d", open([P(BX, BY, PZ), P(...elbow), P(x, y, LZ + 5)]));
    put(lampEls.shade, prism(P, front, shadeRing, shadeIn, LZ, LZ + 5));
    lampEls.shade.sil.classList.add("sil");
  }

  const B = register(stage, (dt, now) => {
    let moving = stepS(lx, dt) | stepS(ly, dt);
    drawLamp();
    rows.forEach((r) => {
      const v = tval(r.m, now), on = v > 0.5;
      if (on !== r.on) {
        r.on = on;
        r.dot.setAttribute("class", "dot " + (on ? "m" : "off"));
        r.line.classList.toggle("lo", !on && !r.line.classList.contains("hi"));
      }
      if (v !== 0 && v !== 1) moving = true;
    });
    return !!moving;
  });
  bag.add(B.unregister);

  build(value);
  lx.x = lx.t; ly.x = ly.t;

  bag.add(pointer(stage, {
    move: ([sx, sy]) => { const [wx, wy] = unproj(C, sx, sy, T); const a = hit(wx, wy); a < 0 ? choose(-1) : choose(a, wx, wy); },
    down: ([sx, sy]) => { const [wx, wy] = unproj(C, sx, sy, T); const a = hit(wx, wy); if (a >= 0) choose(a, wx, wy); },
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { if (Math.round(v) !== n) build(v); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "marked",
  means: "An answer sheet under a lamp: wherever the light lands, that answer earns its mark in the margin.",
  rules: [1, 2, 4, 8, 10],
  range: [2, 3, 5],
  tour: [[188, 177], [166, 198], [130, 210], null],
  mount,
});
