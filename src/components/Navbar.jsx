import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Bio } from "../data/constants";
import {
  CloseRounded,
  DarkModeRounded,
  LightModeRounded,
  MenuRounded,
  SearchRounded,
} from "@mui/icons-material";

// Below this width the inline links no longer fit beside the logo and the
// GitHub button, so the hamburger menu takes over (covers phones + tablets).
const MOBILE_BREAKPOINT = 900;
const mobile = `@media screen and (max-width: ${MOBILE_BREAKPOINT}px)`;

const navLinks = [
  ["#About", "About"],
  ["#Skills", "Skills"],
  ["#Projects", "Projects"],
  ["#Education", "Education"],
  ["#Contact", "Contact"],
];

const Nav = styled.nav`
  background-color: ${({ theme }) => theme.bg};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
  color: ${({ theme }) => theme.text_primary};
  transition: background-color 0.25s ease, color 0.25s ease;

  ${mobile} {
    height: 64px;
  }
`;

const NavbarContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 1rem;

  @media screen and (max-width: 480px) {
    padding: 0 16px;
  }
`;

const NavLogo = styled.a`
  flex: 1 1 0;
  min-width: 0;
  padding: 0 6px;
  font-weight: 600;
  font-size: 18px;
  text-decoration: none;
  color: inherit;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media screen and (max-width: 360px) {
    font-size: 16px;
  }
`;

const NavItems = styled.ul`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 6px;
  list-style: none;

  @media screen and (max-width: 1100px) {
    gap: 22px;
  }

  ${mobile} {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  color: ${({ $active, theme }) =>
    $active ? theme.primary : theme.text_primary};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  transition: color 0.2s ease-in-out;
  text-decoration: none;
  white-space: nowrap;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -6px;
    height: 2px;
    border-radius: 2px;
    background: ${({ theme }) => theme.primary};
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transition: transform 0.2s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  &:focus-visible {
    border-radius: 4px;
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 5px;
  }
`;

const MobileNavLink = styled(NavLink)`
  display: block;
  width: 100%;
  padding: 12px 4px;
  font-size: 17px;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &::after {
    display: none;
  }

  &:focus-visible {
    outline-offset: 2px;
  }
`;

const ButtonContainer = styled.div`
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 10px;
  padding: 0 6px;
  ${mobile} {
    display: none;
  }
`;

const CommandButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text_secondary};
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.text_primary};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }

  kbd {
    padding: 2px 6px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.border};
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
  }
`;

const ThemeToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }
`;

const GithubButton = styled.a`
  border: 1px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primary};
  justify-content: center;
  display: flex;
  align-items: center;
  border-radius: 20px;
  cursor: pointer;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  transition: all 0.3s ease-in-out;
  text-decoration: none;
  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #ffffff;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 4px;
  }
`;

const MobileGithubButton = styled(GithubButton)`
  width: 100%;
  margin-top: 12px;
  padding: 12px 20px;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
`;

const MobileControls = styled.div`
  display: none;
  align-items: center;
  gap: 4px;

  ${mobile} {
    display: inline-flex;
  }
`;

const MobileIcon = styled.button`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  padding: 8px;
  color: ${({ theme }) => theme.text_primary};
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    border-radius: 8px;
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }
`;

const MobileBackdrop = styled.div`
  display: none;

  ${mobile} {
    display: block;
    position: fixed;
    inset: 64px 0 0 0;
    background: rgba(5, 5, 15, 0.55);
    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
    pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
    transition: opacity 0.3s ease;
  }
`;

const MobileMenu = styled.ul`
  display: none;

  ${mobile} {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    list-style: none;
    width: 100%;
    max-height: calc(100vh - 64px);
    max-height: calc(100dvh - 64px);
    overflow-y: auto;
    padding: 8px 24px 24px;
    background: ${({ theme }) => theme.card_light};
    border-bottom: 1px solid ${({ theme }) => theme.border};
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    border-radius: 0 0 20px 20px;
    box-shadow: 0 12px 24px 0 rgba(0, 0, 0, 0.25);
    transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s;
    transform: ${({ $isOpen }) =>
      $isOpen ? "translateY(0)" : "translateY(-12px)"};
    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
    visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
  }

  @media screen and (max-width: 480px) {
    padding: 8px 16px 20px;
  }
`;

const Navbar = ({ themeMode = "dark", onToggleTheme, onOpenCommandPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("About");

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    // Close the menu if the device rotates / window grows past the breakpoint.
    const closeOnResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnResize);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sectionIds = navLinks.map(([href]) => href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);
  const isDark = themeMode === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Nav aria-label="Primary navigation">
      <NavbarContainer>
        <NavLogo href="#About" onClick={closeMenu}>
          {Bio.name}
        </NavLogo>

        <MobileControls>
          {onOpenCommandPalette && (
            <ThemeToggleButton
              type="button"
              aria-label="Open quick search"
              title="Quick search (Ctrl+K)"
              onClick={onOpenCommandPalette}
            >
              <SearchRounded fontSize="small" />
            </ThemeToggleButton>
          )}
          {onToggleTheme && (
            <ThemeToggleButton
              type="button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={onToggleTheme}
            >
              {isDark ? (
                <LightModeRounded fontSize="small" />
              ) : (
                <DarkModeRounded fontSize="small" />
              )}
            </ThemeToggleButton>
          )}
          <MobileIcon
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? (
              <CloseRounded style={{ color: "inherit" }} />
            ) : (
              <MenuRounded style={{ color: "inherit" }} />
            )}
          </MobileIcon>
        </MobileControls>

        <NavItems>
          {navLinks.map(([href, label]) => {
            const id = href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={href}>
                <NavLink
                  href={href}
                  $active={isActive}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </NavLink>
              </li>
            );
          })}
        </NavItems>

        <MobileBackdrop
          $isOpen={isOpen}
          onClick={closeMenu}
          aria-hidden="true"
        />

        <MobileMenu
          id="mobile-navigation"
          $isOpen={isOpen}
          aria-hidden={!isOpen}
        >
          {navLinks.map(([href, label]) => {
            const id = href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={href}>
                <MobileNavLink
                  onClick={closeMenu}
                  href={href}
                  $active={isActive}
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={isOpen ? 0 : -1}
                >
                  {label}
                </MobileNavLink>
              </li>
            );
          })}
          <li>
            <MobileGithubButton
              href={Bio.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isOpen ? 0 : -1}
            >
              Github Profile
            </MobileGithubButton>
          </li>
        </MobileMenu>

        <ButtonContainer>
          {onOpenCommandPalette && (
            <CommandButton
              type="button"
              aria-label="Open quick search (Ctrl+K)"
              onClick={onOpenCommandPalette}
            >
              <SearchRounded fontSize="small" aria-hidden="true" />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </CommandButton>
          )}
          {onToggleTheme && (
            <ThemeToggleButton
              type="button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={onToggleTheme}
            >
              {isDark ? (
                <LightModeRounded fontSize="small" />
              ) : (
                <DarkModeRounded fontSize="small" />
              )}
            </ThemeToggleButton>
          )}
          <GithubButton
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Github Profile
          </GithubButton>
        </ButtonContainer>
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
