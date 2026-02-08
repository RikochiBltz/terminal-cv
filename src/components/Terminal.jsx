import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTerminal } from '../hooks/useTerminal';
import OutputRenderer from './OutputRenderer';
import { profile, asciiArt } from '../data/profile';
import { useLang } from '../hooks/useLang';

// ═══════════════════════════════════════════════════
//  Terminal Component — The main interactive shell
// ═══════════════════════════════════════════════════

export default function Terminal({ cycleTheme }) {
  const { t } = useLang();
  const {
    history,
    input,
    setInput,
    handleKeyDown,
    isProcessing,
    suggestions,
  } = useTerminal(cycleTheme);

  const terminalRef = useRef(null);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input on click anywhere in terminal
  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  return (
    <div className="terminal-wrapper">
      {/* Terminal Header */}
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="terminal-title">
          {profile.name} — Terminal Portfolio
        </div>
        <div className="terminal-header-right">
          bash
        </div>
      </div>

      {/* Terminal Body */}
      <div
        className="terminal-body"
        ref={terminalRef}
        onClick={focusInput}
      >
        {/* Welcome */}
        <motion.pre
          className="ascii-welcome"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {asciiArt}
        </motion.pre>
        {t.welcomeMessage.map((line, i) => (
          <motion.div
            key={i}
            className="welcome-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            {line}
          </motion.div>
        ))}

        {/* History */}
        {history.map((entry, i) => (
          <div key={i} className="history-entry">
            {entry.type === 'input' ? (
              <div className="input-line">
                <span className="prompt-user">visitor</span>
                <span className="prompt-at">@</span>
                <span className="prompt-host">portfolio</span>
                <span className="prompt-colon">:</span>
                <span className="prompt-path">~</span>
                <span className="prompt-dollar">$</span>
                <span className="prompt-command">{entry.text}</span>
              </div>
            ) : (
              <motion.div
                className="output-wrapper"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <OutputRenderer content={entry.content} />
              </motion.div>
            )}
          </div>
        ))}

        {/* Current Input */}
        <div className="input-area">
          <div className="input-line">
            <span className="prompt-user">visitor</span>
            <span className="prompt-at">@</span>
            <span className="prompt-host">portfolio</span>
            <span className="prompt-colon">:</span>
            <span className="prompt-path">~</span>
            <span className="prompt-dollar">$</span>
            <input
              ref={inputRef}
              className="terminal-input"
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoFocus
              disabled={isProcessing}
            />
          </div>
          {/* Suggestions */}
          {suggestions.length > 0 && (
            <motion.div
              className="suggestions"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
            >
              {suggestions.map((s, i) => (
                <span key={i} className="suggestion-item">{s}</span>
              ))}
              <span className="suggestion-hint">Tab ↹ to complete</span>
            </motion.div>
          )}
        </div>

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
