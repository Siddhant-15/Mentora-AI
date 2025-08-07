import { useState, useEffect } from 'react';

const phrases = [
    'Empower Your Learning with AI',
    'Ace Every Exam with Smart Guidance',
    'Your Personal AI Mentor Awaits',
    'Learn Smarter, Not Harder'
];

export default function TypewriterManual() {
    const [text, setText] = useState('');
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];
        const speed = deleting ? 50 : 100;

        const timeout = setTimeout(() => {
            setText(currentPhrase.substring(0, charIndex));

            if (!deleting && charIndex === currentPhrase.length) {
                setTimeout(() => setDeleting(true), 1500);
            } else if (deleting && charIndex === 0) {
                setDeleting(false);
                setPhraseIndex((prev) => (prev + 1) % phrases.length);
            }

            setCharIndex((prev) => prev + (deleting ? -1 : 1));
        }, speed);

        return () => clearTimeout(timeout);
    }, [charIndex, deleting, phraseIndex]);

    return (
        <h1 className="text-4xl font-bold">
            {text}
            <span className="blinking-cursor">|</span>
        </h1>
    );
}
