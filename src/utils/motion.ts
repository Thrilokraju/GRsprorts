import type { Variants, BezierDefinition, TargetAndTransition } from 'framer-motion';

/**
 * GRSports Premium Motion System
 * Principles: Refined, confident, controlled.
 * Timing: 180-400ms | Easing: [0.33, 1, 0.68, 1] (Custom ease-out)
 */

const premiumEasing: BezierDefinition = [0.33, 1, 0.68, 1];

const transition = {
    duration: 0.3,
    ease: premiumEasing, // Neutral, premium ease-out
};

export const revealUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition
    },
};

export const revealRight: Variants = {
    hidden: { opacity: 0, x: -16 },
    visible: {
        opacity: 1,
        x: 0,
        transition
    },
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

interface InteractionVariants {
    hover: TargetAndTransition;
    tap: TargetAndTransition;
}

export const cardInteraction: InteractionVariants = {
    hover: {
        scale: 1.02,
        y: -4,
        transition: { duration: 0.2, ease: "easeOut" }
    },
    tap: {
        scale: 0.98,
        transition: { duration: 0.1 }
    },
};

export const buttonInteraction: InteractionVariants = {
    hover: {
        scale: 1.03,
        transition: { duration: 0.2, ease: "easeOut" }
    },
    tap: {
        scale: 0.96,
        transition: { duration: 0.1 }
    },
};
