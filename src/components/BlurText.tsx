import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface BlurTextProps {
    text: string;
    delay?: number;
    className?: string;
    animateBy?: 'words' | 'letters';
    direction?: 'top' | 'bottom';
}

export function BlurText({
    text,
    delay = 100,
    className,
    animateBy = 'words',
    direction = 'bottom'
}: BlurTextProps) {
    const [inView, setInView] = useState(false);
    const ref = useRef<HTMLParagraphElement>(null);

    const yOffset = direction === 'top' ? -50 : 50;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => observer.disconnect();
    }, []);

    const elements = animateBy === 'words' ? text.split(' ') : text.split('');

    return (
        <p ref={ref} className={cn("inline-flex flex-wrap", className)}>
            {elements.map((el, i) => (
                <motion.span
                    key={i}
                    initial={{ filter: 'blur(10px)', opacity: 0, y: yOffset }}
                    animate={inView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
                    transition={{
                        filter: { duration: 0.35, delay: (delay * i) / 1000 },
                        opacity: { duration: 0.35, delay: (delay * i) / 1000 },
                        y: { duration: 0.35, delay: (delay * i) / 1000 },
                    }}
                    className={animateBy === 'words' ? 'mr-[0.25em] last:mr-0' : ''}
                >
                    {el === ' ' ? '\u00A0' : el}
                </motion.span>
            ))}
        </p>
    );
}
