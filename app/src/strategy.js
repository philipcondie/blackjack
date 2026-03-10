// Basic Strategy Engine
// Based on standard 6-deck, dealer stands on soft 17, DAS allowed

export const ACTIONS = {
  H: 'H',   // Hit
  S: 'S',   // Stand
  D: 'D',   // Double (hit if not allowed)
  P: 'P',   // Split
};

export const ACTION_LABELS = {
  H: 'Hit',
  S: 'Stand',
  D: 'Double',
  P: 'Split',
};

export const ACTION_COLORS = {
  H: '#e74c3c',
  S: '#27ae60',
  D: '#f39c12',
  P: '#2980b9',
};

// Dealer upcards: 2-10, A (represented as 11)
// Columns: dealer 2,3,4,5,6,7,8,9,10,A
const DEALER_COLS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// Hard totals: player total 5-21 vs dealer upcard
// Row = player hard total, Col = dealer upcard (2-10, A)
const HARD_STRATEGY = {
  //        2    3    4    5    6    7    8    9   10    A
  5:  [    'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  6:  [    'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  7:  [    'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  8:  [    'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
  9:  [    'H', 'D', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],
  10: [    'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H'],
  11: [    'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'H'],
  12: [    'H', 'H', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
  13: [    'S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
  14: [    'S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
  15: [    'S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
  16: [    'S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
  17: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
  18: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
  19: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
  20: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
  21: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
};

// Soft totals: player has an Ace + another card
// Row = non-ace card value (2-9), Col = dealer upcard
const SOFT_STRATEGY = {
  //        2    3    4    5    6    7    8    9   10    A
  2:  [    'H', 'H', 'H', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],  // A,2
  3:  [    'H', 'H', 'H', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],  // A,3
  4:  [    'H', 'H', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],  // A,4
  5:  [    'H', 'H', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],  // A,5
  6:  [    'H', 'D', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],  // A,6
  7:  [    'S', 'D', 'D', 'D', 'D', 'S', 'S', 'H', 'H', 'H'],  // A,7
  8:  [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],  // A,8
  9:  [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],  // A,9
};

// Pairs: player has two of the same card
// Row = card value (2-10, A=11), Col = dealer upcard
const PAIR_STRATEGY = {
  //        2    3    4    5    6    7    8    9   10    A
  2:  [    'P', 'P', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H'],  // 2,2
  3:  [    'P', 'P', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H'],  // 3,3
  4:  [    'H', 'H', 'H', 'P', 'P', 'H', 'H', 'H', 'H', 'H'],  // 4,4
  5:  [    'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H'],  // 5,5 (never split, treat as 10)
  6:  [    'P', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H', 'H'],  // 6,6
  7:  [    'P', 'P', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H'],  // 7,7
  8:  [    'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],  // 8,8
  9:  [    'P', 'P', 'P', 'P', 'P', 'S', 'P', 'P', 'S', 'S'],  // 9,9
  10: [    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],  // 10,10 (never split)
  11: [    'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],  // A,A
};

function getDealerColIndex(dealerUpcard) {
  return DEALER_COLS.indexOf(dealerUpcard);
}

// Returns the correct action given hand info and allowed actions
// handType: 'hard' | 'soft' | 'pair'
// playerKey: the row key in the relevant table
// dealerUpcard: 2-10 or 11 (Ace)
// allowedActions: array of action strings e.g. ['H','S','D','P']
export function getCorrectAction(handType, playerKey, dealerUpcard, allowedActions) {
  const col = getDealerColIndex(dealerUpcard);
  let action;

  if (handType === 'pair') {
    action = PAIR_STRATEGY[playerKey]?.[col] ?? 'H';
    // If split not allowed, convert P to the hard total equivalent
    if (action === 'P' && !allowedActions.includes('P')) {
      const hardTotal = playerKey === 11 ? 12 : playerKey * 2;
      action = getCorrectAction('hard', hardTotal, dealerUpcard, allowedActions);
    }
  } else if (handType === 'soft') {
    action = SOFT_STRATEGY[playerKey]?.[col] ?? 'H';
  } else {
    action = HARD_STRATEGY[playerKey]?.[col] ?? 'H';
  }

  // If double not allowed, fall back to hit or stand
  if (action === 'D' && !allowedActions.includes('D')) {
    // Standard fallback: double = hit for most hands
    // A,7 vs 2,3,4,5,6 falls back to stand
    if (handType === 'soft' && playerKey === 7 && [2, 3, 4, 5, 6].includes(dealerUpcard)) {
      action = 'S';
    } else {
      action = 'H';
    }
  }

  return action;
}

// Deck of cards
const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SUITS = ['♠', '♥', '♦', '♣'];

export function cardValue(rank) {
  if (['J', 'Q', 'K'].includes(rank)) return 10;
  if (rank === 'A') return 11;
  return parseInt(rank);
}

export function buildDeck(numDecks = 6) {
  const deck = [];
  for (let d = 0; d < numDecks; d++) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        deck.push({ rank, suit, value: cardValue(rank) });
      }
    }
  }
  return shuffle(deck);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Analyze a two-card hand and return { handType, playerKey, total, isSoft }
export function analyzeHand(card1, card2) {
  const v1 = card1.value;
  const v2 = card2.value;

  // Pair check
  const isPair = (card1.rank === card2.rank) ||
    (['10', 'J', 'Q', 'K'].includes(card1.rank) && ['10', 'J', 'Q', 'K'].includes(card2.rank));

  if (isPair) {
    const pairKey = card1.rank === 'A' ? 11 : Math.min(v1, 10);
    return { handType: 'pair', playerKey: pairKey, total: pairKey === 11 ? 12 : pairKey * 2, isSoft: pairKey === 11 };
  }

  // Soft hand: one ace
  if (card1.rank === 'A' || card2.rank === 'A') {
    const otherVal = card1.rank === 'A' ? v2 : v1;
    const otherCard = card1.rank === 'A' ? card2 : card1;
    // Soft key = the non-ace card value (capped at 10 for face cards)
    const softKey = Math.min(otherCard.value, 10);
    // But if otherCard is also an ace, it's a pair of aces
    // (handled above already)
    const total = 11 + Math.min(otherVal, 10);
    return { handType: 'soft', playerKey: softKey, total, isSoft: true };
  }

  // Hard hand
  const total = Math.min(v1, 10) + Math.min(v2, 10);
  return { handType: 'hard', playerKey: total, total, isSoft: false };
}

// Deal a scenario: returns { playerCards, dealerCard, handType, playerKey }
// focusFilter: 'all' | 'hard' | 'soft' | 'pair'
export function dealScenario(deck, focusFilter = 'all') {
  let attempts = 0;
  while (attempts < 200) {
    attempts++;
    // Pick 3 random cards from deck
    const idx1 = Math.floor(Math.random() * deck.length);
    let idx2 = Math.floor(Math.random() * deck.length);
    while (idx2 === idx1) idx2 = Math.floor(Math.random() * deck.length);
    let idx3 = Math.floor(Math.random() * deck.length);
    while (idx3 === idx1 || idx3 === idx2) idx3 = Math.floor(Math.random() * deck.length);

    const c1 = deck[idx1];
    const c2 = deck[idx2];
    const dealer = deck[idx3];

    const analysis = analyzeHand(c1, c2);

    // Apply focus filter
    if (focusFilter !== 'all' && analysis.handType !== focusFilter) continue;

    // Skip blackjack (A + 10-value) — not a strategy decision
    if (analysis.total === 21) continue;

    // For pairs, skip if mode doesn't include split — dealt as pair focus but split not allowed
    // (caller handles this by passing focusFilter only when mode supports it)

    const dealerUpcard = dealer.rank === 'A' ? 11 : Math.min(dealer.value, 10);

    return {
      playerCards: [c1, c2],
      dealerCard: dealer,
      dealerUpcard,
      ...analysis,
    };
  }
  // Fallback if filter is too restrictive
  return dealScenario(deck, 'all');
}

// Get all valid actions for a given mode
export function getAllowedActions(mode) {
  if (mode === 1) return ['H', 'S'];
  if (mode === 2) return ['H', 'S', 'D'];
  if (mode === 3) return ['H', 'S', 'D', 'P'];
  return ['H', 'S'];
}

export { DEALER_COLS, HARD_STRATEGY, SOFT_STRATEGY, PAIR_STRATEGY };
