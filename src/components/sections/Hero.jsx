import React, { useState } from "react";
import styled from "styled-components";
import { Bio, projects, skills } from "../../data/constants";
import Typewriter from "typewriter-effect";
import HeroImg from "../../images/HeroImage.jpg";
import HeroBgAnimation from "../HeroBgAnimation";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";

const HeroContainer = styled.section`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 80px 30px;
  z-index: 1;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 66px 16px;
  }

  @media (max-width: 640px) {
    padding: 32px 16px 48px;
  }

  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
`;

const Spotlight = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    420px circle at ${({ $x }) => $x}px ${({ $y }) => $y}px,
    ${({ theme }) => theme.primary + "1f"},
    transparent 70%
  );
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.3s ease;

  @media (hover: none) {
    display: none;
  }
`;

const QuickPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

const QuickPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text_secondary};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  strong {
    color: ${({ theme }) => theme.primary};
    font-weight: 700;
  }

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.text_primary};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }
`;

const HeroMotion = styled(motion.div)`
  width: 100%;
  max-width: 1100px;
`;
const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
const HeroLeftContainer = styled.div`
  width: 100%;
  order: 1;
  @media (max-width: 960px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    gap: 6px;
    flex-direction: column;
    align-items: center;
  }
`;
const HeroRightContainer = styled.div`
  width: 100%;
  order: 2;
  display: flex;
  justify-content: end;
  @media (max-width: 960px) {
    order: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 48px;
  }

  @media (max-width: 640px) {
    margin-bottom: 28px;
  }
`;

const Title = styled.h1`
  font-weight: 700;
  font-size: 50px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;
  overflow-wrap: break-word;

  @media (max-width: 960px) {
    text-align: center;
    font-size: clamp(30px, 8vw, 44px);
    line-height: 1.2;
    margin-bottom: 8px;
  }
`;

const TextLoop = styled.div`
  font-weight: 600;
  font-size: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 0 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;

  @media (max-width: 960px) {
    justify-content: center;
    text-align: center;
    font-size: clamp(18px, 5vw, 24px);
    line-height: 1.6;
    margin-bottom: 16px;
  }

  @media (max-width: 420px) {
    /* Long roles wrap to a 2nd line here; reserve it to avoid layout jumps. */
    min-height: 3.2em;
    align-content: flex-start;
  }
`;

const Span = styled.div`
  cursor: pointer;
  color: ${({ theme }) => theme.primary};
`;

const SubTitle = styled.p`
  font-size: 20px;
  line-height: 32px;
  margin-bottom: 42px;
  color: ${({ theme }) => theme.text_primary + 95};

  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 960px) {
    font-size: 16px;
    line-height: 1.75;
    margin-bottom: 32px;
  }

  @media (max-width: 400px) {
    font-size: 15px;
  }
`;

const ResumeButton = styled.a`
  -webkit-appearance: button;
  -moz-appearance: button;
  appearance: button;
  text-decoration: none;

  min-width: 190px;
  text-align: center;
  padding: 14px 24px;

  background: rgb(14, 111, 201);
  background: linear-gradient(
    225deg,
    rgb(12, 132, 172) 0%,
    rgb(22, 19, 159) 100%
  );
  background: -moz-linear-gradient(
    225deg,
    rgb(12, 132, 172) 0%,
    rgb(22, 19, 159) 100%
  );
  background: -webkit-linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  box-shadow: 0 14px 40px rgba(31, 38, 52, 0.65);
  border-radius: 50px;
  font-weight: 600;
  font-size: 20px;

  color: white;
  transition: transform 0.25s ease, filter 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    filter: brightness(1.12);
  }

  &:focus-visible {
    outline: 3px solid white;
    outline-offset: 4px;
  }

  @media (max-width: 640px) {
    width: 100%;
    padding: 12px 20px;
    font-size: 17px;
  }
`;

const SecondaryButton = styled(ResumeButton)`
  border: 1px solid ${({ theme }) => theme.primary};
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  box-shadow: none;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #ffffff;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;

  @media (max-width: 960px) {
    justify-content: center;
  }

  @media (max-width: 640px) {
    width: 100%;
    flex-direction: column;
  }
`;

const Img = styled.img`
  display: block;
  border-radius: 50%;
  width: min(400px, 100%);
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 28%;
  border: 2px solid ${({ theme }) => theme.primary};

  @media (max-width: 960px) {
    width: min(340px, 70vw);
  }

  @media (max-width: 640px) {
    width: min(260px, 68vw);
  }
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-50%);
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0 0px;
  }
`;

const Hero = () => {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });
  const totalSkills = skills.reduce((sum, group) => sum + group.skills.length, 0);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  return (
      <HeroContainer
        id="About"
        aria-labelledby="hero-title"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      >
        <Spotlight
          aria-hidden="true"
          $x={spotlight.x}
          $y={spotlight.y}
          $active={spotlight.active}
        />
        <HeroBg aria-hidden="true">
          <HeroBgAnimation />
        </HeroBg>

        <HeroMotion {...headContainerAnimation}>
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                <Title id="hero-title">
                  Hi, I am <br /> {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle>{Bio.description}</SubTitle>
              </motion.div>

              <Actions>
                <ResumeButton href="#Projects">View selected work</ResumeButton>
                {Bio.resume ? (
                  <SecondaryButton
                    href={Bio.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View résumé
                  </SecondaryButton>
                ) : (
                  <SecondaryButton
                    href={Bio.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Connect on LinkedIn
                  </SecondaryButton>
                )}
              </Actions>

              <QuickPills aria-label="Portfolio highlights">
                <QuickPill href="#Projects">
                  <strong>{projects.length}</strong> Featured Projects
                </QuickPill>
                <QuickPill href="#Skills">
                  <strong>{totalSkills}+</strong> Technologies
                </QuickPill>
                <QuickPill href="#Education">
                  <strong>BSc</strong> Computer Science
                </QuickPill>
              </QuickPills>
            </HeroLeftContainer>
            <HeroRightContainer>
              <motion.div {...headContentAnimation}>
                <Tilt>
                  <Img
                    src={HeroImg}
                    alt={`${Bio.name}, full-stack developer`}
                    width="400"
                    height="400"
                    decoding="async"
                  />
                </Tilt>
              </motion.div>
            </HeroRightContainer>
          </HeroInnerContainer>
        </HeroMotion>
      </HeroContainer>
  );
};

export default Hero;
