import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Terminal from './components/Terminal';
import Sidebar from './components/Sidebar';
import Particles from './components/Particles';
import { useTheme } from './hooks/useTheme';
import { LangProvider } from './hooks/useLang';

// ═══════════════════════════════════════════════════
//  App — Entry Point
// ═══════════════════════════════════════════════════

export default function App() {
  const [booted, setBooted] = useState(false);
  const { theme, cycleTheme } = useTheme();

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <LangProvider>
      <Particles color={theme.particleColor} />
      <div className="app-container">
        <AnimatePresence mode="wait">
          {!booted ? (
            <BootScreen key="boot" onComplete={handleBootComplete} />
          ) : (
            <motion.div
              key="main-layout"
              className="main-layout"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <Sidebar />
              <div className="terminal-panel">
                <Terminal cycleTheme={cycleTheme} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LangProvider>
  );
}
