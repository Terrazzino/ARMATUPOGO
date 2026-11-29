"use client";

import { useRef, type KeyboardEvent } from "react";

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  countAriaLabel?: string;
  controlsId?: string;
}

export interface TabListProps<T extends string = string> {
  tabs: Array<TabOption<T>>;
  activeTab: T;
  onChange: (tabId: T) => void;
  ariaLabel: string;
  idPrefix: string;
  defaultPanelId?: string;
  className?: string;
}

export function resolveNextTabIndex(
  currentIndex: number,
  key: string,
  total: number
): number | null {
  if (total <= 0) return null;
  if (key === "ArrowRight") return (currentIndex + 1) % total;
  if (key === "ArrowLeft") return (currentIndex - 1 + total) % total;
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  return null;
}

export function TabList<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
  idPrefix,
  defaultPanelId,
  className = "",
}: TabListProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = resolveNextTabIndex(index, event.key, tabs.length);
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    if (!nextTab) return;
    onChange(nextTab.id);
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`mb-5 flex flex-nowrap gap-1 overflow-x-auto border-b border-border-subtle ${className}`.trim()}
    >
      {tabs.map((tab, index) => {
        const isSelected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            id={`${idPrefix}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={tab.controlsId ?? defaultPanelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3.5 text-sm font-semibold transition-colors sm:min-h-10 sm:px-4 ${
              isSelected
                ? "border-signal-red text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                aria-label={tab.countAriaLabel ?? `${tab.count} registros`}
                className={`atp-mono text-xs ${
                  isSelected ? "text-signal-red" : "text-subtle-foreground"
                }`}
              >
                ({tab.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
