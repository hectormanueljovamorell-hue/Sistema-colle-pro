/* COACH.JS — Coach interactivo tipo chess.com */
let coachSession = null;

function renderCoach() {
  const c = document.getElementById('v-coach');
  if (!c) return;
  if (!coachSession) {
    c.innerHTML = `
      <h2>🎓 Coach Interactivo</h2>
      <p style="color:var(--mu);font-size:.78rem;margin-bottom:12px">El coach te muestra una posición. Tú juegas la mejor jugada. El motor analiza y te explica.</p>
      <div class="tsetup">
        <button class="pri" onclick="coachStart()">⚡ Empezar sesión</button>
        <button onclick="coachFromLastGame()">📋 Analizar mi última partida</button>
        <button onclick="coachFromCustomFen()">🔧 Pegar FEN</button>
      </div>
      <div class="coach" style="margin-top:16px"><div class="coach-av">🎓</div><div class="coach-bd"><h3>Coach</h3><div class="coach-txt">Juegas una posición, yo la evalúo con el motor y te digo si fue buena o mala.</div></div></div>
    `;
    return;
  }
  const c2 = coachSession;
  let prompt = '🔍 Encuentra la mejor jugada';
  let coachTxt = 'Selecciona una pieza blanca y muévela.';
  let fbCls = 'fb', fbTxt = '';
  if (c2.state === 'evaluated') {
    prompt = c2.quality;
    coachTxt = c2.explanation;
    fbCls = 'fb ' + c2.color;
    fbTxt = c2.quality + (c2.diff != null ? ' (pérdida: ' + Math.round(c2.diff / 100) + '.00)' : '');
  }
  c.innerHTML = `
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
      <button onclick="coachEnd()" style="background:transparent;border:1px solid var(--s3);color:var(--tx);padding:5px 10px;border-radius:7px;font-size:.74rem">←</button>
      <h2 style="margin:0;font-size:.95rem">🎓 Coach Interactivo</h2>
    </div>
    <div class="tprompt" id="coach-prompt">${prompt}</div>
    <div class="bw"><div class="bf">
      <div class="pb"><span>Negras</span><span></span></div>
      <div class="board" id="coach-board"></div>
      <div class="pb"><span>Tú (Blancas)</span><span></span></div>
    </div></div>
    <div class="coach"><div class="coach-av">🎓</div><div class="coach-bd"><h3>Coach</h3><div class="coach-txt" id="coach-text">${coachTxt}</div></div></div>
    <div class="${c2.state === 'evaluated' ? 'fb ' + c2.color : 'fb'}" id="coach-fb">${fbTxt}</div>
    <div class="ctrl">
      <button onclick="coachHint()">💡 Pista</button>
      <button onclick="coachShowBest()">👁 Ver mejor</button>
      <button onclick="coachNext()" class="pri">Siguiente →</button>
    </div>
  `;
  renderCoachBoard();
}

function renderCoachBoard() {
  if (!coachSession) return;
  renderBoard('coach-board', coachSession.game, {
    sel: coachSession.sel,
    legal: coachSession.sel ? getLegalTargets(coachSession.game, coachSession.sel) : [],
    onClick: coachClick
  });
}

function coachClick(r, c) {
  if (!coachSession || coachSession.state !== 'waiting') return;
  const sq = sqName(r, c);
  const piece = coachSession.game.get(sq);
  if (coachSession.sel && coachSession.sel.r === r && coachSession.sel.c === c) {
    coachSession.sel = null;
    renderCoachBoard();
    return;
  }
  if (coachSession.sel) {
    const from = sqName(coachSession.sel.r, coachSession.sel.c);
    try {
      const g = new Chess(coachSession.game.fen());
      const m = g.move({ from: from, to: sq, promotion: 'q' });
      if (m) {
        coachSession.game.move({ from: from, to: sq, promotion: 'q' });
        coachSession.sel = null;
        coachSession.userMove = m.san;
        evaluateCoachMove();
        return;
      }
    } catch (e) {}
  }
  if (piece && piece.color === 'w') coachSession.sel = { r: r, c: c };
  renderCoachBoard();
}

