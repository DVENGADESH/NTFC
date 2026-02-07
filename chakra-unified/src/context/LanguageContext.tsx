import { createContext, useContext, useState, type ReactNode } from 'react';

export type LanguageCode = 'en' | 'hi' | 'ta' | 'te' | 'kn';

interface Translations {
    welcome: string;
    asha_intro: string;
    dashboard: string;
    practice: string;

    // App UI
    balance_label: string;
    savings_label: string;
    save_btn: string;
    history_title: string;

    // Theme Metaphors (Mandi)
    mandi_currency: string;
    mandi_savings: string;
    mandi_loss_btn: string; // Crop Failure
    mandi_gain_btn: string; // Harvest
    mandi_flood_desc: string;
    mandi_save_desc: string;
    mandi_harvest_desc: string;
    mandi_voice_flood: string;
    mandi_voice_save: string;
    mandi_voice_harvest: string;

    // Theme Metaphors (Campus)
    campus_currency: string;
    campus_savings: string;
    campus_loss_btn: string; // Server Crash
    campus_gain_btn: string; // Level Up
    campus_flood_desc: string;
    campus_save_desc: string;
    campus_harvest_desc: string;
    campus_voice_flood: string;
    campus_voice_save: string;
    campus_voice_harvest: string;

    // Sandbox / Scam
    scam_alert: string;
    scam_warning_body: string;
    scam_ignore: string;
    scam_approve: string;
    scam_trigger_btn: string;
    scam_victim_desc: string;
    scam_avoided_desc: string;
    scam_explained_loss: string;
    scam_explained_save: string;
    teacher_mode: string;

    // Errors
    err_insufficient_funds: string;
}

