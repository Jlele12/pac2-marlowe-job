// dialogue.js — Gus the night guard's dialogue tree. He remembers what you did.
export const GUS_LINES = {
  first: [
    { say: 'Gus: "Mm. Thief, are ya? Third one this month. Lock yourself in if you like — door bolts at midnight."' },
    { say: 'Remy: "Charming place you guard, Gus."', then: 'topicCase' },
  ],
  acquainted: [
    { say: 'Gus: "Back already, Vale? The case, I suppose."', then: 'topicCase' },
  ],
  wantsCoin: [
    { say: 'Gus: "Say... you find my lucky coin under that bench, the vault code is yours. Fair trade, no cops."', need: 'coin' },
  ],
  grateful: [
    { say: 'Gus: "CODE: 7-3-1-9. Write it on your hand if you have to. Now quit loitering."' },
    { action: (state) => { state.flags.hasVaultCode = true; state.gusMood = 'grateful'; } },
  ],
  topicCase: [
    { say: 'Gus: "Brass key fits the gallery case. Glass cutter inside — you\'ll want it for the vault glass. Fuse in the cabinet is blown, mind the dark."' },
  ],
};

// topicCase node text shown when Remy asks about the display case.
export const REMY_ASK_CASE = 'Remy: "That opal case in the gallery. How does one open a thing like it?"';

export function talkToGus(state) {
  state.flags.metGus = true;
  if (state.flags.returnedCoin) {
    if (!state.flags.hasVaultCode) {
      state.flags.hasVaultCode = true;
      return 'Gus: "CODE: 7-3-1-9. You didn\'t hear it from me. Now scram before I remember I\'m a guard."';
    }
    return 'Gus: "Go on, Vale. Some of us work for a living."';
  }
  if (state.inventory.includes('coin')) {
    return 'Gus: "That coin is mine, thief. Hand it back and we\'ll talk about the vault."';
  }
  if (!state.flags.toldAboutCase) {
    state.flags.toldAboutCase = true;
    return 'Gus: "Brass key opens the gallery case. Inside: a glass cutter. The vault? My code — but nothing in this world is free."';
  }
  return 'Gus: "Coin. Under the bench. My back gave out in \'98. Go on, you know the drill."';
}
