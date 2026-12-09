"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Search,
} from "lucide-react";
import { useEffect } from "react";
import {
  IDENTITY,
  PROJECT_FILTERS,
  TOC_SECTIONS,
  type ProjectCategory,
  type TocSectionId,
} from "@/data/portfolio";
import { useToast } from "./ToastProvider";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectFilter: (category: ProjectCategory) => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectFilter,
  returnFocusRef,
}: CommandPaletteProps) {
  const { showToast } = useToast();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const jumpToSection = (id: TocSectionId) => {
    onOpenChange(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const applyFilter = (category: ProjectCategory) => {
    onSelectFilter(category);
    onOpenChange(false);
    requestAnimationFrame(() => {
      const target = document.getElementById("work");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      showToast(`Copied ${IDENTITY.email}`);
    } catch {
      showToast(IDENTITY.email);
    }
    onOpenChange(false);
  };

  const openExternal = (url: string) => {
    onOpenChange(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--ink)]/35 backdrop-blur-[1px]" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            if (returnFocusRef.current) {
              event.preventDefault();
              returnFocusRef.current.focus();
            }
          }}
          aria-describedby={undefined}
          className="fixed left-1/2 top-[16vh] z-50 w-[min(92vw,36rem)] -translate-x-1/2 border border-[var(--ink)] bg-[var(--surface)] text-[var(--ink)] focus:outline-none"
        >
          <Dialog.Title className="sr-only">
            Command palette navigation and quick actions
          </Dialog.Title>

          <Command label="Command Menu" className="flex flex-col">
            <div className="flex items-center gap-2.5 border-b border-[var(--rule)] px-3.5 py-3">
              <Search className="h-4 w-4 text-[var(--muted)] shrink-0" aria-hidden="true" />
              <Command.Input
                autoFocus
                placeholder="Jump to section, filter work, copy email..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[22rem] overflow-y-auto p-2 text-sm">
              <Command.Empty className="px-3 py-6 text-center font-mono text-xs text-[var(--muted)]">
                No matching actions.
              </Command.Empty>

              <Command.Group
                heading="Sections"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.1em] [&_[cmdk-group-heading]]:text-[var(--muted)]"
              >
                {TOC_SECTIONS.map((section) => (
                  <Command.Item
                    key={section.id}
                    value={`section ${section.label} ${section.id}`}
                    onSelect={() => jumpToSection(section.id)}
                    className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{section.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {section.index}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-1.5 h-px bg-[var(--rule)]" />

              <Command.Group
                heading="Filter Selected Work"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.1em] [&_[cmdk-group-heading]]:text-[var(--muted)]"
              >
                {PROJECT_FILTERS.map((cat) => (
                  <Command.Item
                    key={cat}
                    value={`filter projects ${cat}`}
                    onSelect={() => applyFilter(cat)}
                    className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Filter
                        className="h-3.5 w-3.5 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>Filter: {cat}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      #work
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-1.5 h-px bg-[var(--rule)]" />

              <Command.Group
                heading="Actions & Links"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.1em] [&_[cmdk-group-heading]]:text-[var(--muted)]"
              >
                <Command.Item
                  value={`copy email ${IDENTITY.email}`}
                  onSelect={copyEmail}
                  className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Copy
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Copy email ({IDENTITY.email})</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    Copy
                  </span>
                </Command.Item>

                <Command.Item
                  value="open resume pdf"
                  onSelect={() => openExternal(IDENTITY.links.resume)}
                  className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Open Resume (/resume.pdf)</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    PDF ↗
                  </span>
                </Command.Item>

                <Command.Item
                  value="open github profile ladsad"
                  onSelect={() => openExternal(IDENTITY.links.github)}
                  className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Open GitHub (github.com/ladsad)</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    ↗
                  </span>
                </Command.Item>

                <Command.Item
                  value="open linkedin profile"
                  onSelect={() => openExternal(IDENTITY.links.linkedin)}
                  className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Open LinkedIn</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    ↗
                  </span>
                </Command.Item>

                <Command.Item
                  value="open leetcode profile"
                  onSelect={() => openExternal(IDENTITY.links.leetcode)}
                  className="flex cursor-pointer items-center justify-between px-2.5 py-2 text-[var(--copy)] aria-selected:bg-[var(--accent-tint)] aria-selected:text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Open LeetCode</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    ↗
                  </span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
