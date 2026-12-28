/* =====================================================
   OPENINGS.JS — 15 aperturas blancas + 15 defensas negras
   Formato: [san, comentario] donde el usuario juega en
   los índices pares (si u:'w') o impares (si u:'b')
   ===================================================== */

const OPENINGS_WHITE = [
  /* ===== ESPAÑOLA (5 variantes) ===== */
  {id:'esp-morphy',t:'Española: Morphy',d:'Línea principal del Ruy López.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bb5',''],['a6',''],['Ba4',''],['Nf6',''],
    ['O-O','Enroque.'],['Be7',''],['Re1',''],['b5',''],['Bb3',''],['d6',''],['c3',''],['O-O',''],
    ['h3','Evita ...Bg4.'],['Na5',''],['Bc2',''],['c5',''],['d4','Ruptura central.'],['Qc7','']
  ]},
  {id:'esp-cerrada',t:'Española: Cerrada',d:'Variante cerrada clásica con ...Nb8.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bb5',''],['a6',''],['Ba4',''],['Nf6',''],
    ['O-O',''],['Be7',''],['Re1',''],['b5',''],['Bb3',''],['d6',''],['c3',''],['O-O',''],
    ['h3',''],['Nb8',''],['d4',''],['Nbd7',''],['Nbd2',''],['Bb7',''],['Bc2',''],['Re8','']
  ]},
  {id:'esp-abierta',t:'Española: Abierta',d:'Juego abierto con ...Nxe4.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bb5',''],['a6',''],['Ba4',''],['Nf6',''],
    ['O-O',''],['Nxe4',''],['d4',''],['b5',''],['Bb3',''],['d5',''],['dxe5',''],['Be6',''],
    ['c3',''],['Be7',''],['Be3',''],['O-O',''],['Nbd2',''],['Nc5','']
  ]},
  {id:'esp-marshall',t:'Española: Marshall',d:'Ataque Marshall con ...d5.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bb5',''],['a6',''],['Ba4',''],['Nf6',''],
    ['O-O',''],['Be7',''],['Re1',''],['b5',''],['Bb3',''],['O-O',''],['c3',''],['d5',''],
    ['exd5',''],['Nxd5',''],['Nxe5',''],['Nxe5',''],['Rxe5',''],['c6',''],['d4',''],['Bd6','']
  ]},
  {id:'esp-breyer',t:'Española: Breyer',d:'Con ...Nb8 y ...Bb7.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bb5',''],['a6',''],['Ba4',''],['Nf6',''],
    ['O-O',''],['Be7',''],['Re1',''],['b5',''],['Bb3',''],['d6',''],['c3',''],['O-O',''],
    ['h3',''],['Nb8',''],['d4',''],['Nbd7',''],['Nbd2',''],['Bb7',''],['Bc2',''],['Re8','']
  ]},

  /* ===== ITALIANA (3 variantes) ===== */
  {id:'it-gp',t:'Italiana: Giuoco Piano',d:'Apertura clásica con c3+d4.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bc4',''],['Bc5',''],['c3','Prepara d4.'],
    ['Nf6',''],['d4',''],['exd4',''],['cxd4',''],['Bb4+',''],['Bd2',''],['Bxd2+',''],
    ['Nbxd2',''],['d5',''],['exd5',''],['Nxd5',''],['O-O',''],['O-O','']
  ]},
  {id:'it-2c',t:'Italiana: Dos Caballos',d:'Agresiva con Ng5.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bc4',''],['Nf6',''],['Ng5','Amenaza mate.'],
    ['d5',''],['exd5',''],['Na5',''],['Bb5+',''],['c6',''],['dxc6',''],['bxc6',''],
    ['Be2',''],['h6',''],['Nf3',''],['e4',''],['Ne5',''],['Bd6','']
  ]},
  {id:'it-ev',t:'Italiana: Evans Gambit',d:'Gambito romántico con b4.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['Bc4',''],['Bc5',''],['b4','Gambito Evans.'],
    ['Bxb4',''],['c3',''],['Ba5',''],['d4',''],['exd4',''],['O-O',''],['dxc3',''],
    ['Qb3',''],['Qf6',''],['e5',''],['Qg6','']
  ]},

  /* ===== ESCOCESA (2 variantes) ===== */
  {id:'esc-cl',t:'Escocesa: Clásica',d:'Juego abierto clásico.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['d4','Abre el centro.'],['exd4',''],
    ['Nxd4',''],['Nf6',''],['Nc3',''],['Bb4',''],['Nxc6',''],['bxc6',''],
    ['Bd3',''],['d5',''],['exd5',''],['cxd5',''],['O-O',''],['O-O','']
  ]},
  {id:'esc-mi',t:'Escocesa: Mieses',d:'Variante Mieses con e5.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nf3',''],['Nc6',''],['d4',''],['exd4',''],['Nxd4',''],['Nf6',''],
    ['Nxc6',''],['bxc6',''],['e5',''],['Qe7',''],['Qe2',''],['Nd5',''],['c4',''],['Ba6','']
  ]},

  /* ===== SICILIANA ABIERTA ===== */
  {id:'sic-ab',t:'Siciliana Abierta',d:'Respuesta blanca a 1...c5.',cat:'white',u:'w',m:[
    ['e4',''],['c5',''],['Nf3',''],['d6',''],['d4',''],['cxd4',''],['Nxd4',''],['Nf6',''],
    ['Nc3',''],['a6',''],['Be3',''],['e5',''],['Nb3',''],['Be6',''],['f3',''],['Be7',''],
    ['Qd2',''],['O-O',''],['O-O-O',''],['Nbd7','']
  ]},

  /* ===== FRANCESA (blancas) ===== */
  {id:'fr-e5',t:'Francesa: Ataque con e5',d:'Respuesta blanca con e5.',cat:'white',u:'w',m:[
    ['e4',''],['e6',''],['d4',''],['d5',''],['Nc3',''],['Bb4',''],['e5','Gana espacio.'],
    ['c5',''],['a3',''],['Bxc3+',''],['bxc3',''],['Ne7',''],['Qg4',''],['O-O',''],
    ['Bd3',''],['Nbc6',''],['Qh5',''],['g6',''],['Qe2',''],['Ng6','']
  ]},
  {id:'fr-ta',t:'Francesa: Tarrasch',d:'Variante Tarrasch con Nd2.',cat:'white',u:'w',m:[
    ['e4',''],['e6',''],['d4',''],['d5',''],['Nd2',''],['c5',''],['exd5',''],['exd5',''],
    ['Nf3',''],['Nc6',''],['Bb5',''],['Bd6',''],['O-O',''],['Ne7',''],['dxc5',''],['Bxc5','']
  ]},

  /* ===== CARO-KANN (blancas) ===== */
  {id:'ck-cl',t:'Caro-Kann: Clásica',d:'Respuesta clásica con Nc3.',cat:'white',u:'w',m:[
    ['e4',''],['c6',''],['d4',''],['d5',''],['Nc3',''],['dxe4',''],['Nxe4',''],['Bf5',''],
    ['Ng3',''],['Bg6',''],['h4','Gana espacio.'],['h6',''],['Nf3',''],['Nd7',''],
    ['h5',''],['Bh7',''],['Bd3',''],['Bxd3',''],['Qxd3',''],['e6','']
  ]},
  {id:'ck-av',t:'Caro-Kann: Avance',d:'Variante del avance con e5.',cat:'white',u:'w',m:[
    ['e4',''],['c6',''],['d4',''],['d5',''],['e5','Gana espacio.'],['Bf5',''],
    ['Nf3',''],['e6',''],['Be2',''],['c5',''],['Be3',''],['Qb6',''],['Qc1',''],['cxd4','']
  ]},

  /* ===== LONDRES ===== */
  {id:'londres',t:'Sistema Londres',d:'Sistema sólido con Bf4.',cat:'white',u:'w',m:[
    ['d4',''],['d5',''],['Bf4','Desarrolla fuera de la cadena.'],['Nf6',''],['e3',''],['c5',''],
    ['c3',''],['Nc6',''],['Nd2',''],['Bf5',''],['Ngf3',''],['e6',''],['Bb5',''],['Qb6','']
  ]},

  /* ===== TORRE ===== */
  {id:'torre',t:'Sistema Torre',d:'Ataque Torre con Bg5.',cat:'white',u:'w',m:[
    ['d4',''],['Nf6',''],['Nf3',''],['e6',''],['Bg5','Clava el caballo.'],['d5',''],
    ['e3',''],['Be7',''],['Nbd2',''],['O-O',''],['Bd3',''],['b6',''],['c3',''],['Bb7',''],
    ['O-O',''],['Nbd7',''],['Ne5',''],['Nxe5',''],['dxe5',''],['Nd7','']
  ]},

  /* ===== ATAQUE INDIO DE REY ===== */
  {id:'kia',t:'Ataque Indio de Rey',d:'Sistema agresivo con f3+g4.',cat:'white',u:'w',m:[
    ['d4',''],['Nf6',''],['c4',''],['g6',''],['Nc3',''],['Bg7',''],['e4',''],['d6',''],
    ['f3','Sostiene e4.'],['O-O',''],['Be3',''],['e5',''],['d5','Cierra el centro.'],['c6',''],
    ['Qd2',''],['cxd5',''],['cxd5',''],['a6',''],['g4','Ataque al rey.'],['Nbd7','']
  ]},

  /* ===== PIRC (blancas) ===== */
  {id:'pirc-bl',t:'Pirc: Ataque austríaco',d:'Respuesta blanca a 1...d6.',cat:'white',u:'w',m:[
    ['e4',''],['d6',''],['d4',''],['Nf6',''],['Nc3',''],['g6',''],['Be3',''],['Bg7',''],
    ['Qd2',''],['c6',''],['f3',''],['b5',''],['Nge2',''],['Nbd7',''],['Bh6',''],['Bxh6',''],
    ['Qxh6',''],['Bb7',''],['O-O-O',''],['Qa5','']
  ]},

  /* ===== ESCANDINAVA (blancas) ===== */
  {id:'escand-bl',t:'Escandinava: Ataque central',d:'Respuesta a 1...d5.',cat:'white',u:'w',m:[
    ['e4',''],['d5',''],['exd5',''],['Qxd5',''],['Nc3','Gana tempo.'],['Qa5',''],['d4',''],
    ['Nf6',''],['Nf3',''],['c6',''],['Bc4',''],['Bf5',''],['Bd2',''],['e6',''],
    ['Qe2',''],['Bb4',''],['O-O-O',''],['Nbd7',''],['Ne5',''],['Nxe5','']
  ]},

  /* ===== VIENESA ===== */
  {id:'vien',t:'Vienesa',d:'Sistema agresivo con f4.',cat:'white',u:'w',m:[
    ['e4',''],['e5',''],['Nc3',''],['Nf6',''],['f4','Ataque al centro.'],['d5',''],
    ['fxe5',''],['Nxe4',''],['Nf3',''],['Be7',''],['d4',''],['O-O',''],['Bd3',''],['f5',''],
    ['exf6',''],['Nxf6',''],['O-O',''],['Bd6',''],['Ne2',''],['c6','']
  ]}
];

