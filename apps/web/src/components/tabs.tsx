"use client";
import { useId, useState, type ReactNode } from "react";
export function Tabs({
  tabs,
  label,
}: {
  tabs: readonly { label: string; content: ReactNode }[];
  label: string;
}) {
  const id = useId();
  const [active, setActive] = useState(0);
  return (
    <>
      <div role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            id={id + index}
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={id + "panel" + index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const positions: Record<string, number> = {
                ArrowLeft: (index - 1 + tabs.length) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              };
              const next = positions[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setActive(next);
              document.getElementById(id + next)?.focus();
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={id + "panel" + index}
          aria-labelledby={id + index}
          hidden={index !== active}
          tabIndex={0}
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
