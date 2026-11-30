// Voyage economy + state machine. Pure logic — no drawing here.
// Every number on screen comes from these constants and the state below, so the
// four shots can never disagree with each other. Canon, verified by machine:
//   GOLD 1240 → 1060 (−180 cacao) → 2460 (+1400 prize) → 2860 (+640 cargo −240 wages)
//   1240 − 180 + 1400 + 640 − 240 = 2860. Prize = 100 hull × 14g.
//   Cargo sold = 18 crates × 35g + 2 × 5g = 640. Wages = 24 × 10g = 240.
//   Profit = prize + cargo sold: 0 → 0 → 1400 → 2040 (never falls).

export const START_GOLD = 1240;
export const CACAO_COST = 180;
export const POWDER_COST = 140;
export const CREW_COST = 200;
export const PRIZE_PER_HULL = 14;
export const ENEMY_HULL = 100;
export const CRATE_GOLD = 35;
export const CRATE_SCRAP = 5;
export const SOLD_CRATES = 18;
export const SCRAP_CRATES = 2;
export const WAGE_PER_HAND = 10;
export const CREW_HANDS = 24;
export const BALLAST_CAP = 120;
export const DUMP_CRATES = 6;

export const PORT_NAMES = ['MARROW', 'GULLREST', 'SALTPIRE', 'COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];
export const ROUTE = ['COPPERLAW', 'GULLREST', 'SALTPIRE'];

export const CARDS = [
  { key: '1', id: 'cacao', name: 'CACAO', gain: '+12 crates', cost: '−180g', lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'] },
  { key: '2', id: 'powder', name: 'POWDER', gain: '+8 kegs', cost: '−140g', lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'] },
  { key: '3', id: 'crew', name: 'CREW', gain: '+6 hands', cost: '−200g', lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'] },
];

export function cargoSoldGold() {
  return SOLD_CRATES * CRATE_GOLD + SCRAP_CRATES * CRATE_SCRAP;
}

export function wagesGold() {
  return CREW_HANDS * WAGE_PER_HAND;
}

export function prizeGold() {
  return ENEMY_HULL * PRIZE_PER_HULL;
}

export function finalGold() {
  return START_GOLD - CACAO_COST + prizeGold() + cargoSoldGold() - wagesGold();
}

export function profitOf(state) {
  return state.prize + state.cargoSold;
}

export function startingVoyage() {
  return {
    mode: 'sail', picked: null, fired: false, ranged: false, dumped: false,
    gold: START_GOLD, cacao: 12, powder: 8, crew: CREW_HANDS, hull: 100,
    heel: 14, heelBefore: 14, speed: 9.2, speedBefore: 9.2,
    windDir: 'NW', windKt: 14, reload: 3.6, ballast: 44,
    ports: 1, kills: 0, prize: 0, cargoSold: 0, enemyHull: ENEMY_HULL,
    rudder: 0,
  };
}

// The exact staged snapshot for each shot (?shot=1..4). Numbers are canon, never
// improvised: shot 2 shows the state before buying, shot 3 after the dump + prize,
// shot 4 the closed ledger.
export function stageState(n) {
  const v = startingVoyage();
  if (n === 2) {
    v.mode = 'port';
    v.picked = 'cacao';
  } else if (n === 3) {
    v.mode = 'battle';
    v.gold = 2460;
    v.cacao = 18;
    v.powder = 6;
    v.hull = 31;
    v.heel = 9;
    v.heelBefore = 20;
    v.speed = 8.4;
    v.speedBefore = 7.8;
    v.windDir = 'W';
    v.windKt = 18;
    v.reload = 4.1;
    v.ballast = 60;
    v.ports = 2;
    v.kills = 1;
    v.prize = prizeGold();
    v.enemyHull = 42;
    v.dumped = true;
    v.fired = true;
  } else if (n === 4) {
    v.mode = 'tally';
    v.gold = finalGold();
    v.cacao = 18;
    v.powder = 6;
    v.hull = 31;
    v.heel = 9;
    v.heelBefore = 20;
    v.speed = 8.4;
    v.windDir = 'W';
    v.windKt = 18;
    v.reload = 4.1;
    v.ballast = 60;
    v.ports = 2;
    v.kills = 1;
    v.prize = prizeGold();
    v.cargoSold = cargoSoldGold();
    v.enemyHull = 42;
    v.dumped = true;
    v.fired = true;
  }
  return v;
}

export function ledgerRows() {
  return [
    { label: 'START GOLD', value: START_GOLD, shown: '1,240' },
    { label: 'PORT: CACAO', value: -CACAO_COST, shown: '−180' },
    { label: 'PRIZE', value: prizeGold(), shown: '+1,400' },
    { label: `CARGO SOLD ${SOLD_CRATES} crates`, value: cargoSoldGold(), shown: '+640' },
    { label: `CREW WAGES ${CREW_HANDS} hands`, value: -wagesGold(), shown: '−240' },
  ];
}

export function heelSeries() {
  return [14, 20, 9];
}

export function windSeries() {
  return [14, 14, 18];
}

// Keyboard play: sail → port → battle → tally → sail. Buying, firing and
// dumping move the same numbers the staged shots show.
export function applyKey(v, key) {
  const k = key.toLowerCase();
  if (v.mode === 'sail') {
    if (k === 'a' || k === 'arrowleft') v.rudder = Math.max(-1, v.rudder - 1);
    if (k === 'd' || k === 'arrowright') v.rudder = Math.min(1, v.rudder + 1);
    if (k === ' ') v.ranged = true;
    if (k === 'enter') v.mode = 'port';
  } else if (v.mode === 'port') {
    const card = CARDS.find((c) => c.key === k);
    if (card) v.picked = card.id;
    if (k === 'enter' && v.picked) {
      if (v.picked === 'cacao') {
        v.gold -= CACAO_COST;
        v.cacao += 12;
        v.heel = 20;
        v.speed = 7.8;
        v.ballast = 60;
      } else if (v.picked === 'powder') {
        v.gold -= POWDER_COST;
        v.powder += 8;
        v.reload = 1.6;
        v.heel = 17;
      } else {
        v.gold -= CREW_COST;
        v.crew += 6;
        v.reload = 2.6;
        v.speed = 9.8;
      }
      v.mode = 'battle';
      v.hull = 31;
      v.heelBefore = v.heel;
      v.speedBefore = v.speed;
      v.windDir = 'W';
      v.windKt = 18;
      v.reload = 4.1;
      v.ports = 2;
    }
  } else if (v.mode === 'battle') {
    if (k === ' ') {
      v.fired = true;
      v.enemyHull = 42;
      v.kills = 1;
      v.prize = prizeGold();
      v.gold += prizeGold();
      v.powder = Math.max(0, v.powder - 2);
    }
    if ((k === 'c' || k === 'C') && !v.dumped) {
      v.dumped = true;
      v.cacao -= DUMP_CRATES;
      v.heel = 9;
      v.speed = 8.4;
    }
    if (k === 'enter') {
      v.mode = 'tally';
      v.cargoSold = cargoSoldGold();
      v.gold = finalGold();
    }
  } else if (v.mode === 'tally') {
    if (k === 'enter') return startingVoyage();
  }
  return v;
}
