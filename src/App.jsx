import React, { useState, useEffect, useRef } from 'react';
import CharacterCard from './components/CharacterCard';
import { CHARACTERS } from './constants/gameConfig';
import { INITIAL_GAME_STATE, processTurn } from './utils/gameLogic';
import { Trophy, LogOut, ChevronRight } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState(INITIAL_GAME_STATE(CHARACTERS));
  const [selectedAbility, setSelectedAbility] = useState(null);
  const logEndRef = useRef(null);

  const scrollToBottom = () => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [gameState.log]);

  const handleAbilityClick = (ability) => {
    if (ability.target === 'self' || ability.target === 'team' || ability.target === 'enemies') {
      // Auto-execute for non-targeted abilities
      const newState = processTurn(gameState, ability, gameState.turnIndex);
      setGameState(newState);
      setSelectedAbility(null);
    } else {
      setSelectedAbility(ability);
    }
  };

  const handleTargetClick = (targetIndex) => {
    if (selectedAbility) {
      const newState = processTurn(gameState, selectedAbility, targetIndex);
      setGameState(newState);
      setSelectedAbility(null);
    }
  };

  const activePlayer = gameState.players[gameState.turnIndex];

  return (
    <div className="game-container">
      <div className="turn-banner">
        {gameState.isGameOver ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Trophy color="var(--accent-gold)" />
            <span>WINNER: {gameState.winner}</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ChevronRight color={activePlayer.color} />
            <span>{activePlayer.name}'S TURN</span>
          </div>
        )}
      </div>

      <div className="arena-container">
        {gameState.players.map((player, index) => (
          <div 
            key={player.id} 
            className={`character-wrapper ${selectedAbility && !player.isDead ? 'targetable' : ''}`}
            onClick={() => selectedAbility && !player.isDead && handleTargetClick(index)}
          >
            <CharacterCard 
              character={player} 
              isTurn={!gameState.isGameOver && gameState.turnIndex === index}
              onAbilityClick={handleAbilityClick}
            />
            {selectedAbility && !player.isDead && (
              <div className="target-overlay">TARGET</div>
            )}
          </div>
        ))}
      </div>

      <div className="game-log">
        <div className="log-header">BATTLE LOG</div>
        <div className="log-content">
          {gameState.log.map((entry, i) => (
            <div key={i} className="log-entry">
              <span className="log-index">[{i + 1}]</span> {entry}
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>

      <style>{`
        .game-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          padding-top: 80px;
        }

        .character-wrapper {
          position: relative;
        }

        .targetable {
          cursor: crosshair;
        }

        .target-overlay {
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 2rem;
          color: white;
          border-radius: 24px;
          opacity: 0;
          transition: 0.2s;
          pointer-events: none;
        }

        .targetable:hover .target-overlay {
          opacity: 1;
          backdrop-filter: blur(4px);
          border: 2px solid white;
        }

        .game-log {
          position: fixed;
          right: 30px;
          bottom: 30px;
          width: 350px;
          height: 250px;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          overflow: hidden;
        }

        .log-header {
          padding: 10px 15px;
          background: rgba(255,255,255,0.05);
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--glass-border);
        }

        .log-content {
          flex: 1;
          overflow-y: auto;
          padding: 10px 15px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.8rem;
        }

        .log-entry {
          margin-bottom: 8px;
          line-height: 1.4;
          color: var(--text-primary);
        }

        .log-index {
          color: var(--text-secondary);
          margin-right: 8px;
        }

        /* Custom scrollbar */
        .log-content::-webkit-scrollbar {
          width: 4px;
        }
        .log-content::-webkit-scrollbar-thumb {
          background: var(--glass-border);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}

export default App;
