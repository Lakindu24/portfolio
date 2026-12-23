import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import {
  CloseRounded,
  DarkModeRounded,
  LightModeRounded,
  SearchRounded,
} from "@mui/icons-material";
import { Bio, projects, skills } from "../data/constants";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 12vh 16px 24px;
  background: rgba(5, 5, 15, 0.65);
  backdrop-filter: blur(8px);

  @media (max-width: 600px) {
    padding: 64px 12px 16px;
  }
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 580px;
  max-height: 75vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  background: ${({ theme }) => theme.card_light};
  color: ${({ theme }) => theme.text_primary};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  font-size: 15px;

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const CloseBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: transparent;
  color: ${({ theme }) => theme.text_secondary};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Results = styled.ul`
  list-style: none;
  overflow-y: auto;
  padding: 8px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ItemButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.primary : "transparent")};
  border-radius: 10px;
  background: ${({ $active, theme }) =>
    $active ? theme.primary + "22" : "transparent"};
  color: ${({ theme }) => theme.text_primary};
  text-align: left;
  font: inherit;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.primary + "1a"};
  }
`;

const ItemTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
`;

const ItemMeta = styled.span`
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.primary};
`;

const Empty = styled.li`
  padding: 28px 16px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
`;

const FooterHint = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text_secondary};
  font-size: 12px;

  @media (max-width: 500px) {
    display: none;
  }
`;

const CommandPalette = ({
  isOpen,
  onClose,
  themeMode,
  onToggleTheme,
  onSelectProject,
  onSelectSkill,
}) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const sectionItems = [
      { id: "sec-about", title: "Go to About", meta: "Section", href: "#About" },
      { id: "sec-skills", title: "Go to Skills", meta: "Section", href: "#Skills" },
      { id: "sec-projects", title: "Go to Projects", meta: "Section", href: "#Projects" },
      { id: "sec-education", title: "Go to Education", meta: "Section", href: "#Education" },
      { id: "sec-contact", title: "Go to Contact", meta: "Section", href: "#Contact" },
      {
        id: "act-theme",
        title:
          themeMode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        meta: "Theme",
        action: onToggleTheme,
      },
      {
        id: "act-github",
        title: "Open GitHub Profile",
        meta: "External",
        external: Bio.github,
      },
      {
        id: "act-linkedin",
        title: "Open LinkedIn Profile",
        meta: "External",
        external: Bio.linkedin,
      },
      ...(Bio.resume
        ? [
            {
              id: "act-resume",
              title: "Open Résumé / CV",
              meta: "External",
              keywords: "cv resume pdf download",
              external: Bio.resume,
            },
          ]
        : []),
    ];

    const projectItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      title: p.title,
      meta: "Project",
      keywords: (p.tags || []).join(" "),
      action: () => {
        onSelectProject?.(p.id);
        document.getElementById("Projects")?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const skillItems = skills.flatMap((group) =>
      group.skills.map((s) => ({
        id: `skill-${group.title}-${s.name}`,
        title: s.name,
        meta: group.title,
        action: () => {
          onSelectSkill?.(s.name, group.title);
          document.getElementById("Skills")?.scrollIntoView({ behavior: "smooth" });
        },
      }))
    );

    const all = [...sectionItems, ...projectItems, ...skillItems];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 14);
    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q) ||
          (item.keywords && item.keywords.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [query, themeMode, onToggleTheme, onSelectProject, onSelectSkill]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const runItem = (item) => {
    if (!item) return;
    onClose();
    if (item.href) {
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.external) {
      window.open(item.external, "_blank", "noopener,noreferrer");
    } else if (item.action) {
      item.action();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        items.length ? (i - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(items[activeIndex]);
    }
  };

  return (
    <Overlay
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <Dialog onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <SearchRow>
          <SearchRounded fontSize="small" aria-hidden="true" />
          <Input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, skills, or actions..."
            aria-label="Search portfolio"
          />
          <CloseBtn type="button" onClick={onClose} aria-label="Close search">
            <CloseRounded fontSize="small" />
          </CloseBtn>
        </SearchRow>

        <Results>
          {items.length ? (
            items.map((item, index) => (
              <li key={item.id}>
                <ItemButton
                  type="button"
                  $active={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => runItem(item)}
                >
                  <ItemTitle style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    {item.id === "act-theme" &&
                      (themeMode === "dark" ? (
                        <LightModeRounded fontSize="small" />
                      ) : (
                        <DarkModeRounded fontSize="small" />
                      ))}
                    {item.title}
                  </ItemTitle>
                  <ItemMeta>{item.meta}</ItemMeta>
                </ItemButton>
              </li>
            ))
          ) : (
            <Empty>No matching sections, projects, or skills found.</Empty>
          )}
        </Results>

        <FooterHint>
          <span>↑↓ to navigate · Enter to select</span>
          <span>Esc to close</span>
        </FooterHint>
      </Dialog>
    </Overlay>
  );
};

export default CommandPalette;
