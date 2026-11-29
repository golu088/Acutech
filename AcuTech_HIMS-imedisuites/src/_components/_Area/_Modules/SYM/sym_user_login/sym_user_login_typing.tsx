"use client";

import { motion, AnimatePresence } from "framer-motion";
import Typography from "@mui/joy/Typography";
import { useEffect, useState } from "react";

const messages = [
    "Welcome To i-medisuites",
    "End To End Healthcare Solutions",
];

export default function Sym_user_login_typing() {
    const [displayText, setDisplayText] = useState("");
    const [messageIndex, setMessageIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const currentMessage = messages[messageIndex];

        // Typing Effect
        if (charIndex < currentMessage.length) {
            const timeout = setTimeout(() => {
                setDisplayText((prev) => prev + currentMessage[charIndex]);
                setCharIndex((prev) => prev + 1);
            }, 70);

            return () => clearTimeout(timeout);
        }

        // Wait then switch message
        const switchTimeout = setTimeout(() => {
            setDisplayText("");
            setCharIndex(0);
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 2500);

        return () => clearTimeout(switchTimeout);
    }, [charIndex, messageIndex]);

    return (
        <div className="flex items-center justify-center min-h-[120px]" >
            <AnimatePresence mode="wait" >
                <motion.div
                    key={messageIndex}
                    initial={{ opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                >
                    <Typography
                        level="title-md"
                        sx={{
                            color: "var(--Main-Header-Background)",
                            fontWeight: "xl",
                            textAlign: "center",
                            letterSpacing: "-0.03em",

                            minHeight: "40px",
                            background:
                                "linear-gradient(90deg, #15b8ce 0%, var(--Main-Header-Background) 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        {displayText}

                        {/* Blinking Cursor */}
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                            }}
                            style={{
                                marginLeft: "4px",
                            }}
                        >
                            |
                        </motion.span>
                    </Typography>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}