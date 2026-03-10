import { useState, useCallback, useEffect } from 'react';
import { buildDeck, dealScenario, getCorrectAction, getAllowedActions } from './strategy';
import Hand from './components/Hand';
import ActionButtons from './components/ActionButtons';
import FeedbackBanner from './components/FeedbackBanner';
import Settings from './components/Settings';
import StatsPanel from './components/StatsPanel';
import StrategyChart from './components/StrategyChart';
import './App.css';

const DEFAULT_SETTINGS = {
  mode: 1,
  focus: 'all',
  decks: 6,
  dealerHitsSoft17: false,
};

const DEFAULT_STATS = {
  total: 0,
  correct: 0,
  streak: 0,
  byType: {
    hard: { total: 0, correct: 0 },
    soft: { total: 0, correct: 0 },
    pair: { total: 0, correct: 0 },
  },
};

function buildNewDeck(decks) {
  return buildDeck(decks);
}

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [deck, setDeck] = useState(() => buildNewDeck(DEFAULT_SETTINGS.decks));
  const [scenario, setScenario] = useState(null);
  const [chosenAction, setChosenAction] = useState(null);
  const [correctAction, setCorrectAction] = useState(null);
  const [tab, setTab] = useState('quiz');

  const deal = useCallback((currentDeck, currentSettings) => {
    const focus = currentSettings.focus === 'pair' && currentSettings.mode < 3
      ? 'all'
      : currentSettings.focus;

    let d = currentDeck;
    if (d.length < 20) {
      d = buildNewDeck(currentSettings.decks);
      setDeck(d);
    }

    const s = dealScenario(d, focus);
    setScenario(s);
    setChosenAction(null);
    setCorrectAction(null);
  }, []);

  useEffect(() => {
    deal(deck, settings);
  }, []); // eslint-disable-line

  function handleSettingsChange(newSettings) {
    setSettings(newSettings);
    const newDeck = newSettings.decks !== settings.decks
      ? buildNewDeck(newSettings.decks)
      : deck;
    if (newSettings.decks !== settings.decks) setDeck(newDeck);
    deal(newDeck, newSettings);
  }

  function handleAction(action) {
    if (chosenAction) return;
    const allowedActions = getAllowedActions(settings.mode);
    const correct = getCorrectAction(
      scenario.handType,
      scenario.playerKey,
      scenario.dealerUpcard,
      allowedActions
    );
    const isCorrect = action === correct;

    setChosenAction(action);
    setCorrectAction(correct);

    setStats(prev => {
      const byType = {
        ...prev.byType,
        [scenario.handType]: {
          total: prev.byType[scenario.handType].total + 1,
          correct: prev.byType[scenario.handType].correct + (isCorrect ? 1 : 0),
        },
      };
      return {
        total: prev.total + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        streak: isCorrect ? prev.streak + 1 : 0,
        byType,
      };
    });
  }

  function handleNext() {
    deal(deck, settings);
  }

  function handleResetStats() {
    setStats(DEFAULT_STATS);
  }

  const allowedActions = getAllowedActions(settings.mode);
  const answered = !!correctAction;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">♠ Blackjack Trainer</h1>
        <nav className="app-nav">
          <button className={`nav-btn ${tab === 'quiz' ? 'nav-btn--active' : ''}`} onClick={() => setTab('quiz')}>Practice</button>
          <button className={`nav-btn ${tab === 'chart' ? 'nav-btn--active' : ''}`} onClick={() => setTab('chart')}>Chart</button>
          <button className={`nav-btn ${tab === 'stats' ? 'nav-btn--active' : ''}`} onClick={() => setTab('stats')}>Stats</button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'quiz' && (
          <div className="quiz-view">
            <Settings settings={settings} onChange={handleSettingsChange} />

            {scenario && (
              <div className="quiz-table">
                <Hand
                  cards={[scenario.dealerCard]}
                  label="Dealer Shows"
                />
                <div className="quiz-vs">vs</div>
                <Hand
                  cards={scenario.playerCards}
                  label="Your Hand"
                  total={scenario.total}
                  isSoft={scenario.isSoft}
                />
              </div>
            )}

            <ActionButtons
              allowedActions={allowedActions}
              onAction={handleAction}
              disabled={answered}
              correctAction={correctAction}
              chosenAction={chosenAction}
            />

            {answered && (
              <FeedbackBanner
                correct={chosenAction === correctAction}
                correctAction={correctAction}
                onNext={handleNext}
              />
            )}

            <div className="quiz-score">
              {stats.total > 0 && (
                <span>
                  {stats.correct}/{stats.total} correct
                  {stats.streak > 1 && <span className="quiz-streak"> · {stats.streak} streak</span>}
                </span>
              )}
            </div>
          </div>
        )}

        {tab === 'chart' && (
          <div className="chart-view">
            <StrategyChart />
          </div>
        )}

        {tab === 'stats' && (
          <div className="stats-view">
            <StatsPanel stats={{ ...stats, onReset: handleResetStats }} />
          </div>
        )}
      </main>
    </div>
  );
}
