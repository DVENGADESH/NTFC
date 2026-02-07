import { useState } from 'react'
import './App.css'
import { useTheme } from './context/ThemeContext'
import { ValueDisplay } from './components/PhygitalUI'
import { behaviorEngine, type GameState } from './engine/BehaviorEngine'
import { Mic, Sun, Moon, Home, Smartphone, Languages, Users } from 'lucide-react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { UPIReplica } from './components/Sandbox/UPIReplica'
import { LanguageProvider, useLanguage, type LanguageCode } from './context/LanguageContext'
import { useTTS } from './hooks/useTTS';
import { VoiceBiometrics } from './components/Identity/VoiceBiometrics';
import { SacredTree } from './components/Gamification/SacredTree';
import { SHGVoting } from './components/SHG/SHGVoting';
import { AAService } from './services/AAService';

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
    <div className="min-h-screen transition-colors duration-500 flex flex-col" style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}>
      {/* Header */}
      <header className="p-4 flex justify-between items-center shadow-sm sticky top-0 bg-opacity-90 backdrop-blur-md z-10" style={{ borderBottom: `1px solid ${theme.colors.secondary}20`, backgroundColor: theme.colors.background }}>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <span className="text-2xl">☸️</span> {t.welcome}
        </h1>
        <div className="flex gap-2">
          <button onClick={toggleLanguage} className="p-2 rounded-full hover:bg-black/5 flex items-center gap-1 text-sm font-bold" aria-label="Toggle Language">
            <Languages size={18} />
            <span className="uppercase">{language}</span>
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5" aria-label="Toggle Theme">
            {theme.type === 'mandi' ? <Sun className="text-amber-500" /> : <Moon className="text-indigo-500" />}
          </button>
        </div>
      </header>

      <main className="p-4 flex-grow max-w-md mx-auto w-full space-y-6">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="sticky bottom-0 w-full p-4 border-t flex justify-around bg-opacity-90 backdrop-blur-md"
        style={{ backgroundColor: theme.colors.background, borderColor: theme.colors.secondary + '20' }}>
        <Link to="/" className={`p-2 rounded-xl flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-primary opacity-100' : 'opacity-50'}`}>
          <Home />
          <span className="text-xs font-bold">{t.dashboard}</span>
        </Link>
        <Link to="/sandbox" className={`p-2 rounded-xl flex flex-col items-center gap-1 ${location.pathname === '/sandbox' ? 'text-primary opacity-100' : 'opacity-50'}`}>
          <Smartphone />
          <span className="text-xs font-bold">{t.practice}</span>
        </Link>
      </nav>
    </div>
  );
}

function Dashboard() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { speak } = useTTS();
  const [gameState, setGameState] = useState<GameState>(behaviorEngine.getState());
  const [ashaResponse, setAshaResponse] = useState<string>(t.asha_intro);
  const [isVerified, setIsVerified] = useState(false);
  const [showVoting, setShowVoting] = useState(false);

  // Helpers to get localized strings based on current theme
  const getLossBtn = () => theme.type === 'mandi' ? t.mandi_loss_btn : t.campus_loss_btn;
  const getSaveBtn = () => t.save_btn + " " + (theme.type === 'mandi' ? t.mandi_savings : t.campus_savings);

  const [isLinking, setIsLinking] = useState(false);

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

  const handleTransaction = (amount: number, type: 'gain' | 'loss' | 'transfer', descKey: string) => {
    const newState = behaviorEngine.processTransaction(amount, type, descKey);
    setGameState({ ...newState });
  };

  const simulateFlood = () => {
    const desc = theme.type === 'mandi' ? t.mandi_flood_desc : t.campus_flood_desc;
    const voice = theme.type === 'mandi' ? t.mandi_voice_flood : t.campus_voice_flood;

    handleTransaction(200, 'loss', desc);
    setAshaResponse(voice);
    speak(voice);
  };

  const simulateSave = () => {
    if (gameState.balance >= 100) {
      const desc = theme.type === 'mandi' ? t.mandi_save_desc : t.campus_save_desc;
      const voice = theme.type === 'mandi' ? t.mandi_voice_save : t.campus_voice_save;

      handleTransaction(100, 'transfer', desc);
      setAshaResponse(voice);
      speak(voice);
    } else {
      setAshaResponse(t.err_insufficient_funds);
      speak(t.err_insufficient_funds);
    }
  };

  // Identity Gate
  if (!isVerified) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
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
      <section className="bg-white/50 p-4 rounded-xl border border-dashed border-gray-300 relative mt-6">
        <div className="absolute -top-3 left-4 bg-white px-2 text-sm font-bold text-gray-500">Asha AI</div>
        <p className="italic text-lg text-center mb-4 min-h-[3rem]">"{ashaResponse}"</p>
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
            className="ml-4 p-4 rounded-full bg-indigo-100 text-indigo-600 shadow-sm"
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
      <section className="mt-6">
        <h2 className="text-lg font-bold mb-4 opacity-80">{t.practice}</h2>
        <div className="space-y-3">
          <button
            onClick={simulateFlood}
            className="w-full py-4 rounded-xl bg-red-100 text-red-800 font-bold hover:bg-red-200 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            {getLossBtn()} (-200)
          </button>

          <button
            onClick={simulateSave}
            className="w-full py-4 rounded-xl bg-blue-100 text-blue-800 font-bold hover:bg-blue-200 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            {getSaveBtn()} (100)
          </button>

          <button
            onClick={handleAALink}
            disabled={isLinking}
            className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-gray-600 font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-sm text-sm"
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
            <li key={tx.id} className="flex justify-between border-b border-gray-100 pb-1">
              <span>{tx.description}</span>
              <span className={tx.type === 'loss' ? 'text-red-500' : 'text-green-500'}>
                {tx.type === 'loss' ? '-' : '+'}{tx.amount}
              </span>
            </li>
          ))}
        </ul>
      </section>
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
