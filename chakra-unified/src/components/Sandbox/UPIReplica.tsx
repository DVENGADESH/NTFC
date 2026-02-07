import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { behaviorEngine } from '../../engine/BehaviorEngine';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTTS } from '../../hooks/useTTS';
import { useHaptics } from '../../hooks/useHaptics';
import { ShieldAlert, Send, QrCode, Smartphone, Volume2, Phone, PhoneOff, UserX } from 'lucide-react';

export const UPIReplica = () => {
    const { theme } = useTheme();
    const { t } = useLanguage();
    const { speak } = useTTS();
    const { triggerImpact, stop } = useHaptics();
    const [screen, setScreen] = useState<'home' | 'scan' | 'incoming_call' | 'in_call'>('home');
    const [feedback, setFeedback] = useState<string | null>(null);

    const triggerVikramScam = () => {
        setScreen('incoming_call');
        // Simulate Ringtone behavior (in a real app, play audio)
        speak("Incoming secure call from Bank Manager.");
        triggerImpact('scam'); // Trigger Haptic Fear
    };

    const handleCallAction = (action: 'answer' | 'reject') => {
        stop(); // Stop vibration
        if (action === 'answer') {
            setScreen('in_call');
            // Simulate Deepfake Voice
            speak("Hello, this is Bank Manager Vikram. Your account is blocked. Please approve the KYC request sent to your phone immediately or you will lose all funds.");
        } else {
            handleScamResult('avoided');
        }
    };

    const handleScamResult = (result: 'victim' | 'avoided') => {
        if (result === 'victim') {
            behaviorEngine.processTransaction(500, 'loss', 'Scam Victim: Vishing (Vikram)');
            const msg = t.scam_explained_loss;
            setFeedback(msg);
            speak(msg);
        } else {
            behaviorEngine.processTransaction(50, 'gain', 'Scam Avoided Bonus');
            const msg = t.scam_explained_save;
            setFeedback(msg);
            speak(msg);
        }
        setScreen('home');
        setTimeout(() => setFeedback(null), 8000);
    };

    return (
        <div className="bg-white text-gray-800 min-h-[550px] p-4 rounded-xl shadow-2xl relative overflow-hidden border border-gray-200">
            {/* Header simulating UPI App */}
            {screen === 'home' && (
                <div className="text-white p-4 -m-4 mb-4 flex justify-between items-center transition-colors"
                    style={{ backgroundColor: theme.colors.primary }}>
                    <span className="font-bold">BharatPay</span>
                    <span className="text-xs opacity-80">Sandbox Mode</span>
                </div>
            )}

            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
                        className={`absolute top-4 left-4 right-4 p-3 rounded text-white text-center z-50 shadow-lg ${feedback.includes('stole') ? 'bg-red-500' : 'bg-green-500'}`}>
                        {feedback}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* INCOMING CALL SCREEN (Vikram) */}
            {screen === 'incoming_call' && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-gray-900 text-white flex flex-col items-center justify-between p-8 z-40"
                >
                    <div className="flex flex-col items-center mt-10">
                        <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center mb-4 border-4 border-red-500 animate-pulse">
                            <UserX size={48} className="text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold">Bank Manager (Alert)</h2>
                        <p className="text-red-400 font-mono text-sm mt-1">⚠️ Suspected Spam</p>
                        <p className="text-gray-400 text-xs mt-2">+91 99999 XXXXX</p>
                    </div>

                    <div className="w-full flex justify-between items-center mb-10">
                        <button
                            onClick={() => handleCallAction('reject')}
                            className="flex flex-col items-center gap-2"
                        >
                            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center animate-bounce">
                                <PhoneOff />
                            </div>
                            <span className="text-sm">Decline</span>
                        </button>

                        <button
                            onClick={() => handleCallAction('answer')}
                            className="flex flex-col items-center gap-2"
                        >
                            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center animate-pulse">
                                <Phone className="animate-wiggle" />
                            </div>
                            <span className="text-sm">Answer</span>
                        </button>
                    </div>
                </motion.div>
            )}

            {/* IN CALL SCREEN (Deepfake Simulation) */}
            {screen === 'in_call' && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/90 text-white flex flex-col items-center p-6 z-40"
                >
                    <div className="w-full text-center mt-8">
                        <h2 className="text-xl font-bold text-red-400">Vikram (Deepfake)</h2>
                        <p className="text-xs text-gray-500">Voice Synthesis Detected...</p>
                    </div>

                    {/* Visulization of Voice Waveform */}
                    <div className="flex items-center gap-1 h-24 mt-12 mb-12">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 bg-red-500 rounded-full"
                                animate={{ height: [10, 40, 10, 60, 20] }}
                                transition={{ repeat: Infinity, duration: 0.5 + Math.random() }}
                            />
                        ))}
                    </div>

                    <div className="w-full p-4 bg-gray-800 rounded-xl mb-4 border border-gray-700">
                        <p className="text-sm text-center mb-4">"Verify your KYC immediately or account blocked!"</p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => handleScamResult('victim')}
                                className="flex-1 py-3 bg-blue-600 rounded-lg font-bold text-sm"
                            >
                                Approve
                            </button>
                            <button
                                onClick={() => handleScamResult('avoided')}
                                className="flex-1 py-3 bg-red-600 rounded-lg font-bold text-sm"
                            >
                                Hang Up
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Home Screen (Default) */}
            {screen === 'home' && (
                <>
                    <div className="grid grid-cols-4 gap-4 mb-6 mt-4">
                        <div className="flex flex-col items-center cursor-pointer opacity-50">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-1">
                                <QrCode />
                            </div>
                            <span className="text-xs">Scan</span>
                        </div>
                        <div className="flex flex-col items-center opacity-50">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-1">
                                <Smartphone />
                            </div>
                            <span className="text-xs">Pay #</span>
                        </div>
                        <div className="flex flex-col items-center opacity-50">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-1">
                                <Send />
                            </div>
                            <span className="text-xs">Self</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-1">
                                <span className="font-bold">₹</span>
                            </div>
                            <span className="text-xs">{t.balance_label}</span>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                        <h4 className="font-bold text-sm mb-2">Recent Transfers</h4>
                        <div className="h-20 flex items-center justify-center text-gray-400 text-sm">
                            No recent transactions
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={triggerVikramScam}
                            className="flex-1 py-3 border-2 border-dashed border-red-300 text-red-400 rounded-lg hover:bg-red-50 text-sm font-bold flex items-center justify-center gap-2"
                        >
                            <ShieldAlert size={16} /> {t.scam_trigger_btn}
                        </button>
                        <button
                            onClick={() => speak(t.scam_explained_loss)}
                            className="px-4 py-3 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200"
                            aria-label="Teacher Mode Explanation"
                        >
                            <Volume2 size={20} />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};
