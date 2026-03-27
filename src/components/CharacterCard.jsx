import React from 'react';
import * as Icons from 'lucide-react';

const CharacterCard = ({ character, isTurn, onAbilityClick }) => {
  const Icon = Icons[character.icon] || Icons.User;
  
  // Convert hex to RGB for CSS variables
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
      '255, 255, 255';
  };

  const accentRgb = hexToRgb(character.color);

  return (
    <div 
      className={`character-card ${isTurn ? 'active-turn' : ''}`}
      style={{ 
        '--char-accent': character.color,
        '--char-accent-rgb': accentRgb
      }}
    >
      <div className="character-header">
        <div className="character-icon">
          <Icon size={24} />
        </div>
        <div className="character-info">
          <h2>{character.name}</h2>
          <p>{character.title}</p>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-label">
          <span>HP</span>
          <span>{character.hp} / {character.maxHp || 100}</span>
        </div>
        <div className="stat-item">
          <div 
            className="stat-fill hp-fill" 
            style={{ width: `${(character.hp / (character.maxHp || 100)) * 100}%` }}
          />
        </div>

        <div className="stat-label">
          <span>Energy</span>
          <span>{character.energy} / 100</span>
        </div>
        <div className="stat-item">
          <div 
            className="stat-fill energy-fill" 
            style={{ width: `${character.energy}%` }}
          />
        </div>
      </div>

      <div className="passive-info" style={{ marginTop: '15px' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: character.color }}>
          PASSIVE: {character.passive.name}
        </p>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
          {character.passive.description}
        </p>
      </div>

      <div className="abilities-grid">
        {character.abilities.map((ability) => (
          <button
            key={ability.id}
            className="ability-btn"
            disabled={!isTurn || character.energy < ability.cost}
            onClick={() => onAbilityClick(ability)}
          >
            <span style={{ fontSize: '0.85rem' }}>{ability.name}</span>
            <span className="ability-cost">{ability.cost} E</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CharacterCard;
