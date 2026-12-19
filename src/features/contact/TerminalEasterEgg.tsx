'use client';

import { useState, type FormEvent } from 'react';
import { Terminal } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolio';
import { SharpModal } from '@/shared/components/ui';

export interface TerminalEasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
}

const QUICK_COMMANDS = ['whoami', 'stack', 'projects', 'contact', 'clear'] as const;

function resolveCommandOutput(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case 'whoami':
      return [
        `${portfolioData.identity.fullName} (@${portfolioData.identity.handle})`,
        'Role: Backend, Mobile & Applied ML Developer',
        'Location: Pasuruan, East Java, Indonesia (WIB / GMT+7)',
        'Status: Open for freelance & backend engineering roles',
      ];
    case 'stack':
      return [
        'Backend  : Laravel 13, PHP 8.3, Sanctum, Spatie RBAC, REST API',
        'Mobile   : Flutter, Dart, Supabase RPC',
        'Database : MySQL, PostgreSQL (RLS), SQLite',
        'ML/Tools : Python 3, Scikit-learn, Netmiko SSH, React, TypeScript',
      ];
    case 'projects':
      return portfolioData.projects.map(
        (p) => `[${p.statusCode}] ${p.title} (${p.year}) — ${p.tech.slice(0, 3).join(', ')}`
      );
    case 'contact':
      return [
        'Email    : miftakhulhafi1249@gmail.com',
        'GitHub   : https://github.com/HapieeOur/',
        'WhatsApp : +62 822-3258-3770',
        'Instagram: @haa.piie',
      ];
    case 'help':
      return [
        'Available commands: whoami, stack, projects, contact, clear',
      ];
    default:
      return [
        `command not found: ${cmd}. Try: whoami, stack, projects, contact, clear`,
      ];
  }
}

export function TerminalEasterEgg({ isOpen, onClose }: TerminalEasterEggProps) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: 'whoami',
      output: resolveCommandOutput('whoami'),
    },
  ]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + prev.length,
        command: trimmed,
        output: resolveCommandOutput(trimmed),
      },
    ]);
    setInput('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  return (
    <SharpModal
      isOpen={isOpen}
      onClose={onClose}
      title={t(portfolioData.uiCopy.footer.terminalTitle)}
      className="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-3 font-mono text-[11px] text-[var(--ink-body)] transition-colors duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="kursor-teks min-h-[220px] max-h-[340px] overflow-y-auto rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed">
          {history.length === 0 ? (
            <p className="text-[var(--ink-subtle)]">
              Terminal cleared. Type a command or select one above.
            </p>
          ) : (
            <div className="space-y-3">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <span>$</span>
                    <span>{entry.command}</span>
                  </div>
                  {entry.output.map((line, lineIdx) => (
                    <div key={lineIdx} className="pl-4 text-[var(--ink-body)]">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <label htmlFor="vyee-terminal-input" className="sr-only">
            Terminal command
          </label>
          <div className="kursor-teks flex flex-1 items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-inset)] px-3">
            <Terminal
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="vyee-terminal-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="whoami | stack | projects | contact | clear"
              autoComplete="off"
              className="kursor-teks min-h-[44px] w-full bg-transparent font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[3px] border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 font-mono text-xs uppercase tracking-wider text-[var(--bg-canvas)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#121110]"
          >
            Run
          </button>
        </form>
      </div>
    </SharpModal>
  );
}