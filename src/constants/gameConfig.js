export const CHARACTERS = {
  HASAN: {
    id: 'hasan',
    name: 'Hasan',
    title: 'Divine Guardian',
    color: '#FFD700',
    icon: 'ShieldCheck',
    hp: 120,
    energy: 100,
    passive: {
      name: 'Faith Shield',
      description: 'Starts with 10 Shield every turn.'
    },
    abilities: [
      { id: 'h1', name: 'Holy Light', cost: 20, type: 'heal', value: 30, target: 'self_or_ally', desc: 'Heals target for 30 HP.' },
      { id: 'h2', name: 'Divine Judgment', cost: 40, type: 'attack', value: 25, target: 'enemy', desc: 'Deals 25 Holy damage.' },
      { id: 'h3', name: 'Prayer', cost: 0, type: 'buff', value: 10, target: 'team', desc: 'Adds 10 Shield to all allies.' }
    ]
  },
  SEMIH: {
    id: 'semih',
    name: 'Semih',
    title: 'Gluttonous Berserker',
    color: '#FF69B4',
    icon: 'Utensils',
    hp: 150,
    energy: 100,
    passive: {
      name: 'Sugar Rush',
      description: 'Gains +2 Attack for each Food card played.'
    },
    abilities: [
      { id: 's1', name: 'Baklava Boost', cost: 30, type: 'buff', value: 15, target: 'self', desc: 'Gains 15 Attack for 2 turns.' },
      { id: 's2', name: 'Big Bite', cost: 40, type: 'attack', value: 35, target: 'enemy', desc: 'Deals 35 damage and heals for 5.' },
      { id: 's3', name: 'Dessert Storm', cost: 60, type: 'attack_all', value: 20, target: 'enemies', desc: 'Deals 20 damage to all enemies.' }
    ]
  },
  BARIS: {
    id: 'baris',
    name: 'Barış',
    title: 'Shadow Hacker',
    color: '#00FF00',
    icon: 'Terminal',
    hp: 90,
    energy: 120,
    passive: {
      name: 'Ghost Protocol',
      description: 'Can see 2 random cards of an opponent.'
    },
    abilities: [
      { id: 'b1', name: 'Firewall', cost: 25, type: 'shield', value: 40, target: 'self', desc: 'Creates a 40 HP shield.' },
      { id: 'b2', name: 'Data Breach', cost: 35, type: 'debuff', value: 0, target: 'enemy', desc: 'Enemy loses 1 turn ability use.' },
      { id: 'b3', name: 'Overclock', cost: 50, type: 'draw', value: 3, target: 'self', desc: 'Draws 3 cards and gains 20 Energy.' }
    ]
  },
  EREN: {
    id: 'eren',
    name: 'Eren',
    title: 'Iron Lifter',
    color: '#FF4500',
    icon: 'Dumbbell',
    hp: 140,
    energy: 80,
    passive: {
      name: 'Hypertrophy',
      description: 'Gains permanent +5 max HP every 3 turns.'
    },
    abilities: [
      { id: 'e1', name: 'Deadlift', cost: 20, type: 'attack', value: 30, target: 'enemy', desc: 'Deals 30 heavy physical damage.' },
      { id: 'e2', name: 'Iron Core', cost: 30, type: 'buff', value: 50, target: 'self', desc: 'Reduces incoming damage by 50% for 1 turn.' },
      { id: 'e3', name: 'Flex', cost: 0, type: 'taunt', value: 0, target: 'allies', desc: 'Forces enemies to target Eren next turn.' }
    ]
  },
  ERKAN: {
    id: 'erkan',
    name: 'Erkan',
    title: 'Cloud-Reacher',
    color: '#87CEEB',
    icon: 'ArrowUpFromLine',
    hp: 110,
    energy: 100,
    passive: {
      name: 'High Ground',
      description: 'Cannot be targeted by Melee cards.'
    },
    abilities: [
      { id: 'ek1', name: 'Sky Drop', cost: 30, type: 'attack', value: 35, target: 'enemy', desc: 'Deals 35 damage from above.' },
      { id: 'ek2', name: 'Long Reach', cost: 25, type: 'attack', value: 20, target: 'enemy', desc: 'Hits 2 enemies for 20 damage each.' },
      { id: 'ek3', name: 'Mist Cover', cost: 40, type: 'buff', value: 0, target: 'team', desc: 'Team gets 30% evasion for 1 turn.' }
    ]
  },
  MELIH: {
    id: 'melih',
    name: 'Melih',
    title: 'Master of Certificates',
    color: '#4B0082',
    icon: 'Award',
    hp: 100,
    energy: 110,
    passive: {
      name: 'Lifelong Learner',
      description: 'Every card played adds a Badge. 5 Badges = Double Damage.'
    },
    abilities: [
      { id: 'm1', name: 'Skill Upgrade', cost: 20, type: 'buff', value: 5, target: 'self', desc: 'Permanent +5 Attack (stacks).' },
      { id: 'm2', name: 'Certify', cost: 30, type: 'attack', value: 25, target: 'enemy', desc: 'Deals 25 damage and tags enemy.' },
      { id: 'm3', name: 'Final Exam', cost: 70, type: 'attack_all', value: 50, target: 'enemies', desc: 'Deals massive damage based on Badges.' }
    ]
  }
};
