import { useState, useCallback, useRef } from 'react';
import { processCommand } from '../utils/commandProcessor';
import { useLang } from './useLang';

const COMMAND_NAMES = ['help','about','skills','projects','project','experience','education','clubs','contact','resume','theme','clear'];

export function useTerminal(cycleTheme) {
  const { t } = useLang();
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef(null);

  const executeCommand = useCallback((rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Add to command history
    setCommandHistory(prev => [trimmed, ...prev]);
    setHistoryIndex(-1);

    // Add the input line to display
    setHistory(prev => [...prev, { type: 'input', text: trimmed }]);

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      return;
    }

    setIsProcessing(true);

    const output = processCommand(trimmed, cycleTheme, t);

    // Add output with a tiny delay for visual effect
    setTimeout(() => {
      setHistory(prev => [...prev, { type: 'output', content: output }]);
      setIsProcessing(false);
    }, 50);
  }, [cycleTheme, t]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHistoryIndex(prev => {
        const next = Math.min(prev + 1, commandHistory.length - 1);
        if (commandHistory[next]) setInput(commandHistory[next]);
        return next;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHistoryIndex(prev => {
        const next = Math.max(prev - 1, -1);
        setInput(next === -1 ? '' : commandHistory[next] || '');
        return next;
      });
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (input) {
        const match = COMMAND_NAMES.find(c =>
          c.startsWith(input.toLowerCase())
        );
        if (match) setInput(match);
      }
    }
  }, [input, commandHistory, executeCommand]);

  const getSuggestions = useCallback((value) => {
    if (!value) return [];
    return COMMAND_NAMES.filter(c => c.startsWith(value.toLowerCase()) && c !== value.toLowerCase());
  }, []);

  return {
    history,
    input,
    setInput,
    handleKeyDown,
    isProcessing,
    inputRef,
    suggestions: getSuggestions(input),
  };
}