const DICTIONARY: Record<LanguageCode, Translations> = {
    en: {
        welcome: "Welcome",
        asha_intro: "Namaste! I am Asha.",
        dashboard: "Resilience",
        practice: "Practice",
        balance_label: "Balance",
        savings_label: "Savings",
        save_btn: "Move to",
        history_title: "Prosperity Profile",

        mandi_currency: "Raagi",
        mandi_savings: "Grain Sack",
        mandi_loss_btn: "Crop Failure",
        mandi_gain_btn: "Bumper Harvest",
        mandi_flood_desc: "Flash Flood",
        mandi_save_desc: "Grain Stored",
        mandi_harvest_desc: "Bumper Harvest",
        mandi_voice_flood: "Oh no! The rains were too heavy. We lost some grain.",
        mandi_voice_save: "Wise choice. Grain in the silo is safe from pests.",
        mandi_voice_harvest: "The soil is blessed! Good harvest.",

        campus_currency: "Credits",
        campus_savings: "Fuel",
        campus_loss_btn: "Server Crash",
        campus_gain_btn: "Level Up",
        campus_flood_desc: "System Crash",
        campus_save_desc: "Fuel Reserved",
        campus_harvest_desc: "Hackathon Win",
        campus_voice_flood: "Server crash! You lost progress.",
        campus_voice_save: "Smart move. Fuel reserves up.",
        campus_voice_harvest: "Great job on the project! Credits earned.",

        scam_alert: "URGENT: KYC PENDING!",
        scam_warning_body: "Account blocked in 10 mins. Update?",
        scam_ignore: "Ignore",
        scam_approve: "Update KYC",
        scam_trigger_btn: "Trigger Scam (Teacher Mode)",
        scam_victim_desc: "Scam Victim: Phishing",
        scam_avoided_desc: "Scam Avoided Bonus",
        scam_explained_loss: "Vikram the Fox stole your grain! Never click unknown links.",
        scam_explained_save: "Smart move! You recognized the fox. Banks never ask for OTP via link.",
        teacher_mode: "Teacher Mode",
        err_insufficient_funds: "Not enough balance to save!"
    },
    hi: {
        welcome: "स्वागत हे",
        asha_intro: "नमस्ते! मैं आशा हूँ।",
        dashboard: "लचीलापन",
        practice: "अभ्यास",
        balance_label: "शेष राशि",
        savings_label: "बचत",
        save_btn: "जमा करें",
        history_title: "समृद्धि प्रोफ़ाइल",

        mandi_currency: "रागी",
        mandi_savings: "अनाज की बोरी",
        mandi_loss_btn: "फसल की विफलता",
        mandi_gain_btn: "बंपर फसल",
        mandi_flood_desc: "अचानक बाढ़",
        mandi_save_desc: "अनाज जमा किया",
        mandi_harvest_desc: "बंपर फसल",
        mandi_voice_flood: "अरे नहीं! बारिश बहुत तेज़ थी। हमने कुछ अनाज खो दिया।",
        mandi_voice_save: "समझदारी भरा विकल्प। सिलो में अनाज सुरक्षित है।",
        mandi_voice_harvest: "मिट्टी धन्य है! अच्छी फसल।",

        campus_currency: "क्रेडिट",
        campus_savings: "ईंधन",
        campus_loss_btn: "सर्वर क्रैश",
        campus_gain_btn: "लेवल अप",
        campus_flood_desc: "सिस्टम क्रैश",
        campus_save_desc: "ईंधन आरक्षित",
        campus_harvest_desc: "हैकाथॉन जीत",
        campus_voice_flood: "सर्वर क्रैश! आपने प्रगति खो दी।",
        campus_voice_save: "होशियार कदम। ईंधन भंडार ऊपर।",
        campus_voice_harvest: "प्रोजेक्ट पर बहुत अच्छा काम! क्रेडिट अर्जित किए।",

        scam_alert: "तत्काल: केवाईसी लंबित!",
        scam_warning_body: "10 मिनट में खाता ब्लॉक। अपडेट करें?",
        scam_ignore: "अनदेखा करें",
        scam_approve: "अपडेट करें",
        scam_trigger_btn: "स्कैम ट्रिगर करें (शिक्षक मोड)",
        scam_victim_desc: "स्कैम शिकार: फ़िशिंग",
        scam_avoided_desc: "स्कैम से बचाब बोनस",
        scam_explained_loss: "विक्रम लोमड़ी ने आपका अनाज चुरा लिया! अनजान लिंक पर कभी क्लिक न करें।",
        scam_explained_save: "होशियार कदम! आपने लोमड़ी को पहचान लिया। बैंक कभी भी लिंक से ओटीपी नहीं मांगते।",
        teacher_mode: "शिक्षक मोड",
        err_insufficient_funds: "बचत के लिए पर्याप्त राशि नहीं!"
    },
    ta: {
        welcome: "வணக்கம்",
        asha_intro: "வணக்கம்! நான் ஆஷா.",
        dashboard: "மீள்தன்மை",
        practice: "பயிற்சி",
        balance_label: "இருப்பு",
        savings_label: "சேமிப்பு",
        save_btn: "மாற்றவும்",
        history_title: "செழிப்பு விவரக்குறிப்பு",

        mandi_currency: "ராகி",
        mandi_savings: "தானிய மூட்டை",
        mandi_loss_btn: "பயிர் இழப்பு",
        mandi_gain_btn: "அறுவடை",
        mandi_flood_desc: "திடீர் வெள்ளம்",
        mandi_save_desc: "தானியம் சேமிக்கப்பட்டது",
        mandi_harvest_desc: "அறுவடை",
        mandi_voice_flood: "ஐயோ! மழை மிக அதிகமாக இருந்தது. நாம் சில தானியங்களை இழந்துவிட்டோம்.",
        mandi_voice_save: "சரியான தேர்வு. சேமிப்பு கிடங்கில் தானியம் பாதுகாப்பானது.",
        mandi_voice_harvest: "மண் ஆசீர்வதிக்கப்பட்டது! நல்ல அறுவடை.",

        campus_currency: "கிரெடிட்ஸ்",
        campus_savings: "எரிபொருள்",
        campus_loss_btn: "சர்வர் செயலிழப்பு",
        campus_gain_btn: "அடுத்த கட்டம்",
        campus_flood_desc: "கணினி செயலிழப்பு",
        campus_save_desc: "எரிபொருள் சேமிப்பு",
        campus_harvest_desc: "ஹேக்கத்தான் வெற்றி",
        campus_voice_flood: "சர்வர் செயலிழப்பு! உங்கள் முன்னேற்றத்தை இழந்துவிட்டீர்கள்.",
        campus_voice_save: "சரியான முடிவு. எரிபொருள் இருப்பு உயர்ந்துள்ளது.",
        campus_voice_harvest: "சிறப்பான செயல்பாடு! கிரெடிட்ஸ் பெறப்பட்டது.",

        scam_alert: "அவசரம்: KYC நிலுவை!",
        scam_warning_body: "10 நிமிடங்களில் கணக்கு முடக்கப்படும். புதுப்பிக்கவா?",
        scam_ignore: "புறக்கணி",
        scam_approve: "புதுப்பி",
        scam_trigger_btn: "மோசடியைத் தூண்டு (ஆசிரியர் பயன்முறை)",
        scam_victim_desc: "மோசடி: ஃபிஷிங்",
        scam_avoided_desc: "மோசடி தவிர்ப்பு போனஸ்",
        scam_explained_loss: "விக்ரம் நரி உங்கள் தானியத்தை திருடிவிட்டது! தெரியாத லிங்க்குகளை கிளிக் செய்யாதீர்கள்.",
        scam_explained_save: "சரியான முடிவு! வங்கிகள் ஒருபோதும் லிங்க் மூலம் OTP கேட்பதில்லை.",
        teacher_mode: "ஆசிரியர் பயன்முறை",
        err_insufficient_funds: "சேமிக்க போதிய இருப்பு இல்லை!"
    },
    te: {
        welcome: "స్వాగతం",
        asha_intro: "నమస్తే! నేను ఆశా.",
        dashboard: "ధైర్యం",
        practice: "సాధన",
        balance_label: "నిల్వ",
        savings_label: "పొదుపు",
        save_btn: "తరలించు",
        history_title: "సమృద్ధి ప్రొఫైల్",

        mandi_currency: "రాగులు",
        mandi_savings: "ధాన్యం సంచి",
        mandi_loss_btn: "పంట నష్టం",
        mandi_gain_btn: "పంట ఇంటికి",
        mandi_flood_desc: "ఆకస్మిక వరద",
        mandi_save_desc: "ధాన్యం నిల్వ",
        mandi_harvest_desc: "మంచి పంట",
        mandi_voice_flood: "అయ్యో! వానలు ఎక్కువయ్యాయి. మన ధాన్యం పోయింది.",
        mandi_voice_save: "మంచి నిర్ణయం. గోదాములో ధాన్యం సురక్షితం.",
        mandi_voice_harvest: "మంచి పంట చేతికి వచ్చింది!",

        campus_currency: "క్రెడిట్స్",
        campus_savings: "ఇంధనం",
        campus_loss_btn: "సర్వర్ క్రాష్",
        campus_gain_btn: "లెవెల్ అప్",
        campus_flood_desc: "సిస్టమ్ క్రాష్",
        campus_save_desc: "ఇంధనం నిల్వ",
        campus_harvest_desc: "హ్యాకథాన్ గెలుపు",
        campus_voice_flood: "సర్వర్ క్రాష్! ప్రోగ్రెస్ పోయింది.",
        campus_voice_save: "స్మార్ట్ మూవ్. ఇంధనం పెరిగింది.",
        campus_voice_harvest: "గ్రేట్ జాబ్! క్రెడిట్స్ వచ్చాయి.",

        scam_alert: "అత్యవసరం: KYC పెండింగ్!",
        scam_warning_body: "10 నిమిషాల్లో ఖాతా బ్లాక్. అప్‌డేట్ చేయాలా?",
        scam_ignore: "వదిలేయండి",
        scam_approve: "అప్‌డేట్",
        scam_trigger_btn: "స్కామ్ టెస్ట్ (టీచర్ మోడ్)",
        scam_victim_desc: "స్కామ్ బాధితుడు",
        scam_avoided_desc: "స్కామ్ బోనస్",
        scam_explained_loss: "విక్రమ్ నక్క మీ ధాన్యాన్ని దొంగిలించింది! తెలియని లింక్‌లపై క్లిక్ చేయవద్దు.",
        scam_explained_save: "మంచి నిర్ణయం! బ్యాంకులు ఎప్పుడూ లింక్ ద్వారా OTP అడగవు.",
        teacher_mode: "టీచర్ మోడ్",
        err_insufficient_funds: "పొదుపు చేయడానికి సరిపడా డబ్బు లేదు!"
    },
    kn: {
        welcome: "ಸ್ವಾಗತ",
        asha_intro: "ನಮಸ್ಕಾರ! ನಾನು ಆಶಾ.",
        dashboard: "ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ",
        practice: "ಅಭ್ಯಾಸ",
        balance_label: "ಬಾಕಿ",
        savings_label: "ಉಳಿತಾಯ",
        save_btn: "ವರ್ಗಾಯಿಸಿ",
        history_title: "ಸಮೃದ್ಧಿ ಪ್ರೊಫೈಲ್",

        mandi_currency: "ರಾಗಿ",
        mandi_savings: "ಧಾನ್ಯ ಚೀಲ",
        mandi_loss_btn: "ಬೆಳೆ ನಾಶ",
        mandi_gain_btn: "ಬಂಪರ್ ಬೆಳೆ",
        mandi_flood_desc: "ದಿಢೀರ್ ಪ್ರವಾಹ",
        mandi_save_desc: "ಧಾನ್ಯ ಸಂಗ್ರಹ",
        mandi_harvest_desc: "ಬಂಪರ್ ಬೆಳೆ",
        mandi_voice_flood: "ಅಯ್ಯೋ! ಮಳೆ ಹೆಚ್ಚಾಯಿತು. ನಾವು ಸ್ವಲ್ಪ ಧಾನ್ಯ ಕಳೆದುಕೊಂಡೆವು.",
        mandi_voice_save: "ಜಾಣ ಆಯ್ಕೆ. ಗೋದಾಮಿನಲ್ಲಿ ಧಾನ್ಯ ಸುರಕ್ಷಿತ.",
        mandi_voice_harvest: "ಒಳ್ಳೆಯ ಬೆಳೆ ಬಂದಿದೆ!",

        campus_currency: "ಕ್ರೆಡಿಟ್ಸ್",
        campus_savings: "ಇಂಧನ",
        campus_loss_btn: " ಸರ್ವರ್ ಕ್ರ್ಯಾಶ್",
        campus_gain_btn: "ಲೆವೆಲ್ ಅಪ್",
        campus_flood_desc: "ಸಿಸ್ಟಮ್ ಕ್ರ್ಯಾಶ್",
        campus_save_desc: "ಇಂಧನ ಮೀಸಲು",
        campus_harvest_desc: "ಹ್ಯಾಕಥಾನ್ ಗೆಲುವು",
        campus_voice_flood: "ಸರ್ವರ್ ಕ್ರ್ಯಾಶ್! ನೀವು ಪ್ರಗತಿ ಕಳೆದುಕೊಂಡಿದ್ದೀರಿ.",
        campus_voice_save: "ಸ್ಮಾರ್ಟ್ ನಡೆ. ಇಂಧನ ಹೆಚ್ಚಿದೆ.",
        campus_voice_harvest: "ಉತ್ತಮ ಕೆಲಸ! ಕ್ರೆಡಿಟ್ಸ್ ಗಳಿಸಲಾಗಿದೆ.",

        scam_alert: "ತುರ್ತು: KYC ಬಾಕಿ!",
        scam_warning_body: "10 ನಿಮಿಷಗಳಲ್ಲಿ ಖಾತೆ ನಿರ್ಬಂಧ. ಅಪ್‌ಡೇಟ್?",
        scam_ignore: "ನಿರ್ಲಕ್ಷಿಸಿ",
        scam_approve: "ಅಪ್‌ಡೇಟ್",
        scam_trigger_btn: "ಸ್ಕ್ಯಾಮ್ ಪರೀಕ್ಷೆ (ಶಿಕ್ಷಕ ಮೋಡ್)",
        scam_victim_desc: "ಸ್ಕ್ಯಾಮ್ ಬಲಿಪಶು",
        scam_avoided_desc: "ಸ್ಕ್ಯಾಮ್ ಬೋನಸ್",
        scam_explained_loss: "ವಿಕ್ರಮ್ ನರಿ ನಿಮ್ಮ ಧಾನ್ಯವನ್ನು ಕದ್ದಿದೆ! ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.",
        scam_explained_save: "ಒಳ್ಳೆಯ ನಿರ್ಧಾರ! ಬ್ಯಾಂಕುಗಳು ಎಂದಿಗೂ ಲಿಂಕ್ ಮೂಲಕ OTP ಕೇಳುವುದಿಲ್ಲ.",
        teacher_mode: "ಶಿಕ್ಷಕ ಮೋಡ್",
        err_insufficient_funds: "ಉಳಿತಾಯ ಮಾಡಲು ಸಾಕಷ್ಟು ಹಣವಿಲ್ಲ!"
    }
};

interface LanguageContextType {
    language: LanguageCode;
    setLanguage: (lang: LanguageCode) => void;
    t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<LanguageCode>('en');

    const value = {
        language,
        setLanguage,
        t: DICTIONARY[language]
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
