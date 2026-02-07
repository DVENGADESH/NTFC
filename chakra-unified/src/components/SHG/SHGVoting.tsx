import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Users, Phone, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useHaptics } from '../../hooks/useHaptics';

export const SHGVoting = ({ onConsensus }: { onConsensus: (approved: boolean) => void }) => {
    const { theme } = useTheme();
    const { triggerImpact } = useHaptics();
    const [votes, setVotes] = useState<boolean[]>([]);
    const [currentVoter, setCurrentVoter] = useState(1);

    const TOTAL_MEMBERS = 4; // Simulating a small circle
    const REQUIRED_YES = 3;  // 75% Consensus

    const castVote = (vote: boolean) => {
        triggerImpact('light');
        const newVotes = [...votes, vote];
        setVotes(newVotes);

        if (newVotes.length === TOTAL_MEMBERS) {
            const yesCount = newVotes.filter(v => v).length;
            const isApproved = yesCount >= REQUIRED_YES;

            setTimeout(() => {
                triggerImpact(isApproved ? 'medium' : 'heavy');
                onConsensus(isApproved);
            }, 1000);
        } else {
            setCurrentVoter(prev => prev + 1);
        }
    };

    if (votes.length === TOTAL_MEMBERS) {
        const yesCount = votes.filter(v => v).length;
        const approved = yesCount >= REQUIRED_YES;
        return (
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`p-6 rounded-xl text-center border-2 ${approved ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}
            >
                <h3 className="text-xl font-bold mb-2">
                    {approved ? "Consensus Reached! ✅" : "Proposal Rejected ❌"}
                </h3>
                <p>
                    {yesCount}/{TOTAL_MEMBERS} members voted YES.
                    <br />
                    {approved ? "Funds Released." : "Discussion Required."}
                </p>
            </motion.div>
        );
    }

    return (
        <div className="bg-gray-100 p-4 rounded-xl shadow-inner border border-gray-300 max-w-sm mx-auto">
            <div className="bg-green-700 text-white p-2 rounded-t-lg flex items-center justify-between mb-4">
                <span className="font-mono text-sm">USSD: *99*SHG#</span>
                <Phone size={16} />
            </div>

            <div className="text-center mb-6">
                <div className="flex justify-center gap-2 mb-2">
                    <Users size={32} className="text-gray-600" />
                    <span className="text-2xl font-bold text-gray-700">Sakhi Circle</span>
                </div>
                <p className="text-sm text-gray-600">
                    Voter {currentVoter} of {TOTAL_MEMBERS}: Please cast vote.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button
                    onClick={() => castVote(true)}
                    className="h-16 rounded-lg bg-green-600 text-white font-bold flex flex-col items-center justify-center active:bg-green-700 shadow-md"
                >
                    <Check size={24} />
                    YES (1)
                </button>
                <button
                    onClick={() => castVote(false)}
                    className="h-16 rounded-lg bg-red-600 text-white font-bold flex flex-col items-center justify-center active:bg-red-700 shadow-md"
                >
                    <X size={24} />
                    NO (2)
                </button>
            </div>

            <div className="mt-4 flex justify-center gap-2">
                {[...Array(TOTAL_MEMBERS)].map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full ${i < votes.length ? 'bg-gray-800' : 'bg-gray-300'}`} />
                ))}
            </div>
        </div>
    );
};
