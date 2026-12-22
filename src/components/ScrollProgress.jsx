import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { KeyboardArrowUpRounded } from "@mui/icons-material";

const ProgressTrack = styled.div`
  position: fixed;
  top: 80px;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 11;
  pointer-events: none;

  @media screen and (max-width: 900px) {
    top: 64px;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${({ $progress }) => `${$progress}%`};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.secondary}
  );
  transition: width 0.1s linear;
`;

const BackToTopButton = styled.button`
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 20;
  width: 46px;
  height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.primary + "66"};
  border-radius: 50%;
  background: ${({ theme }) => theme.card_light};
  color: ${({ theme }) => theme.text_primary};
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) =>
    $visible ? "translateY(0)" : "translateY(14px)"};
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};
  transition: opacity 0.25s ease, transform 0.25s ease, background 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #ffffff;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    right: 14px;
    bottom: 14px;
    width: 42px;
    height: 42px;
  }
`;

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 420);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <ProgressTrack aria-hidden="true">
        <ProgressFill $progress={progress} />
      </ProgressTrack>
      <BackToTopButton
        type="button"
        aria-label="Back to top"
        title="Back to top"
        $visible={showTop}
        onClick={scrollToTop}
      >
        <KeyboardArrowUpRounded />
      </BackToTopButton>
    </>
  );
};

export default ScrollProgress;
