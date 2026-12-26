import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  CornerDownLeft,
  Search,
  X,
} from "lucide-react";

const commands = [
  {
    title: "Go to Home",
    description: "Return to the introduction section",
    category: "Navigation",
    action: "scroll",
    target: "home",
  },
  {
    title: "About Me",
    description: "Learn more about my background",
    category: "Navigation",
    action: "scroll",
    target: "about",
  },
  {
    title: "Explore Skills",
    description: "View my technical skills",
    category: "Navigation",
    action: "scroll",
    target: "skills",
  },
  {
    title: "View Projects",
    description: "Explore my development projects",
    category: "Navigation",
    action: "scroll",
    target: "projects",
  },
  {
    title: "Experience",
    description: "Explore my education and experience",
    category: "Navigation",
    action: "scroll",
    target: "experience",
  },
  {
    title: "Resume",
    description: "View my professional CV",
    category: "Navigation",
    action: "route",
    target: "#/resume",
  },
  {
    title: "Contact",
    description: "Get in touch with me",
    category: "Navigation",
    action: "scroll",
    target: "contact",
  },
  {
    title: "GitHub",
    description: "Explore my repositories",
    category: "Social",
    action: "external",
    target: "https://github.com/DulanDhanush",
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally",
    category: "Social",
    action: "external",
    target: "https://linkedin.com/in/dulan-dhanush-b76a44300",
  },
];

function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const wasOpenRef = useRef(false);

  const filteredCommands = useMemo(() => {
    const search = query.toLowerCase().trim();

    if (!search) return commands;

    return commands.filter((command) =>
      `${command.title} ${command.description} ${command.category}`
        .toLowerCase()
        .includes(search),
    );
  }, [query]);

  // Open the palette with Ctrl + K or Cmd + K
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((previous) => !previous);
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  // Reset the search when the palette opens and focus the input
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setQuery("");
      setActiveIndex(0);

      const timeout = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 50);

      wasOpenRef.current = true;

      return () => window.clearTimeout(timeout);
    }

    wasOpenRef.current = isOpen;
  }, [isOpen]);

  // Keep the active selection within the filtered results
  const safeActiveIndex =
    filteredCommands.length === 0
      ? 0
      : Math.min(activeIndex, filteredCommands.length - 1);

  const executeCommand = (command: (typeof commands)[number]) => {
    if (command.action === "scroll") {
      document.getElementById(command.target)?.scrollIntoView({
        behavior: "smooth",
      });
    }

    if (command.action === "external") {
      window.open(command.target, "_blank", "noopener,noreferrer");
    }

    if (command.action === "route") {
      window.location.hash = command.target;
    }

    setIsOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((previous) =>
        previous < filteredCommands.length - 1 ? previous + 1 : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((previous) =>
        previous > 0 ? previous - 1 : filteredCommands.length - 1,
      );
    }

    if (event.key === "Enter" && filteredCommands.length > 0) {
      event.preventDefault();
      executeCommand(filteredCommands[safeActiveIndex]);
    }
  };

  return (
    <>
      {/* Floating search button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open command palette"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-3 text-sm text-text-muted shadow-xl backdrop-blur-lg transition hover:border-primary hover:text-white"
      >
        <Search size={17} />

        <span className="hidden sm:inline">Quick Search</span>

        <span className="hidden rounded border border-border px-1.5 py-0.5 text-xs sm:inline">
          Ctrl K
        </span>
      </button>

      {/* Command palette */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search size={20} className="shrink-0 text-primary" />

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search sections or actions..."
                aria-label="Search commands"
                className="h-16 w-full bg-transparent text-sm text-white outline-none placeholder:text-text-muted"
              />

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close command palette"
                className="rounded-lg p-2 text-text-muted transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto p-3">
              {filteredCommands.length > 0 ? (
                <div className="space-y-1">
                  {filteredCommands.map((command, index) => (
                    <button
                      key={command.title}
                      onClick={() => executeCommand(command)}
                      onMouseEnter={() => setActiveIndex(index)}
                      aria-selected={safeActiveIndex === index}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition ${
                        safeActiveIndex === index
                          ? "bg-primary/15 text-white"
                          : "text-text-muted hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium">
                          {command.title}
                        </div>

                        <div className="mt-1 truncate text-xs text-text-muted">
                          {command.description}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden text-xs text-text-muted sm:inline">
                          {command.category}
                        </span>

                        {command.action === "external" ? (
                          <ArrowUpRight size={16} />
                        ) : (
                          <ArrowRight size={16} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center">
                  <Command size={28} className="mx-auto mb-3 text-text-muted" />

                  <p className="text-sm text-white">No results found</p>

                  <p className="mt-1 text-xs text-text-muted">
                    Try searching for another section or action.
                  </p>
                </div>
              )}
            </div>

            {/* Keyboard shortcuts */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-xs text-text-muted">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <kbd className="rounded border border-border px-1.5 py-1">
                    ↑
                  </kbd>
                  <kbd className="rounded border border-border px-1.5 py-1">
                    ↓
                  </kbd>
                  Navigate
                </span>

                <span className="flex items-center gap-1.5">
                  <CornerDownLeft size={13} />
                  Select
                </span>
              </div>

              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CommandPalette;
