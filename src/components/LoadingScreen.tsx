import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const words = ["Design", "Create", "Inspire"];

interface LoadingScreenProps {
    onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [wordIndex, setWordIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const onCompleteRef = useRef(onComplete);

    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    // Word rotations
    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((prev) => {
                if (prev < words.length - 1) {
                    return prev + 1;
                }
                clearInterval(interval);
                return prev;
            });
        }, 900);
        return () => clearInterval(interval);
    }, []);

    // Counter & Progress
    useEffect(() => {
        let startTime: number;
        let animationFrameId: number;

        const tick = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;

            let newProgress = (elapsed / 2700) * 100;
            if (newProgress >= 100) {
                newProgress = 100;
                setProgress(newProgress);
                setTimeout(() => {
                    onCompleteRef.current();
                }, 400);
                return;
            }

            setProgress(newProgress);
            animationFrameId = requestAnimationFrame(tick);
        };

        animationFrameId = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-[9999] bg-[var(--bg)] pointer-events-none"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Element 1: "Portfolio" Label */}
            <motion.div
                className="absolute top-8 left-8 md:top-12 md:left-12 text-xs md:text-sm text-[var(--muted)] uppercase tracking-[0.3em]"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                Portfolio
            </motion.div>

            {/* Element 2: Rotating Words */}
            <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.span
                        key={wordIndex}
                        className="text-4xl md:text-6xl lg:text-7xl font-heading italic text-[var(--text)]/80"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    >
                        {words[wordIndex]}
                    </motion.span>
                </AnimatePresence>
            </div>

            {/* Element 3: Counter */}
            <motion.div
                className="absolute bottom-8 right-8 md:bottom-12 md:right-12 text-6xl md:text-8xl lg:text-9xl font-heading text-[var(--text)] tabular-nums"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                {Math.round(progress).toString().padStart(3, '0')}
            </motion.div>

            {/* Element 4: Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--stroke)]/50">
                <motion.div
                    className="h-full origin-left"
                    style={{
                        background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                        boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progress / 100 }}
                    transition={{ duration: 0.1, ease: "linear" }}
                />
            </div>
        </motion.div>
    );
}
