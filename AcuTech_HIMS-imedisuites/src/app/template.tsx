'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            style={{ display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: 'easeIn', duration: .5 }}
        >
            {children}
        </motion.div>
    )
}