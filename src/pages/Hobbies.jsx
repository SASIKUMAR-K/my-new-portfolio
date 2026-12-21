import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiAward, FiZap, FiCpu, FiRefreshCw, FiHelpCircle } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import './Hobbies.css';

const PIECE_GLYPHS = {
  wK: '♔',
  wQ: '♕',
  wR: '♖',
  wB: '♗',
  wN: '♘',
  wP: '♙',
  bK: '♚',
  bQ: '♛',
  bR: '♜',
  bN: '♞',
  bP: '♟',
};

const PUZZLES = [
  {
    name: 'Puzzle 01 · Morphy’s Opera Sacrifice',
    goal: 'White to move — Mate in 2!',
    hint: 'Sacrifice the Queen on b8 to deflect the Black Knight, then deliver Rook checkmate on d8!',
    initial: {
      '0,4': 'bK',
      '0,7': 'bR',
      '1,3': 'bN',
      '1,5': 'bP',
      '1,6': 'bP',
      '1,7': 'bP',
      '2,1': 'bQ',
      '3,6': 'wB',
      '5,1': 'wQ',
      '7,2': 'wK',
      '7,3': 'wR',
    },
    steps: [
      {
        whiteFrom: '5,1',
        whiteTo: '0,1',
        replyFrom: '1,3',
        replyTo: '0,1',
        msg: 'Brilliant Queen Sacrifice (Qb8+)! Black plays ...Nxb8. Now finish the checkmate!',
      },
      {
        whiteFrom: '7,3',
        whiteTo: '0,3',
        msg: 'CHECKMATE (Rd8#)! Opera Mate solved — 1326+ Tactics approved!',
      },
    ],
  },
  {
    name: 'Puzzle 02 · Philidor’s Smothered Strike',
    goal: 'White to move — Mate in 2!',
    hint: 'Sacrifice your Queen on g8 (protected by your Knight on h6!), forcing ...Rxg8, then jump Nf7#!',
    initial: {
      '0,0': 'bR',
      '0,7': 'bK',
      '1,6': 'bP',
      '1,7': 'bP',
      '2,7': 'wN',
      '5,1': 'wQ',
      '6,6': 'wP',
      '6,7': 'wP',
      '7,6': 'wK',
    },
    steps: [
      {
        whiteFrom: '5,1',
        whiteTo: '0,6',
        replyFrom: '0,0',
        replyTo: '0,6',
        msg: 'Stunning Queen Sacrifice (Qg8+)! Black is forced to play ...Rxg8, boxing in the King!',
      },
      {
        whiteFrom: '2,7',
        whiteTo: '1,5',
        msg: 'SMOTHERED CHECKMATE (Nf7#)! Pure tactical artistry!',
      },
    ],
  },
];

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function ChessTacticsBoard() {
  const [pIdx, setPIdx] = useState(0);
  const puzzle = PUZZLES[pIdx];
  const [board, setBoard] = useState(() => ({ ...PUZZLES[0].initial }));
  const [stepIdx, setStepIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState(PUZZLES[0].goal);
  const [solved, setSolved] = useState(false);
  const [lastMove, setLastMove] = useState([]);
  const replyTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    };
  }, []);

  const loadPuzzle = (nextIndex) => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    const p = PUZZLES[nextIndex];
    setPIdx(nextIndex);
    setBoard({ ...p.initial });
    setStepIdx(0);
    setSelected(null);
    setStatus(p.goal);
    setSolved(false);
    setLastMove([]);
  };

  const handleSquareClick = (key) => {
    if (solved) return;
    const piece = board[key];
    const currentStep = puzzle.steps[stepIdx];
    if (!currentStep) return;

    if (!selected) {
      if (piece && piece.startsWith('w')) {
        soundEngine.playClick();
        setSelected(key);
      }
      return;
    }

    if (selected === key) {
      setSelected(null);
      return;
    }

    if (piece && piece.startsWith('w')) {
      soundEngine.playClick();
      setSelected(key);
      return;
    }

    // Attempt move
    if (selected === currentStep.whiteFrom && key === currentStep.whiteTo) {
      soundEngine.playMove();
      const nextBoard = { ...board };
      nextBoard[key] = nextBoard[selected];
      delete nextBoard[selected];
      setBoard(nextBoard);
      setSelected(null);
      setLastMove([selected, key]);
      setStatus(currentStep.msg);

      if (currentStep.replyFrom && currentStep.replyTo) {
        replyTimer.current = setTimeout(() => {
          soundEngine.playMove();
          setBoard((prev) => {
            const afterReply = { ...prev };
            afterReply[currentStep.replyTo] = afterReply[currentStep.replyFrom];
            delete afterReply[currentStep.replyFrom];
            return afterReply;
          });
          setLastMove([currentStep.replyFrom, currentStep.replyTo]);
          setStepIdx((s) => s + 1);
        }, 480);
      } else {
        soundEngine.playSuccess();
        setSolved(true);
      }
    } else {
      setSelected(null);
      setStatus('Not quite — look for a forcing check or sacrifice! (Click Hint if needed)');
    }
  };

  return (
    <div className="tactics-widget">
      <div className="tw-topbar">
        <span className="tw-title mono">{puzzle.name}</span>
        <div className="tw-btns">
          <button
            type="button"
            className="tw-btn mono"
            onClick={() => {
              soundEngine.playClick();
              setStatus(`💡 ${puzzle.hint}`);
            }}
          >
            <FiHelpCircle /> Hint
          </button>
          <button
            type="button"
            className="tw-btn mono"
            onClick={() => {
              soundEngine.playClick();
              loadPuzzle(pIdx);
            }}
          >
            <FiRefreshCw /> Reset
          </button>
          <button
            type="button"
            className="tw-btn tw-next mono"
            onClick={() => {
              soundEngine.playClick();
              loadPuzzle((pIdx + 1) % PUZZLES.length);
            }}
          >
            Switch Puzzle →
          </button>
        </div>
      </div>

      <div className={`tw-status mono ${solved ? 'is-solved' : ''}`}>{status}</div>

      <div className="chess-grid" role="grid" aria-label="Interactive Chess Tactics Board">
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => {
            const key = `${r},${c}`;
            const isDark = (r + c) % 2 === 1;
            const piece = board[key];
            const isSel = selected === key;
            const isRecent = lastMove.includes(key);
            const isTargetHint =
              selected &&
              puzzle.steps[stepIdx]?.whiteFrom === selected &&
              puzzle.steps[stepIdx]?.whiteTo === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSquareClick(key)}
                className={`chess-sq ${isDark ? 'dark' : 'light'} ${isSel ? 'selected' : ''} ${
                  isRecent ? 'recent' : ''
                }`}
              >
                {c === 0 && <span className="sq-rank mono">{8 - r}</span>}
                {r === 7 && <span className="sq-file mono">{FILES[c]}</span>}
                {isTargetHint && <span className="sq-legal-dot" />}
                {piece && (
                  <span className={`chess-piece ${piece.startsWith('w') ? 'wp' : 'bp'}`}>
                    {PIECE_GLYPHS[piece]}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

function BadmintonReflexCourt() {
  const [playing, setPlaying] = useState(false);
  const [shuttle, setShuttle] = useState(null);
  const [smashes, setSmashes] = useState([]);
  const [bestAvg, setBestAvg] = useState(null);
  const spawnTimeRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const spawnNext = (currentList) => {
    if (currentList.length >= 5) {
      setPlaying(false);
      setShuttle(null);
      const avg = Math.round(currentList.reduce((a, b) => a + b, 0) / currentList.length);
      soundEngine.playSuccess();
      setBestAvg((prev) => (prev === null || avg < prev ? avg : prev));
      return;
    }

    const delay = 420 + Math.floor(Math.random() * 550);
    timerRef.current = setTimeout(() => {
      spawnTimeRef.current = performance.now();
      setShuttle({
        x: 14 + Math.floor(Math.random() * 72),
        y: 18 + Math.floor(Math.random() * 64),
        id: currentList.length + 1,
      });
    }, delay);
  };

  const startRally = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    soundEngine.playClick();
    setSmashes([]);
    setShuttle(null);
    setPlaying(true);
    spawnNext([]);
  };

  const smashShuttle = () => {
    if (!shuttle) return;
    const elapsed = Math.max(95, Math.round(performance.now() - spawnTimeRef.current));
    soundEngine.playMove();
    const updated = [...smashes, elapsed];
    setSmashes(updated);
    setShuttle(null);
    spawnNext(updated);
  };

  const lastAvg =
    smashes.length > 0 ? Math.round(smashes.reduce((a, b) => a + b, 0) / smashes.length) : null;

  return (
    <div className="court-widget">
      <div className="tw-topbar">
        <span className="tw-title mono">Shuttle Smash Reflex Test (5 Shots)</span>
        <div className="court-metrics mono">
          <span>Shots: {smashes.length}/5</span>
          {lastAvg && <span>Avg: {lastAvg}ms</span>}
          {bestAvg && <span className="court-pb">PB: {bestAvg}ms</span>}
        </div>
      </div>

      <div className="cyber-court">
        <div className="court-net" />
        <div className="court-line-h" />
        <div className="court-line-v" />

        {!playing && smashes.length === 0 && (
          <div className="court-center-overlay">
            <p className="mono">Test your court reflexes — smash 5 shuttles as fast as you can!</p>
            <button type="button" className="court-start-btn mono" onClick={startRally}>
              🏸 START 5-SHOT RALLY
            </button>
          </div>
        )}

        {!playing && smashes.length === 5 && (
          <div className="court-center-overlay">
            <h4 className="gradient-text">
              {lastAvg < 340
                ? `⚡ Champion Reflexes! (${lastAvg}ms avg)`
                : `🔥 Solid Rally! (${lastAvg}ms avg)`}
            </h4>
            <p className="mono">
              {lastAvg < 340
                ? 'Local Tournament Champion Tier unlocked!'
                : 'Can you beat 340ms for Champion Tier?'}
            </p>
            <button type="button" className="court-start-btn mono" onClick={startRally}>
              <FiRefreshCw /> PLAY AGAIN
            </button>
          </div>
        )}

        {playing && !shuttle && (
          <span className="court-waiting mono">Watch the court... incoming serve...</span>
        )}

        {playing && shuttle && (
          <motion.button
            key={shuttle.id}
            type="button"
            className="shuttle-target"
            style={{ left: `${shuttle.x}%`, top: `${shuttle.y}%` }}
            initial={{ scale: 0, rotate: -35 }}
            animate={{ scale: 1, rotate: 0 }}
            onClick={smashShuttle}
            data-cursor="SMASH!"
          >
            🏸
          </motion.button>
        )}
      </div>
    </div>
  );
}

export default function Hobbies() {
  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 08 // PLAYABLE STRATEGY &amp; REFLEX ARENA
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Beyond the Terminal — <em className="serif-italic gradient-text">Play Live</em>
        </motion.h1>
        <p className="section-lead">
          Don&rsquo;t just read about my hobbies — solve a real Mate-in-2 Chess Tactics puzzle or test your reaction speed on the Badminton Reflex Court.
        </p>

        <div className="hobbies-showcase">
          {/* CHESS ARENA */}
          <motion.div
            className="hobby-feature-card chess-card nexus-glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="hfc-top">
              <span className="hfc-emoji">♟️</span>
              <div>
                <span className="hfc-tag chess-tag mono">CHESS.COM ELITE LEAGUE</span>
                <h2>Strategic Chess</h2>
              </div>
            </div>

            <p className="hfc-desc">
              Every move is a state tree, every game an algorithmic duel under clock pressure — training foresight, pattern recognition, and calm execution.
            </p>

            <div className="hfc-stats">
              <div className="hfc-stat chess-stat">
                <FiCpu />
                <div>
                  <span className="hfc-stat-val">1,326 Peak</span>
                  <span className="hfc-stat-label">Tactics Rating</span>
                </div>
              </div>
              <div className="hfc-stat chess-stat">
                <FiAward />
                <div>
                  <span className="hfc-stat-val">419 Wins · 853 Peak</span>
                  <span className="hfc-stat-label">Rapid Record</span>
                </div>
              </div>
            </div>

            <ChessTacticsBoard />

            <a
              href={PROFILE.chess}
              target="_blank"
              rel="noreferrer"
              className="chess-profile-btn mono"
            >
              <span>♟</span> Challenge @mr-sasikumar-k on Chess.com <FiExternalLink />
            </a>
          </motion.div>

          {/* BADMINTON ARENA */}
          <motion.div
            className="hobby-feature-card badminton-card nexus-glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="hfc-top">
              <span className="hfc-emoji">🏸</span>
              <div>
                <span className="hfc-tag mono">LOCAL TOURNAMENT CHAMPION</span>
                <h2>Competitive Badminton</h2>
              </div>
            </div>

            <p className="hfc-desc">
              My physical and mental reset button. High-speed rallies demand split-second instincts, endurance, and relentless grit — the exact energy I bring to shipping code.
            </p>

            <div className="hfc-stats">
              <div className="hfc-stat">
                <FiAward />
                <div>
                  <span className="hfc-stat-val">Local Champion</span>
                  <span className="hfc-stat-label">Tournament Titles</span>
                </div>
              </div>
              <div className="hfc-stat">
                <FiZap />
                <div>
                  <span className="hfc-stat-val">Split-Second Focus</span>
                  <span className="hfc-stat-label">Endurance &amp; Agility</span>
                </div>
              </div>
            </div>

            <BadmintonReflexCourt />

            <div className="hfc-traits">
              {['Agility', 'Split-Second Focus', 'Endurance', 'Mental Grit', 'Team Spirit'].map(
                (t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hobby-quote nexus-glass"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="mono quote-mark">&ldquo;</span>
          <p>The same mindset that wins on the 64 squares and the court — wins in the codebase.</p>
          <span className="mono quote-mark">&rdquo;</span>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
