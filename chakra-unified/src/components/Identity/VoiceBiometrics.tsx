import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { Mic, ShieldCheck, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export const VoiceBiometrics = ({ onVerified }: { onVerified: () => void }) => {
    const { theme } = useTheme();
    const { t } = useLanguage();
    const [isListening, setIsListening] = useState(false);
    const [enrollmentStep, setEnrollmentStep] = useState<number>(0); // 0: Idle, 1: Listening, 2: Analyzing, 3: Verified, 4: Failed
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const animationFrameRef = useRef<number>(0);

    const ENROLLMENT_PHRASE = "Mera awaaz meri pehchan hai";

    const startListening = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            analyserRef.current = audioContextRef.current.createAnalyser();
            sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);

            sourceRef.current.connect(analyserRef.current);
            analyserRef.current.fftSize = 256;

            setIsListening(true);
            setEnrollmentStep(1);
            visualize();

            // Simulate "Analysis" after 3 seconds
            setTimeout(() => {
                stopListening();
                setEnrollmentStep(2);
                setTimeout(() => {
                    // Mock success/failure
                    // For demo, we assume success if they spoke (simulated by time)
                    setEnrollmentStep(3);
                    setTimeout(onVerified, 1500);
                }, 2000);
            }, 3000);

        } catch (err) {
            console.error("Microphone access denied", err);
            setEnrollmentStep(4);
        }
    };

    const stopListening = () => {
        setIsListening(false);
        if (sourceRef.current) {
            sourceRef.current.mediaStream.getTracks().forEach(track => track.stop());
            sourceRef.current.disconnect();
        }
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
        }
    };

    const visualize = () => {
        if (!canvasRef.current || !analyserRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animationFrameRef.current = requestAnimationFrame(draw);
            analyserRef.current!.getByteFrequencyData(dataArray);

            ctx.fillStyle = theme.colors.background || '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i] / 2;
                ctx.fillStyle = theme.colors.primary; // Dynamic theme color
                ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
                x += barWidth + 1;
            }
        };

        draw();
    };

    useEffect(() => {
        return () => stopListening();
    }, []);

    return (
        <div className="p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 border border-dashed text-center relative overflow-hidden"
            style={{ backgroundColor: theme.colors.background, borderColor: theme.colors.secondary + '40' }}>

            <div className="absolute top-2 right-2 text-xs font-mono opacity-50">
                VOICE-BIO-AUTH v1.0
            </div>

            <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${isListening ? 'animate-pulse scale-110' : ''}`}
                style={{ backgroundColor: enrollmentStep === 3 ? '#4CAF50' : theme.colors.secondary + '20' }}>
                {enrollmentStep === 3 ? <ShieldCheck size={40} className="text-white" /> : <Mic size={40} style={{ color: theme.colors.primary }} />}
            </div>

            <div className="space-y-1">
                <h3 className="text-lg font-bold">
                    {enrollmentStep === 3 ? "Identity Verified" : "Voice Enrollment"}
                </h3>
                <p className="text-sm opacity-70 max-w-[200px]">
                    {enrollmentStep === 0 && `Say: "${ENROLLMENT_PHRASE}"`}
                    {enrollmentStep === 1 && "Listening... Keep steady pitch."}
                    {enrollmentStep === 2 && "Analyzing Pitch Stability..."}
                    {enrollmentStep === 3 && "Access Granted."}
                    {enrollmentStep === 4 && "Microphone Access Needed."}
                </p>
            </div>

            <canvas ref={canvasRef} width="200" height="50" className="rounded-lg opacity-50" />

            {enrollmentStep === 0 && (
                <button onClick={startListening}
                    className="px-6 py-2 rounded-full font-bold text-white shadow-lg active:scale-95 transition-all"
                    style={{ backgroundColor: theme.colors.primary }}>
                    Start Verification
                </button>
            )}
        </div>
    );
};
