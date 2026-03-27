export const INITIAL_GAME_STATE = (characters) => ({
  players: Object.keys(characters).map(id => ({
    ...characters[id],
    hp: characters[id].hp,
    maxHp: characters[id].hp,
    energy: characters[id].energy,
    badges: 0,
    shield: 0,
    isDead: false,
    effects: []
  })),
  turnIndex: 0,
  log: ['Game started! Hasan, Semih, Barış, Eren, Erkan, and Melih enter the arena.'],
  isGameOver: false,
  winner: null
});

export const processTurn = (state, ability, targetIndex) => {
  const currentState = JSON.parse(JSON.stringify(state));
  const activePlayer = currentState.players[currentState.turnIndex];
  
  if (activePlayer.energy < ability.cost) return state;

  // Deduct cost
  activePlayer.energy -= ability.cost;
  activePlayer.badges += 1;

  const target = currentState.players[targetIndex];
  let logMsg = `${activePlayer.name} uses ${ability.name}`;

  switch (ability.type) {
    case 'attack':
      let damage = ability.value;
      // Melih's passive: Double damage every 5 badges
      if (activePlayer.id === 'melih' && activePlayer.badges % 5 === 0) {
        damage *= 2;
        logMsg += " (CRITICAL DOWNLOAD!)";
      }
      
      // Erkan's passive: High Ground (Can't be hit by melee)
      // For simplicity, let's say Eren's attack is melee
      if (target.id === 'erkan' && activePlayer.id === 'eren') {
        logMsg += " but Erkan is too high up!";
      } else {
        const actualDamage = Math.max(0, damage - target.shield);
        target.shield = Math.max(0, target.shield - damage);
        target.hp -= actualDamage;
        logMsg += ` on ${target.name} for ${damage} damage.`;
      }
      break;

    case 'heal':
      target.hp = Math.min(target.maxHp, target.hp + ability.value);
      logMsg += ` on ${target.name}, healing for ${ability.value} HP.`;
      break;

    case 'shield':
      target.shield += ability.value;
      logMsg += `, gaining ${ability.value} shield.`;
      break;

    case 'buff':
      // Simplified buffs
      if (ability.target === 'team') {
        currentState.players.forEach(p => {
          if (!p.isDead) p.shield += ability.value;
        });
        logMsg += ` to boost the whole squad!`;
      } else {
        activePlayer.energy += 20; // Example: Overclock
        logMsg += ` to recharge!`;
      }
      break;
      
    case 'attack_all':
      currentState.players.forEach((p, idx) => {
        if (idx !== currentState.turnIndex && !p.isDead) {
          p.hp -= ability.value;
        }
      });
      logMsg += ` hitting everyone!`;
      break;
  }

  // Check deaths
  currentState.players.forEach(p => {
    if (p.hp <= 0) {
      p.hp = 0;
      p.isDead = true;
    }
  });

  // Log and Next Turn
  currentState.log.push(logMsg);
  
  // Find next living player
  let nextIdx = (currentState.turnIndex + 1) % currentState.players.length;
  while (currentState.players[nextIdx].isDead) {
    nextIdx = (nextIdx + 1) % currentState.players.length;
    if (nextIdx === currentState.turnIndex) break; // All dead?
  }
  
  currentState.turnIndex = nextIdx;
  
  // Eren's Passive: Hypertrophy (Every 3 turns)
  if (currentState.turnIndex === 0) { // Round ended
    const eren = currentState.players.find(p => p.id === 'eren');
    if (eren && !eren.isDead) {
      eren.maxHp += 5;
      eren.hp += 5;
    }
  }

  // Hasan's Passive: Faith Shield
  const nextPlayer = currentState.players[currentState.turnIndex];
  if (nextPlayer.id === 'hasan') {
    nextPlayer.shield += 10;
  }

  // Check Game Over
  const livingPlayers = currentState.players.filter(p => !p.isDead);
  if (livingPlayers.length <= 1) {
    currentState.isGameOver = true;
    currentState.winner = livingPlayers[0]?.name || 'No one';
    currentState.log.push(`GAME OVER! ${currentState.winner} WINS!`);
  }

  return currentState;
};