function evaluateCoachMove() {
  const c = coachSession;
  c.state = 'evaluated';
  const afterResult = eThink(c.game.clone(), 2, 400);
  const userScore = -afterResult.score;
  const diff = c.bestScore - userScore;
  const isBest = c.userMove === (c.bestMove ? c.bestMove.san : '');
  let quality, color, explanation;
  if (isBest || diff < 30) {
    quality = '✅ ¡Mejor jugada!'; color = 'gd';
    explanation = '¡Excelente! Es la jugada más fuerte según el análisis. ';
  } else if (diff < 80) {
    quality = '✓ Buena jugada'; color = 'gd';
    explanation = 'Buena opción. Perdiste un poco de ventaja. ';
  } else if (diff < 150) {
    quality = '⚠ Imprecisión'; color = 'hi';
    explanation = 'No es la mejor. Había una más fuerte. ';
  } else if (diff < 300) {
    quality = '✗ Error'; color = 'bd';
    explanation = 'Cede material o posición. ';
  } else {
    quality = '❌ Error grave'; color = 'bd';
    explanation = 'Pierde material significativo. ';
  }
  if (c.bestMove && !isBest) explanation += 'Mejor era: ' + c.bestMove.san + '. ';
  const last = c.game.history({ verbose: true }).slice(-1)[0];
  if (last) {
    if (last.san.includes('#')) { explanation = '¡Jaque mate! 🏆'; quality = '🏆 ¡MATE!'; color = 'gd'; }
    else if (last.captured && diff < 50) explanation += 'Buen intercambio.';
    else if (last.san.includes('+')) explanation += 'Das jaque, forzando respuesta.';
  }
  c.explanation = explanation; c.quality = quality;
  c.color = color; c.diff = diff; c.isBest = isBest;
  renderCoach();
}

function coachStart() {
  const positions = [];
  if (typeof PUZZLE_PACKS !== 'undefined') {
    Object.values(PUZZLE_PACKS).forEach(pack => {
      if (pack.puzzles) pack.puzzles.slice(0, 3).forEach(p => {
        const g = new Chess(p.fen);
        if (g.turn() === 'w') positions.push(p.fen);
      });
    });
  }
  if (positions.length === 0) positions.push(new Chess().fen());
  const fen = positions[Math.floor(Math.random() * positions.length)];
  coachSession = { game: new Chess(fen), sel: null, state: 'waiting', bestMove: null, bestScore: 0, userMove: null, explanation: '', quality: '', color: '', diff: 0 };
  toast('🤔 Analizando posición...');
  setTimeout(() => {
    const r = eThink(coachSession.game.clone(), 3, 800);
    coachSession.bestMove = r.move ? { san: r.move } : null;
    coachSession.bestScore = r.score;
    renderCoach();
  }, 100);
  renderCoach();
}

function coachHint() {
  if (!coachSession || coachSession.state !== 'waiting' || !coachSession.bestMove) return;
  document.getElementById('coach-fb').className = 'fb hi';
  document.getElementById('coach-fb').textContent = '💡 Pista: mueve ' + coachSession.bestMove.san.slice(0, 1) + '...';
}

function coachShowBest() {
  if (!coachSession || !coachSession.bestMove) return;
  document.getElementById('coach-fb').className = 'fb info';
  document.getElementById('coach-fb').textContent = '👁 Mejor jugada: ' + coachSession.bestMove.san;
  try {
    coachSession.game.move(coachSession.bestMove.san);
    coachSession.state = 'evaluated';
    coachSession.quality = '👁 Solución mostrada';
    coachSession.color = 'info';
    coachSession.explanation = 'Esta era la mejor: ' + coachSession.bestMove.san;
    renderCoach();
  } catch (e) {}
}

function coachNext() { coachSession = null; coachStart(); }
function coachEnd() { coachSession = null; renderCoach(); }

function coachFromLastGame() {
  if (!state.games.length) { toast('No hay partidas'); return; }
  const g = state.games[0];
  const game = new Chess();
  g.moves.forEach(m => { try { game.move(m); } catch (e) {} });
  while (game.turn() !== 'w' && game.history().length > 0) game.undo();
  coachSession = { game: game, sel: null, state: 'waiting', bestMove: null, bestScore: 0, userMove: null, explanation: '', quality: '', color: '', diff: 0 };
  toast('🤔 Analizando última partida...');
  setTimeout(() => {
    const r = eThink(coachSession.game.clone(), 3, 800);
    coachSession.bestMove = r.move ? { san: r.move } : null;
    coachSession.bestScore = r.score;
    renderCoach();
  }, 100);
  renderCoach();
}

function coachFromCustomFen() {
  const fen = prompt('Pega un FEN:', new Chess().fen());
  if (!fen) return;
  try {
    const g = new Chess(fen);
    coachSession = { game: g, sel: null, state: 'waiting', bestMove: null, bestScore: 0, userMove: null, explanation: '', quality: '', color: '', diff: 0 };
    toast('🤔 Analizando...');
    setTimeout(() => {
      const r = eThink(coachSession.game.clone(), 3, 800);
      coachSession.bestMove = r.move ? { san: r.move } : null;
      coachSession.bestScore = r.score;
      renderCoach();
    }, 100);
    renderCoach();
  } catch (e) { toast('❌ FEN inválido'); }
}
