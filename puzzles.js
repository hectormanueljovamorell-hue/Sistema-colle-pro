/* =====================================================
   PUZZLES.JS — Packs temáticos descargables
   Formato sol: SAN con "|" para multi-movimiento
   ===================================================== */

const PUZZLE_PACKS = {
  mate1: {
    name: 'Mate en 1',
    icon: '♔',
    desc: 'Mates directos clásicos.',
    puzzles: [
      {id:'m1_1',fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',sol:'Ra8#',txt:'Torre entra por la 8ª fila.'},
      {id:'m1_2',fen:'k7/8/K7/8/8/8/8/7R w - - 0 1',sol:'Rh8#',txt:'Tu rey controla las fugas.'},
      {id:'m1_3',fen:'7k/8/5KQ1/8/8/8/8/8 w - - 0 1',sol:'Qg7#',txt:'Dama protegida por el rey.'},
      {id:'m1_4',fen:'6k1/5ppp/8/8/8/8/5PPP/2Q3K1 w - - 0 1',sol:'Qc8#',txt:'Dama a distancia.'},
      {id:'m1_5',fen:'r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',sol:'Ra8#',txt:'Doble torre en 8ª fila.'},
      {id:'m1_6',fen:'6k1/5p1p/6p1/8/8/8/5PPP/4R1K1 w - - 0 1',sol:'Re8#',txt:'Torre entra en la 8ª.'}
    ]
  },
  mate2: {
    name: 'Mate en 2',
    icon: '♚',
    desc: 'Mates en dos jugadas.',
    puzzles: [
      {id:'m2_1',fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1',sol:'Qxf7+|Kd8|Qxf8#',txt:'Sacrificio de dama en f7.'},
      {id:'m2_2',fen:'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1',sol:'Qxf7+|Kd8|Qxf8#',txt:'Mate de Légal.'},
      {id:'m2_3',fen:'5rk1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',sol:'Rd8|Rxd8|Rxd8#',txt:'Doble torre penetra.'}
    ]
  },
  fork: {
    name: 'Horquillas',
    icon: '🍴',
    desc: 'Caballo ataca dos piezas.',
    puzzles: [
      {id:'fk_1',fen:'r3k2r/8/4N3/8/8/8/8/6K1 w - - 0 1',sol:'Nc7+',txt:'Horquilla al rey y torre.'},
      {id:'fk_2',fen:'4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1',sol:'Nd5',txt:'Caballo ataca dama y rey.'},
      {id:'fk_3',fen:'r3k2r/8/8/8/8/4N3/8/6K1 w - - 0 1',sol:'Nf5',txt:'Caballo centraliza con amenaza.'},
      {id:'fk_4',fen:'2q1k3/8/8/4N3/8/8/8/6K1 w - - 0 1',sol:'Nc6+',txt:'Horquilla a rey y dama.'},
      {id:'fk_5',fen:'r3k3/8/8/8/8/4N3/8/4K3 w - - 0 1',sol:'Nc7+',txt:'Horquilla ganadora.'}
    ]
  },
  pin: {
    name: 'Clavadas',
    icon: '📌',
    desc: 'Clava piezas contra el rey o dama.',
    puzzles: [
      {id:'pin_1',fen:'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1',sol:'Bg5',txt:'Clava el caballo contra la dama.'},
      {id:'pin_2',fen:'4k3/8/8/8/4r3/8/8/4RK2 w - - 0 1',sol:'Rxe4+',txt:'Captura la torre clavada.'},
      {id:'pin_3',fen:'4k3/8/3n4/8/8/8/8/4R1K1 w - - 0 1',sol:'Rxe1',txt:'Torre captura en la 8ª.'},
      {id:'pin_4',fen:'2r1k3/8/8/8/8/2B5/8/4K3 w - - 0 1',sol:'Ba6',txt:'Alfil clava torre.'}
    ]
  },
  discovered: {
    name: 'Ataque descubierto',
    icon: '⚡',
    desc: 'Mueve una pieza para liberar otra.',
    puzzles: [
      {id:'dis_1',fen:'4k3/8/8/4B3/4R3/4q3/8/4K3 w - - 0 1',sol:'Bf4+',txt:'Alfil libera la torre con jaque.'},
      {id:'dis_2',fen:'4k3/8/8/3N4/3R4/8/8/4K3 w - - 0 1',sol:'Ne7',txt:'Caballo descubre torre.'},
      {id:'dis_3',fen:'r3k2r/8/8/3B4/8/8/8/3RK2R w kq - 0 1',sol:'Bb3',txt:'Alfil descubre dama.'}
    ]
  },
  backrank: {
    name: 'Mate del pasillo',
    icon: '🏰',
    desc: 'Rey atrapado en la 8ª fila.',
    puzzles: [
      {id:'br_1',fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',sol:'Ra8#',txt:'Torre entra por la 8ª.'},
      {id:'br_2',fen:'5rk1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',sol:'Ra8|Rxa8|Rxa8#',txt:'Doble torre gana.'},
      {id:'br_3',fen:'3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',sol:'Rxd8#',txt:'Torre captura y da mate.'}
    ]
  },
  tactics: {
    name: 'Tácticas mixtas',
    icon: '🎯',
    desc: 'Combinaciones variadas.',
    puzzles: [
      {id:'tac_1',fen:'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 1',sol:'Bg5',txt:'Clava el caballo.'},
      {id:'tac_2',fen:'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1',sol:'Ng5',txt:'Amenaza mate en f7.'},
      {id:'tac_3',fen:'2rq1rk1/pb1nbppp/1p2pn2/3p4/2PP4/1PN1PN2/PB3PPP/2RQKB1R w K - 0 1',sol:'cxd5',txt:'Ruptura central.'},
      {id:'tac_4',fen:'r4rk1/pp1qbppp/2n1pn2/2pp4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 w - - 0 1',sol:'e4',txt:'Ruptura temática.'}
    ]
  },
  endgame: {
    name: 'Finales ganadores',
    icon: '👑',
    desc: 'Finales elementales.',
    puzzles: [
      {id:'eg_1',fen:'8/8/8/8/8/4K3/4P3/4k3 w - - 0 1',sol:'Kd3',txt:'Oposición de reyes.'},
      {id:'eg_2',fen:'8/8/8/8/8/2K5/2P5/2k5 w - - 0 1',sol:'Kd3',txt:'Rey activo gana.'},
      {id:'eg_3',fen:'8/8/8/8/1P6/8/1k6/1K6 w - - 0 1',sol:'b5',txt:'Peón corona.'}
    ]
  }
};

const ACTIVE_PACKS_KEY = 'colle-active-packs';
const ERROR_PUZZLES_KEY = 'colle-error-puzzles';

function getActivePacks() {
  try { return JSON.parse(localStorage.getItem(ACTIVE_PACKS_KEY) || '[]'); }
  catch (e) { return []; }
}
function setActivePacks(list) {
  localStorage.setItem(ACTIVE_PACKS_KEY, JSON.stringify(list));
}
function isPackActive(id) { return getActivePacks().includes(id); }
function activatePack(id) {
  const list = getActivePacks();
  if (!list.includes(id)) { list.push(id); setActivePacks(list); }
}
function deactivatePack(id) {
  setActivePacks(getActivePacks().filter(x => x !== id));
}
function getErrorPuzzles() {
  try { return JSON.parse(localStorage.getItem(ERROR_PUZZLES_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveErrorPuzzle(fen, userMove) {
  try {
    const g = new Chess(fen);
    const r = eThink(g, 2, 400);
    const best = r.move;
    if (!best) return;
    const list = getErrorPuzzles();
    if (list.some(p => p.fen === fen)) return;
    list.push({
      id: 'err_' + Date.now(),
      fen: fen,
      sol: best,
      txt: 'Jugaste ' + userMove + '. Mejor era ' + best + '.',
      cat: 'errors'
    });
    if (list.length > 30) list.shift();
    localStorage.setItem(ERROR_PUZZLES_KEY, JSON.stringify(list));
  } catch (e) {}
}
function getActivePuzzles() {
  const active = getActivePacks();
  const out = [];
  active.forEach(pid => {
    if (PUZZLE_PACKS[pid] && PUZZLE_PACKS[pid].puzzles) {
      PUZZLE_PACKS[pid].puzzles.forEach(p => out.push(Object.assign({ cat: pid }, p)));
    }
  });
  getErrorPuzzles().forEach(p => out.push(p));
  return out;
}
function getPackById(id) {
  if (id === 'errors') {
    return {
      name: 'Mis errores',
      icon: '🩹',
      desc: 'Puzzles generados desde tus partidas.',
      puzzles: getErrorPuzzles()
    };
  }
  return PUZZLE_PACKS[id];
}
