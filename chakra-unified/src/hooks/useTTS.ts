import { useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const useTTS = () => {
    const { language } = useLanguage();

    const speak = useCallback((text: string) => {
        if (!('speechSynthesis' in window)) {
            console.warn("TTS not supported");
            return;
        }

        // Cancel currently speaking
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Map internal language code to BCP 47 tags
        let langTag = 'en-IN';
        switch (language) {
            case 'hi': langTag = 'hi-IN'; break;
            case 'ta': langTag = 'ta-IN'; break;
            case 'te': langTag = 'te-IN'; break;
            case 'kn': langTag = 'kn-IN'; break;
            default: langTag = 'en-IN';
        }

        utterance.lang = langTag;

        // Attempt to find a matching voice
        const voices = window.speechSynthesis.getVoices();
        const matchingVoice = voices.find(v => v.lang.startsWith(language) || v.lang.includes(langTag));

        if (matchingVoice) {
            utterance.voice = matchingVoice;
        }

        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1.0;

        window.speechSynthesis.speak(utterance);
    }, [language]);

    return { speak };
};