const OPENINGS_BLACK = [
  /* ===== SICILIANA (4 variantes negras) ===== */
  {id:'sic-naj',t:'Siciliana: Najdorf',d:'La defensa más sólida contra 1.e4.',cat:'black',u:'b',m:[
    ['e4',''],['c5',''],['Nf3',''],['d6',''],['d4',''],['cxd4',''],['Nxd4',''],['Nf6',''],
    ['Nc3',''],['a6','Controla b5.'],['Be3',''],['e5',''],['Nb3',''],['Be6',''],
    ['f3',''],['Be7',''],['Qd2',''],['O-O',''],['O-O-O',''],['Nbd7','']
  ]},
  {id:'sic-dra',t:'Siciliana: Dragón',d:'Fianchetto del alfil de rey.',cat:'black',u:'b',m:[
    ['e4',''],['c5',''],['Nf3',''],['d6',''],['d4',''],['cxd4',''],['Nxd4',''],['Nf6',''],
    ['Nc3',''],['g6',''],['Be3',''],['Bg7',''],['f3',''],['O-O',''],
    ['Qd2',''],['Nc6',''],['Bc4',''],['Bd7',''],['O-O-O',''],['Rc8','']
  ]},
  {id:'sic-sch',t:'Siciliana: Scheveningen',d:'Estructura flexible con ...e6.',cat:'black',u:'b',m:[
    ['e4',''],['c5',''],['Nf3',''],['d6',''],['d4',''],['cxd4',''],['Nxd4',''],['Nf6',''],
    ['Nc3',''],['e6',''],['Be2',''],['Be7',''],['O-O',''],['O-O',''],
    ['f4',''],['Nc6',''],['Be3',''],['Bd7',''],['Qe1',''],['Nxd4','']
  ]},
  {id:'sic-sve',t:'Siciliana: Sveshnikov',d:'Sistema moderno con ...e5.',cat:'black',u:'b',m:[
    ['e4',''],['c5',''],['Nf3',''],['Nc6',''],['d4',''],['cxd4',''],['Nxd4',''],['Nf6',''],
    ['Nc3',''],['e5',''],['Ndb5',''],['d6',''],['Bg5',''],['a6',''],['Na3',''],['b5',''],
    ['Bxf6',''],['gxf6',''],['Nd5',''],['f5','']
  ]},

  /* ===== FRANCESA (2 variantes negras) ===== */
  {id:'fr-win',t:'Francesa: Winawer',d:'Defensa aguda con ...Bb4+.',cat:'black',u:'b',m:[
    ['e4',''],['e6',''],['d4',''],['d5',''],['Nc3',''],['Bb4','Clava el caballo.'],
    ['e5',''],['c5',''],['a3',''],['Bxc3+',''],['bxc3',''],['Ne7',''],['Qg4',''],['Qc7',''],
    ['Qxg7',''],['Rg8',''],['Qxh7',''],['cxd4',''],['Ne2',''],['Nbc6','']
  ]},
  {id:'fr-cl',t:'Francesa: Clásica',d:'Sólida con ...Nf6 y ...Be7.',cat:'black',u:'b',m:[
    ['e4',''],['e6',''],['d4',''],['d5',''],['Nc3',''],['Nf6',''],['Bg5',''],['Be7',''],
    ['e5',''],['Nfd7',''],['Bxe7',''],['Qxe7',''],['f4',''],['O-O',''],
    ['Nf3',''],['c5',''],['Qd2',''],['Nc6','']
  ]},

  /* ===== CARO-KANN (2 variantes negras) ===== */
  {id:'ck-cl-ne',t:'Caro-Kann: Clásica (negra)',d:'Sólida con ...Bf5.',cat:'black',u:'b',m:[
    ['e4',''],['c6',''],['d4',''],['d5',''],['Nc3',''],['dxe4',''],['Nxe4',''],['Bf5',''],
    ['Ng3',''],['Bg6',''],['h4',''],['h6',''],['Nf3',''],['Nd7',''],
    ['h5',''],['Bh7',''],['Bd3',''],['Bxd3',''],['Qxd3',''],['e6','']
  ]},
  {id:'ck-av-ne',t:'Caro-Kann: Avance (negra)',d:'Respuesta a 3.e5.',cat:'black',u:'b',m:[
    ['e4',''],['c6',''],['d4',''],['d5',''],['e5',''],['Bf5',''],
    ['Nf3',''],['e6',''],['Be2',''],['c5',''],['Be3',''],['Qb6',''],['Qc1',''],['cxd4','']
  ]},

  /* ===== PIRC (negra) ===== */
  {id:'pirc-ne',t:'Pirc (negra)',d:'Sistema hipermoderno.',cat:'black',u:'b',m:[
    ['e4',''],['d6',''],['d4',''],['Nf6',''],['Nc3',''],['g6',''],['Be3',''],['Bg7',''],
    ['Qd2',''],['c6',''],['f3',''],['O-O',''],['O-O-O',''],['b5',''],['e5',''],['dxe5',''],
    ['dxe5',''],['Qxd2+',''],['Bxd2',''],['Nfd7','']
  ]},

  /* ===== ALEKHINE (negra) ===== */
  {id:'alekh-ne',t:'Alekhine',d:'...Nf6 invita a avanzar.',cat:'black',u:'b',m:[
    ['e4',''],['Nf6',''],['e5',''],['Nd5',''],['d4',''],['d6',''],
    ['Nf3',''],['dxe5',''],['Nxe5',''],['c6',''],['Be2',''],['Bf5',''],
    ['O-O',''],['Nd7',''],['Nf3',''],['e6',''],['c4',''],['N5b6','']
  ]},

  /* ===== NIMZO-INDIA ===== */
  {id:'nimzo',t:'Nimzo-India',d:'...Bb4+ contra 1.d4.',cat:'black',u:'b',m:[
    ['d4',''],['Nf6',''],['c4',''],['e6',''],['Nc3',''],['Bb4','Clava el caballo.'],
    ['e3',''],['O-O',''],['Bd3',''],['d5',''],['Nf3',''],['c5',''],
    ['O-O',''],['Nc6',''],['a3',''],['Bxc3',''],['bxc3',''],['dxc4',''],['Bxc4',''],['Qc7','']
  ]},

  /* ===== INDIA DE REY ===== */
  {id:'kid',t:'India de Rey',d:'...g6 y ...e5. Contragolpe.',cat:'black',u:'b',m:[
    ['d4',''],['Nf6',''],['c4',''],['g6',''],['Nc3',''],['Bg7',''],['e4',''],['d6',''],
    ['Nf3',''],['O-O',''],['Be2',''],['e5',''],['d5',''],['a5',''],
    ['Bg5',''],['h6',''],['Bh4',''],['Na6',''],['O-O',''],['Qe8','']
  ]},

  /* ===== GRUENFELD ===== */
  {id:'gruen',t:'Gruenfeld',d:'Cede el centro para atacarlo.',cat:'black',u:'b',m:[
    ['d4',''],['Nf6',''],['c4',''],['g6',''],['Nc3',''],['d5','Cede el centro.'],
    ['cxd5',''],['Nxd5',''],['e4',''],['Nxc3',''],['bxc3',''],['Bg7',''],['Bc4',''],['c5',''],
    ['Ne2',''],['Nc6',''],['Be3',''],['O-O',''],['O-O',''],['Bg4','']
  ]},

  /* ===== ESLAVA ===== */
  {id:'eslava',t:'Eslava',d:'...c6 sólida.',cat:'black',u:'b',m:[
    ['d4',''],['d5',''],['c4',''],['c6',''],['Nf3',''],['Nf6',''],['Nc3',''],['dxc4',''],
    ['a4',''],['Bf5',''],['e3',''],['e6',''],['Bxc4',''],['Bb4',''],['O-O',''],['Nbd7',''],
    ['Qe2',''],['Bg6',''],['Ne5',''],['Nxe5','']
  ]},

  /* ===== HOLANDESA ===== */
  {id:'holan',t:'Holandesa',d:'...f5 ataca el flanco rey.',cat:'black',u:'b',m:[
    ['d4',''],['f5','Ataca el flanco rey.'],['g3',''],['Nf6',''],['Bg2',''],['e6',''],
    ['Nf3',''],['Be7',''],['O-O',''],['O-O',''],['c4',''],['d6',''],
    ['Nc3',''],['Qe8',''],['Re1',''],['Qh5',''],['e4','Abre el centro.'],['fxe4','']
  ]}
];
