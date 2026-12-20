// Git merge driver for Obsidian .canvas files: merges boxes and arrows by id, so two people
// editing the same canvas never get a conflict. Same item changed by both: this machine's wins.
// Set up by .githooks/pre-commit:  git config merge.canvas.driver "node Assets/tools/merge_canvas.js %O %A %B"
// Run with no arguments to self-test.
const fs = require('fs');

function mergeList(base = [], ours = [], theirs = []) {
  const key = (x) => JSON.stringify(x);
  const b = new Map(base.map((x) => [x.id, x]));
  const t = new Map(theirs.map((x) => [x.id, x]));
  const out = [];
  const seen = new Set();
  for (const o of ours) {
    seen.add(o.id);
    const bo = b.get(o.id), th = t.get(o.id);
    if (!th) { if (!bo || key(bo) !== key(o)) out.push(o); continue; } // they deleted it: keep only if we changed it
    out.push(bo && key(bo) === key(o) ? th : o); // we left it alone: take theirs
  }
  for (const th of theirs) {
    if (seen.has(th.id)) continue;
    const bo = b.get(th.id);
    if (!bo || key(bo) !== key(th)) out.push(th); // new on their side, or we deleted what they changed
  }
  return out;
}

function merge(base, ours, theirs) {
  const out = { ...base, ...theirs, ...ours };
  out.nodes = mergeList(base.nodes, ours.nodes, theirs.nodes);
  const ids = new Set(out.nodes.map((n) => n.id));
  out.edges = mergeList(base.edges, ours.edges, theirs.edges).filter((e) => ids.has(e.fromNode) && ids.has(e.toNode));
  return out;
}

// Same layout Obsidian writes: tabs, one box or arrow per line.
function format(d) {
  const list = (a) => (a || []).map((x) => '\t\t' + JSON.stringify(x)).join(',\n');
  const rest = Object.keys(d).filter((k) => k !== 'nodes' && k !== 'edges').map((k) => `,\n\t${JSON.stringify(k)}:${JSON.stringify(d[k])}`).join('');
  return `{\n\t"nodes":[\n${list(d.nodes)}\n\t],\n\t"edges":[\n${list(d.edges)}\n\t]${rest}\n}`;
}

const parse = (f) => { const s = fs.readFileSync(f, 'utf8').trim(); return s ? JSON.parse(s) : { nodes: [], edges: [] }; };

if (process.argv.length >= 5) {
  const [O, A, B] = process.argv.slice(2);
  try {
    fs.writeFileSync(A, format(merge(parse(O), parse(A), parse(B))));
  } catch (e) {
    console.error('merge_canvas: ' + e.message); // unreadable JSON: let git report a normal conflict
    process.exit(1);
  }
} else {
  const assert = require('assert');
  const n = (id, x) => ({ id, type: 'text', text: id, x, y: 0, width: 100, height: 60 });
  const e = (id, a, b) => ({ id, fromNode: a, toNode: b });
  const base = { nodes: [n('a', 0), n('b', 0), n('c', 0)], edges: [e('ab', 'a', 'b')] };
  // Obsidian moves edited boxes to the end: both sides reorder, different boxes changed.
  const ours = { nodes: [n('b', 0), n('c', 0), n('a', 5)], edges: [e('ab', 'a', 'b')] };
  const theirs = { nodes: [n('a', 0), n('c', 0), n('b', 7), n('d', 1)], edges: [e('ab', 'a', 'b'), e('bd', 'b', 'd')] };
  const m = merge(base, ours, theirs);
  const pos = Object.fromEntries(m.nodes.map((x) => [x.id, x.x]));
  assert.deepStrictEqual(pos, { b: 7, c: 0, a: 5, d: 1 });
  assert.deepStrictEqual(m.edges.map((x) => x.id), ['ab', 'bd']);
  // Same box moved by both: ours wins. Box deleted by them, untouched by us: gone, with its arrows.
  const m2 = merge(base, { nodes: [n('a', 1), n('b', 0), n('c', 0)], edges: base.edges }, { nodes: [n('a', 2), n('c', 0)], edges: [] });
  assert.deepStrictEqual(m2.nodes.map((x) => x.id + x.x), ['a1', 'c0']);
  assert.deepStrictEqual(m2.edges, []);
  assert.deepStrictEqual(JSON.parse(format(m)), m);
  console.log('merge_canvas self-test passed');
}
