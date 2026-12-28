/* ENGINE.JS — Motor real con negamax + quiescencia + ordenación */
const E_VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const E_MATE = 100000;
const E_PST = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
};

function eEvaluate(game) {
  let s = 0;
  const b = game.board();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b[r][c];
    if (!p) continue;
    const idx = p.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
    const v = E_VAL[p.type] + E_PST[p.type][idx];
    s += p.color === 'w' ? v : -v;
  }
  return s;
}

function orderMoves(game, moves) {
  const verbose = game.moves({ verbose: true });
  const bySan = {};
  verbose.forEach(v => bySan[v.san] = v);
  return moves.map(m => {
    const v = bySan[m] || {};
    let score = 0;
    if (v.captured) score += 10 * (E_VAL[v.captured] || 0) - (E_VAL[v.piece] || 0);
    if (v.san && v.san.includes('+')) score += 50;
    if (v.san && v.san.includes('#')) score += 10000;
    return { san: m, score };
  }).sort((a, b) => b.score - a.score).map(x => x.san);
}

function eQuiesce(game, alpha, beta) {
  const color = game.turn() === 'w' ? 1 : -1;
  const stand = color * eEvaluate(game);
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  const ordered = orderMoves(game, game.moves({ captures: true }));
  for (const m of ordered) {
    game.move(m);
    const s = -eQuiesce(game, -beta, -alpha);
    game.undo();
    if (s >= beta) return beta;
    if (s > alpha) alpha = s;
  }
  return alpha;
}

function eNegamax(game, depth, alpha, beta) {
  const color = game.turn() === 'w' ? 1 : -1;
  if (depth === 0) return color * eQuiesce(game, alpha, beta);
  const moves = game.moves();
  if (moves.length === 0) {
    if (game.in_check()) return -E_MATE + (10 - depth) * 100;
    return 0;
  }
  const ordered = orderMoves(game, moves);
  let best = -Infinity;
  for (const m of ordered) {
    game.move(m);
    const s = -eNegamax(game, depth - 1, -beta, -alpha);
    game.undo();
    if (s > best) best = s;
    if (s > alpha) alpha = s;
    if (alpha >= beta) break;
  }
  return best;
}

function eSearchRoot(game, depth) {
  const moves = game.moves();
  if (moves.length === 0) return { move: null, score: game.in_check() ? -E_MATE : 0, depth: 0 };
  const ordered = orderMoves(game, moves);
  let best = null, bestScore = -Infinity;
  for (const m of ordered) {
    game.move(m);
    const s = -eNegamax(game, depth - 1, -Infinity, Infinity);
    game.undo();
    if (s > bestScore) { bestScore = s; best = m; }
  }
  return { move: best, score: bestScore, depth };
}

function eThink(game, maxDepth, timeLimitMs) {
  const start = Date.now();
  const working = game.clone();
  let result = null;
  for (let d = 1; d <= maxDepth; d++) {
    if (Date.now() - start > timeLimitMs) break;
    const r = eSearchRoot(working, d);
    if (r.move) result = r;
  }
  if (!result) result = eSearchRoot(working, 1);
  result.time = Date.now() - start;
  return result;
}

function eBestMove(game, depth, timeLimitMs, noise) {
  const r = eThink(game, depth, timeLimitMs);
  if (!r.move) return null;
  if (noise && Math.random() < noise) {
    const moves = game.moves();
    if (moves.length > 0) return moves[Math.floor(Math.random() * moves.length)];
  }
  return r.move;
}
