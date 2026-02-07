import { useState } from 'react'
import './App.css'
import { useTheme } from './context/ThemeContext'
import { ValueDisplay } from './components/PhygitalUI'
import { behaviorEngine, type GameState } from './engine/BehaviorEngine'
import { Mic, Sun, Moon, Home, Smartphone, Languages, Users, Hand } from 'lucide-react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { UPIReplica } from './components/Sandbox/UPIReplica'
import { LanguageProvider, useLanguage, type LanguageCode } from './context/LanguageContext'
import { useTTS } from './hooks/useTTS';
import { VoiceBiometrics } from './components/Identity/VoiceBiometrics';
import { SacredTree } from './components/Gamification/SacredTree';
import { SHGVoting } from './components/SHG/SHGVoting';
import { AAService } from './services/AAService';
import { useHaptics } from './hooks/useHaptics';

function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const toggleLanguage = () => {
    const langs: LanguageCode[] = ['en', 'ta', 'hi', 'te', 'kn'];
    const currentIndex = langs.indexOf(language);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLanguage(langs[nextIndex]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 flex flex-col font-sans text-white ${theme.type === 'mandi' ? '' : 'nebula-bg'}`}
      style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}>

      {/* Header */}
      <header className="p-4 flex justify-between items-center sticky top-0 z-20 glass-panel border-b-0 rounded-b-xl mx-2 mt-2">
        <h1 className="text-xl font-bold flex items-center gap-2 tracking-tight">
          <span className="text-2xl filter drop-shadow-md">☸️</span> {t.welcome}
        </h1>
        <div className="flex gap-2">
          <button onClick={toggleLanguage} className="glass-button p-2 rounded-full flex items-center gap-1 text-sm font-bold active:scale-95" aria-label="Toggle Language">
            <Languages size={18} />
            <span className="uppercase text-xs">{language}</span>
          </button>
          <button onClick={toggleTheme} className="glass-button p-2 rounded-full active:scale-95" aria-label="Toggle Theme">
            {theme.type === 'mandi' ? <Sun className="text-amber-500" /> : <Moon className="text-indigo-200" />}
          </button>
        </div>
      </header>

      <main className="p-4 flex-grow max-w-md mx-auto w-full space-y-6 z-10">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="sticky bottom-4 w-[90%] mx-auto p-3 flex justify-around items-center glass-panel rounded-2xl z-20 mb-4 backdrop-blur-xl">
        <Link to="/" className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all duration-300 ${location.pathname === '/' ? 'bg-white/20 scale-110 shadow-lg' : 'opacity-70 hover:opacity-100'}`}>
          <Home size={24} />
          {location.pathname === '/' && <span className="text-[10px] font-bold uppercase tracking-widest">{t.dashboard}</span>}
        </Link>
        <Link to="/sandbox" className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all duration-300 ${location.pathname === '/sandbox' ? 'bg-white/20 scale-110 shadow-lg' : 'opacity-70 hover:opacity-100'}`}>
          <Smartphone size={24} />
          {location.pathname === '/sandbox' && <span className="text-[10px] font-bold uppercase tracking-widest">{t.practice}</span>}
        </Link>
      </nav>
    </div>
  );
}

function Dashboard() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { speak } = useTTS();
  const { triggerImpact } = useHaptics();

  const [gameState, setGameState] = useState<GameState>(behaviorEngine.getState());
  const [ashaResponse, setAshaResponse] = useState<string>(t.asha_intro);
  const [isVerified, setIsVerified] = useState(false);
  const [showVoting, setShowVoting] = useState(false);
  const [isLinking, setIsLinking] = useState(false);

  // Proactive Intelligence State
  const [showPausingHand, setShowPausingHand] = useState(false);
  const [pendingTransaction, setPendingTransaction] = useState<{ amount: number, type: 'gain' | 'loss' | 'transfer', desc: string } | null>(null);

  // Helpers to get localized strings
  const getLossBtn = () => theme.type === 'mandi' ? t.mandi_loss_btn : t.campus_loss_btn;
  const getSaveBtn = () => t.save_btn + " " + (theme.type === 'mandi' ? t.mandi_savings : t.campus_savings);

  // Core Transaction Handler
  const handleTransaction = (amount: number, type: 'gain' | 'loss' | 'transfer', description: string) => {
    const newState = behaviorEngine.processTransaction(amount, type, description);
    setGameState({ ...newState });

    // Update Asha's response based on transaction outcome
    if (type === 'gain') {
      const msg = `${t.asha_gain_response} ${amount} ${theme.type === 'mandi' ? t.mandi_currency : t.campus_currency}.`;
      setAshaResponse(msg);
      speak(msg);
    } else if (type === 'loss') {
      const msg = `${t.asha_loss_response} ${amount} ${theme.type === 'mandi' ? t.mandi_currency : t.campus_currency}.`;
      setAshaResponse(msg);
      speak(msg);
    } else if (type === 'transfer') {
      const msg = `${t.asha_transfer_response} ${amount} ${theme.type === 'mandi' ? t.mandi_savings : t.campus_savings}.`;
      setAshaResponse(msg);
      speak(msg);
    }
  };

  // Proactive Intelligence: The Pausing Hand Logic
  const requestTransaction = (amount: number, type: 'gain' | 'loss' | 'transfer', descKey: string) => {
    if (type === 'loss' && amount >= 500) {
      triggerImpact('medium');
      setPendingTransaction({ amount, type, desc: descKey });
      setShowPausingHand(true);
      speak("Wait. This is a high value transaction. Are you sure?");
    } else {
      handleTransaction(amount, type, descKey);
    }
  };

  const confirmTransaction = () => {
    if (pendingTransaction) {
      setShowPausingHand(false);
      handleTransaction(pendingTransaction.amount, pendingTransaction.type, pendingTransaction.desc);
      setPendingTransaction(null);
      speak("Transaction processed.");
    }
  };

  const simulateFlood = () => {
    const desc = theme.type === 'mandi' ? t.mandi_flood_desc : t.campus_flood_desc;
    requestTransaction(200, 'loss', desc);
  };

  const simulateSave = () => {
    if (gameState.balance >= 100) {
      const desc = theme.type === 'mandi' ? t.mandi_save_desc : t.campus_save_desc;
      handleTransaction(100, 'transfer', desc);
    } else {
      setAshaResponse(t.err_insufficient_funds);
      speak(t.err_insufficient_funds);
    }
  };

  const handleAALink = async () => {
    setIsLinking(true);
    setAshaResponse("Connecting to Account Aggregator...");
    speak("Connecting to Account Aggregator to fetch your financial data.");

    try {
      await AAService.fetchConsent();
      setAshaResponse("Consent Approved. Fetching Data...");
      const accounts = await AAService.fetchAccounts();

      const totalExternal = accounts.reduce((acc, curr) => acc + curr.balance, 0);

      // Update State
      handleTransaction(totalExternal, 'gain', 'Linked Bank Accounts (AA)');
      setAshaResponse(`Found ₹${totalExternal} across ${accounts.length} accounts. Added to profile.`);
      speak(`Found ${totalExternal} rupees across ${accounts.length} accounts. Your prosperity profile is updated.`);

    } catch (e) {
      setAshaResponse("Link Failed.");
    } finally {
      setIsLinking(false);
    }
  };

  // Identity Gate
  if (!isVerified) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-gray-800 dark:text-white">
        <h2 className="text-2xl font-bold text-center">🔐 Secure Entry</h2>
        <VoiceBiometrics onVerified={() => setIsVerified(true)} />
        <p className="text-xs opacity-50 text-center mt-4 max-w-xs">
          "Mera awaaz meri pehchan hai" <br />
          (My voice is my identity)
        </p>
      </div>
    );
  }

  // Resolve localized name for currency/savings
  const currencyName = theme.type === 'mandi' ? t.mandi_currency : t.campus_currency;
  const savingsName = theme.type === 'mandi' ? t.mandi_savings : t.campus_savings;

  return (
    <>
      {/* Gamification Layer: Sacred Tree */}
      <section className="mb-6">
        <SacredTree
          stage={gameState.treeStage}
          health={gameState.treeHealth}
          hasIrrigation={gameState.hasIrrigation}
          hasFertilizer={gameState.hasFertilizer}
        />
      </section>

      {/* Value Displays */}
      <section className="grid grid-cols-2 gap-4">
        <ValueDisplay value={gameState.balance} type="currency" label={t.balance_label} unit={currencyName} />
        <ValueDisplay value={gameState.savings} type="savings" label={t.savings_label} unit={savingsName} />
      </section>

      {/* Asha Voice Interface Stub */}
      <section className="glass-panel p-4 rounded-xl relative mt-6 border-0">
        <div className="absolute -top-3 left-4 bg-white/10 backdrop-blur-md px-2 text-sm font-bold text-white rounded-md">Asha AI</div>
        <p className="italic text-lg text-center mb-4 min-h-[3rem] text-white/90">"{ashaResponse}"</p>
        <div className="flex justify-center">
          <button
            onClick={() => speak(ashaResponse)} // Replay last message
            className="p-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg animate-pulse"
            aria-label="Ask Asha">
            <Mic />
          </button>

          {/* Trigger High Stakes Voting */}
          <button
            onClick={() => setShowVoting(!showVoting)}
            className="ml-4 p-4 rounded-full glass-button text-indigo-200 shadow-sm"
            title="Community Consensus"
          >
            <Users />
          </button>
        </div>
      </section>

      {/* Social Consensus Layer */}
      {showVoting && (
        <section className="mt-6 animate-in slide-in-from-bottom duration-500">
          <h2 className="text-sm font-bold opacity-80 mb-2 uppercase tracking-wide">SHG Consensus Protocol</h2>
          <SHGVoting onConsensus={(approved) => {
            setAshaResponse(approved ? "Community Approved! Funds released." : "Proposal Rejected by Consensus.");
            speak(approved ? "Community Approved!" : "Proposal Rejected.");
            if (approved) setShowVoting(false);
          }} />
        </section>
      )}

      {/* Action Area */}
      <section className="mt-6 glass-panel p-4 rounded-2xl border-0">
        <h2 className="text-lg font-bold mb-4 opacity-80">{t.practice}</h2>
        <div className="space-y-3">
          <button
            onClick={simulateFlood}
            className="w-full py-4 rounded-xl bg-red-500/20 text-red-200 font-bold hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2 shadow-sm border border-red-500/30"
          >
            {getLossBtn()} (-200)
          </button>

          <button
            onClick={simulateSave}
            className="w-full py-4 rounded-xl bg-blue-500/20 text-blue-200 font-bold hover:bg-blue-500/30 transition-colors flex items-center justify-center gap-2 shadow-sm border border-blue-500/30"
          >
            {getSaveBtn()} (100)
          </button>

          <button
            onClick={handleAALink}
            disabled={isLinking}
            className="w-full py-3 rounded-xl border-2 border-dashed border-white/20 text-white/60 font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2 shadow-sm text-sm"
          >
            {isLinking ? "Linking..." : "🔗 Link Bank Accounts (AA)"}
          </button>
        </div>
      </section>

      {/* History */}
      <section className="mt-8">
        <h3 className="text-sm font-bold opacity-60 uppercase mb-2">{t.history_title}</h3>
        <ul className="text-xs opacity-70 space-y-1">
          {gameState.history.slice(0, 3).map(tx => (
            <li key={tx.id} className="flex justify-between border-b border-white/10 pb-1">
              <span>{tx.description}</span>
              <span className={tx.type === 'loss' ? 'text-red-400' : 'text-green-400'}>
                {tx.type === 'loss' ? '-' : '+'}{tx.amount}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* The Pausing Hand Overlay */}
      {showPausingHand && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 text-white p-6 backdrop-blur-md animate-in fade-in zoom-in duration-300">
          <div className="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center mb-6 animate-pulse shadow-[0_0_50px_rgba(220,38,38,0.6)]">
            <Hand size={64} className="text-white" />
          </div>
          <h2 className="text-4xl font-bold mb-2 text-center tracking-tight">STOP</h2>
          <p className="text-center text-lg mb-8 max-w-xs opacity-90">
            Asha Principle #4: <br /> "Pause before big spend."
          </p>

          <div className="flex gap-4 w-full">
            <button
              onClick={() => setShowPausingHand(false)}
              className="flex-1 py-4 bg-gray-800 rounded-xl font-bold active:scale-95 transition-all text-gray-300 border border-white/10"
            >
              Cancel
            </button>
            <button
              onClick={confirmTransaction}
              className="flex-1 py-4 bg-red-600 rounded-xl font-bold active:scale-95 transition-all shadow-lg hover:bg-red-500"
            >
              Confirm (-{pendingTransaction?.amount})
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sandbox" element={<UPIReplica />} />
          </Routes>
        </Layout>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
