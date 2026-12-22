import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { CloseRounded, ZoomInRounded } from "@mui/icons-material";
import { projects } from "../../data/constants";

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const optimizeImageUrl = (url) => {
  if (!url || !url.includes("res.cloudinary.com/")) return url;
  if (url.includes("/image/upload/f_auto")) return url;
  return url.replace("/image/upload/", "/image/upload/f_auto,q_auto/");
};

const Container = styled.section`
  position: relative;
  z-index: 1;
  padding: 120px 24px;
  overflow: hidden;
  &::before { content: ""; position: absolute; width: 680px; height: 680px; top: 8%; left: -430px; border-radius: 50%; background: ${({ theme }) => theme.primary + "18"}; filter: blur(90px); pointer-events: none; }
  @media (max-width: 768px) { padding: 80px 16px; }
  @media (max-width: 480px) { padding: 64px 16px; }
`;
const Wrapper = styled.div`position: relative; width: 100%; max-width: 1240px; margin: 0 auto;`;
const Eyebrow = styled.p`color: ${({ theme }) => theme.primary}; font-size: 12px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase;`;
const Header = styled.div`
  display: flex; justify-content: space-between; align-items: end; gap: 32px; margin-bottom: 36px;
  @media (max-width: 700px) { align-items: start; flex-direction: column; gap: 18px; }
`;
const Title = styled.h2`
  margin-top: 12px; max-width: 650px; color: ${({ theme }) => theme.text_primary}; font-size: clamp(36px, 7vw, 76px); letter-spacing: -.07em; line-height: .95; overflow-wrap: break-word;
  span { color: ${({ theme }) => theme.primary}; }
  @media (max-width: 480px) { letter-spacing: -.05em; line-height: 1.05; }
`;
const Intro = styled.p`max-width: 350px; color: ${({ theme }) => theme.text_secondary}; font-size: 15px; line-height: 1.7; @media (max-width: 700px) { max-width: 560px; }`;
const Filters = styled.div`display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-bottom: 26px; @media (max-width: 480px) { gap: 8px; margin-bottom: 20px; }`;
const Filter = styled.button`
  padding: 9px 15px; border: 1px solid ${({ $active, theme }) => $active ? theme.primary : theme.border}; border-radius: 999px; color: ${({ $active, theme }) => $active ? theme.text_primary : theme.text_secondary}; background: ${({ $active, theme }) => $active ? theme.primary + "28" : theme.surface}; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; transition: .2s ease;
  @media (hover: hover) { &:hover { transform: translateY(-2px); border-color: ${({ theme }) => theme.primary}; } }
  &:focus-visible { outline: 3px solid ${({ theme }) => theme.primary}; outline-offset: 3px; }
  @media (max-width: 768px) { min-height: 40px; padding: 10px 16px; font-size: 13px; }
`;
const ActiveTagBadge = styled.button`
  display: inline-flex; align-items: center; gap: 6px; padding: 8px 13px; border: 1px solid ${({ theme }) => theme.primary}; border-radius: 999px; background: ${({ theme }) => theme.primary}; color: #ffffff; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer;
`;
const Showcase = styled.article`
  display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(330px, .85fr); min-height: 510px; overflow: hidden; border: 1px solid ${({ theme }) => theme.border}; border-radius: 28px; background: ${({ theme }) => theme.surface}; box-shadow: 0 28px 80px rgba(0,0,0,.18); backdrop-filter: blur(5px);
  @media (max-width: 1024px) { grid-template-columns: minmax(0, 1.15fr) minmax(300px, 1fr); }
  @media (max-width: 850px) { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  @media (max-width: 480px) { border-radius: 20px; }
`;
const VisualPlaceholder = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 28px;
  text-align: center;
  background:
    radial-gradient(circle at 25% 25%, ${({ theme }) => theme.primary + "38"}, transparent 45%),
    radial-gradient(circle at 80% 75%, ${({ theme }) => theme.secondary + "30"}, transparent 45%),
    #0b0b1b;
  color: #ffffff;
`;
const PlaceholderDomain = styled.span`
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #d6ccff;
`;
const PlaceholderTitle = styled.div`
  font-size: clamp(20px, 3vw, 28px);
  font-weight: 800;
  letter-spacing: -0.03em;
  max-width: 420px;
`;
const Visual = styled.div`
  position: relative; min-height: 410px; overflow: hidden; background: #0b0b1b;
  background-image: linear-gradient(90deg, #0b0b1b 25%, #171732 50%, #0b0b1b 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.6s infinite linear;
  cursor: zoom-in;
  @media (max-width: 850px) { min-height: 0; aspect-ratio: 16 / 10; }
`;
const VisualImage = styled.img`
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: center; background: #0b0b1b;
  opacity: ${({ $loaded }) => ($loaded ? 1 : 0)};
  transition: opacity 0.25s ease, transform 0.35s ease;
  ${Visual}:hover & { transform: scale(1.02); }
`;
const VisualShade = styled.div`position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg,transparent 35%,rgba(9,9,23,.62)), linear-gradient(0deg,rgba(9,9,23,.7),transparent 45%); @media (max-width: 850px) { background: linear-gradient(0deg,rgba(9,9,23,.7),transparent 45%); }`;
const Number = styled.span`position: absolute; top: 28px; left: 30px; color: white; font-size: 15px; font-weight: 800; letter-spacing: .12em; pointer-events: none; @media (max-width: 480px) { top: 16px; left: 18px; font-size: 13px; }`;
const ExpandBtn = styled.button`
  position: absolute; top: 24px; right: 24px; display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border: 1px solid rgba(255,255,255,.28); border-radius: 999px; background: rgba(8,8,22,.65); backdrop-filter: blur(8px); color: #ffffff; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer;
  &:hover { border-color: ${({ theme }) => theme.primary}; background: rgba(8,8,22,.88); }
  @media (max-width: 480px) { top: 14px; right: 14px; padding: 6px 10px; font-size: 11px; }
`;
const Category = styled.span`position: absolute; right: 24px; bottom: 24px; padding: 8px 12px; border: 1px solid rgba(255,255,255,.3); border-radius: 999px; color: white; background: rgba(8,8,22,.55); backdrop-filter: blur(8px); font-size: 12px; font-weight: 700; text-transform: uppercase; pointer-events: none; @media (max-width: 480px) { right: 14px; bottom: 14px; padding: 6px 10px; font-size: 11px; }`;
const Details = styled.div`
  display: flex; flex-direction: column; align-items: flex-start; min-width: 0; padding: 46px 38px 34px;
  @media (max-width: 1024px) { padding: 36px 28px 28px; }
  @media (max-width: 500px) { padding: 26px 18px 22px; }
`;
const ProjectName = styled.h3`color: ${({ theme }) => theme.text_primary}; font-size: clamp(26px,4vw,46px); letter-spacing: -.05em; line-height: 1.05; overflow-wrap: break-word; max-width: 100%;`;
const Date = styled.p`margin-top: 14px; color: ${({ theme }) => theme.primary}; font-size: 13px; font-weight: 700;`;
const Description = styled.p`margin: 24px 0; color: ${({ theme }) => theme.text_secondary}; font-size: 14px; line-height: 1.8; @media (max-width: 500px) { margin: 18px 0; }`;
const CaseStudy = styled.dl`display: grid; width: 100%; gap: 14px; margin-bottom: 22px;`;
const CaseStudyItem = styled.div`display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 12px; padding-top: 14px; border-top: 1px solid ${({ theme }) => theme.border}; @media (max-width: 380px) { grid-template-columns: minmax(0, 1fr); gap: 6px; }`;
const CaseLabel = styled.dt`color: ${({ theme }) => theme.primary}; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase;`;
const CaseValue = styled.dd`margin: 0; color: ${({ theme }) => theme.text_secondary}; font-size: 13px; line-height: 1.65;`;
const Highlights = styled.ul`display: grid; gap: 7px; margin: 0 0 18px; padding-left: 18px; color: ${({ theme }) => theme.text_secondary}; font-size: 13px; line-height: 1.55;`;
const Tags = styled.div`display: flex; flex-wrap: wrap; gap: 8px;`;
const Tag = styled.button`
  padding: 6px 10px; border-radius: 6px; border: 1px solid ${({ $active, theme }) => $active ? theme.primary : theme.border}; color: ${({ theme }) => theme.text_primary}; background: ${({ $active, theme }) => $active ? theme.primary + "33" : theme.primary + "14"}; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; transition: border-color 0.2s ease, transform 0.2s ease;
  &:hover { border-color: ${({ theme }) => theme.primary}; transform: translateY(-1px); }
`;
const Actions = styled.div`display: flex; flex-wrap: wrap; align-items: center; gap: 12px; width: 100%; margin-top: auto; padding-top: 28px; @media (max-width: 500px) { padding-top: 22px; }`;
const Link = styled.a`
  padding: 12px 16px; border: 1px solid ${({ $primary, theme }) => $primary ? theme.primary : theme.border}; border-radius: 10px; color: ${({ $primary, theme }) => $primary ? "#ffffff" : theme.text_primary}; background: ${({ $primary, theme }) => $primary ? theme.primary : "transparent"}; font-size: 13px; font-weight: 700; text-align: center; text-decoration: none; transition: transform .2s ease, background .2s ease, color .2s ease;
  @media (hover: hover) { &:hover { transform: translateY(-3px); background: ${({ theme }) => theme.primary}; color: #ffffff; } }
  &:focus-visible { outline: 3px solid ${({ theme }) => theme.primary}; outline-offset: 3px; }
  @media (max-width: 500px) { flex: 1 1 140px; padding: 13px 14px; }
`;
const RailHeader = styled.div`display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin: 35px 0 16px; color: ${({ theme }) => theme.text_secondary}; font-size: 13px; font-weight: 600; @media (max-width: 480px) { margin: 26px 0 14px; }`;
const BrowseControls = styled.div`display: flex; gap: 8px;`;
const BrowseButton = styled.button`
  width: 34px; height: 34px; border: 1px solid ${({ theme }) => theme.border}; border-radius: 50%; color: ${({ theme }) => theme.text_primary}; background: transparent; font-size: 17px; cursor: pointer; transition: .2s ease;
  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; } &:disabled { opacity: .35; cursor: not-allowed; }
  @media (max-width: 768px) { width: 42px; height: 42px; }
`;
const Rail = styled.div`
  display: grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap: 12px;
  @media (max-width: 600px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
`;
const RailItem = styled.button`
  min-width: 0; min-height: 112px; padding: 18px; border: 1px solid ${({ $active, theme }) => $active ? theme.primary : theme.border}; border-radius: 14px; color: ${({ theme }) => theme.text_primary}; background: ${({ $active, theme }) => $active ? theme.primary + "22" : theme.surface}; text-align: left; font: inherit; cursor: pointer; transition: .25s ease;
  @media (hover: hover) { &:hover { transform: translateY(-4px); border-color: ${({ theme }) => theme.primary}; } }
  &:focus-visible { outline: 3px solid ${({ theme }) => theme.primary}; outline-offset: 3px; }
  @media (max-width: 600px) { min-height: 88px; padding: 14px; border-radius: 12px; }
`;
const RailIndex = styled.span`display: block; margin-bottom: 22px; color: ${({ theme }) => theme.primary}; font-size: 11px; font-weight: 800; @media (max-width: 600px) { margin-bottom: 12px; }`;
const RailName = styled.span`display: block; font-size: 15px; font-weight: 700; overflow-wrap: break-word; @media (max-width: 600px) { font-size: 14px; }`;
const Empty = styled.div`padding: 70px 20px; border: 1px dashed ${({ theme }) => theme.border}; border-radius: 22px; color: ${({ theme }) => theme.text_secondary}; text-align: center;`;

const Lightbox = styled.div`
  position: fixed; inset: 0; z-index: 130; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(5, 5, 15, 0.85); backdrop-filter: blur(8px);
`;
const LightboxContent = styled.div`
  position: relative; width: 100%; max-width: 1040px; max-height: 88vh; display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.16); background: #0d0e1a; color: #ffffff;
`;
const LightboxHeader = styled.div`display: flex; align-items: center; justify-content: space-between; gap: 12px;`;
const LightboxImg = styled.img`width: 100%; max-height: 72vh; object-fit: contain; border-radius: 12px; background: #070712;`;
const LightboxClose = styled.button`
  display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,.22); border-radius: 10px; background: transparent; color: #ffffff; cursor: pointer;
  &:hover { border-color: ${({ theme }) => theme.primary}; }
`;

const filters = [["all", "All work"], ["web-app", "Web apps"], ["portfolio", "Portfolio"]];

const Projects = ({ externalProjectId, tagFilter, onClearTagFilter }) => {
  const [category, setCategory] = useState("all");
  const [localTag, setLocalTag] = useState(null);
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);

  const effectiveTag = tagFilter || localTag;

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const catMatch = category === "all" || project.category === category;
      const tagMatch = !effectiveTag || (project.tags || []).includes(effectiveTag);
      return catMatch && tagMatch;
    });
  }, [category, effectiveTag]);

  const activeProject = filteredProjects.find((project) => project.id === activeId) || filteredProjects[0];
  const activeIndex = filteredProjects.findIndex((project) => project.id === activeProject?.id);

  useEffect(() => {
    if (externalProjectId) {
      setCategory("all");
      setLocalTag(null);
      setActiveId(externalProjectId);
    }
  }, [externalProjectId]);

  useEffect(() => {
    if (tagFilter) {
      setCategory("all");
      setLocalTag(null);
    }
  }, [tagFilter]);

  useEffect(() => {
    setImageLoaded(false);
  }, [activeProject?.id]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  const chooseCategory = (nextCategory) => {
    setCategory(nextCategory);
    const next = projects.filter((project) => {
      const catMatch = nextCategory === "all" || project.category === nextCategory;
      const tagMatch = !effectiveTag || (project.tags || []).includes(effectiveTag);
      return catMatch && tagMatch;
    });
    setActiveId(next[0]?.id);
  };

  const clearTag = () => {
    setLocalTag(null);
    onClearTagFilter?.();
  };

  const moveProject = (direction) => {
    const next = filteredProjects[activeIndex + direction];
    if (next) setActiveId(next.id);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      moveProject(diff > 0 ? 1 : -1);
    }
  };

  return (
    <Container id="Projects">
      <Wrapper>
        <Header>
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <Title>Projects made to <span>matter.</span></Title>
          </div>
          <Intro>Explore the problems, decisions, and outcomes behind a selection of practical digital products. Click any tech tag to filter or expand the preview.</Intro>
        </Header>

        <Filters aria-label="Project categories">
          {filters.map(([value, label]) => (
            <Filter key={value} $active={category === value} aria-pressed={category === value} onClick={() => chooseCategory(value)}>
              {label}
            </Filter>
          ))}
          {effectiveTag && (
            <ActiveTagBadge type="button" onClick={clearTag} aria-label={`Clear tech filter ${effectiveTag}`}>
              Tech: {effectiveTag} ✕
            </ActiveTagBadge>
          )}
        </Filters>

        {activeProject ? (
          <>
            <Showcase
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") moveProject(-1);
                if (e.key === "ArrowRight") moveProject(1);
              }}
            >
              <Visual onClick={() => activeProject.image && setLightboxOpen(true)} style={{ cursor: activeProject.image ? "zoom-in" : "default" }}>
                {activeProject.image ? (
                  <VisualImage
                    src={optimizeImageUrl(activeProject.image)}
                    alt={`${activeProject.title} project preview`}
                    loading="lazy"
                    decoding="async"
                    $loaded={imageLoaded}
                    onLoad={() => setImageLoaded(true)}
                  />
                ) : (
                  <VisualPlaceholder>
                    {activeProject.demo && (
                      <PlaceholderDomain>
                        {activeProject.demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </PlaceholderDomain>
                    )}
                    <PlaceholderTitle>{activeProject.title}</PlaceholderTitle>
                  </VisualPlaceholder>
                )}
                <VisualShade />
                <Number>0{activeIndex + 1} / 0{filteredProjects.length}</Number>
                {activeProject.image && (
                  <ExpandBtn
                    type="button"
                    aria-label={`Expand ${activeProject.title} preview`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxOpen(true);
                    }}
                  >
                    <ZoomInRounded fontSize="small" aria-hidden="true" />
                    Preview
                  </ExpandBtn>
                )}
                <Category>{activeProject.category.replace("-", " ")}</Category>
              </Visual>

              <Details aria-live="polite">
                <ProjectName>{activeProject.title}</ProjectName>
                <Date>{activeProject.date}</Date>
                <Description>{activeProject.description}</Description>
                <CaseStudy>
                  <CaseStudyItem><CaseLabel>Problem</CaseLabel><CaseValue>{activeProject.problem}</CaseValue></CaseStudyItem>
                  <CaseStudyItem><CaseLabel>My role</CaseLabel><CaseValue>{activeProject.role}</CaseValue></CaseStudyItem>
                  <CaseStudyItem><CaseLabel>Outcome</CaseLabel><CaseValue>{activeProject.outcome}</CaseValue></CaseStudyItem>
                </CaseStudy>
                <Highlights>{activeProject.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}</Highlights>
                <Tags>
                  {activeProject.tags?.map((tag) => (
                    <Tag
                      key={tag}
                      type="button"
                      $active={effectiveTag === tag}
                      onClick={() => (effectiveTag === tag ? clearTag() : setLocalTag(tag))}
                    >
                      {tag}
                    </Tag>
                  ))}
                </Tags>
                <Actions>
                  {activeProject.demo && <Link $primary href={activeProject.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</Link>}
                  <Link $primary={!activeProject.demo} href={activeProject.github} target="_blank" rel="noopener noreferrer">View repository ↗</Link>
                </Actions>
              </Details>
            </Showcase>

            <RailHeader>
              <span>Choose a project to explore</span>
              <BrowseControls>
                <BrowseButton aria-label="Previous project" onClick={() => moveProject(-1)} disabled={activeIndex <= 0}>←</BrowseButton>
                <BrowseButton aria-label="Next project" onClick={() => moveProject(1)} disabled={activeIndex >= filteredProjects.length - 1}>→</BrowseButton>
              </BrowseControls>
            </RailHeader>

            <Rail>
              {filteredProjects.map((project, index) => (
                <RailItem key={project.id} $active={project.id === activeProject.id} aria-pressed={project.id === activeProject.id} onClick={() => setActiveId(project.id)}>
                  <RailIndex>0{index + 1}</RailIndex>
                  <RailName>{project.title}</RailName>
                </RailItem>
              ))}
            </Rail>
          </>
        ) : (
          <Empty>
            No projects match this filter.{" "}
            {effectiveTag && (
              <Filter type="button" onClick={clearTag} style={{ marginLeft: 8 }}>
                Reset tech filter
              </Filter>
            )}
          </Empty>
        )}
      </Wrapper>

      {lightboxOpen && activeProject && activeProject.image && (
        <Lightbox
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} fullscreen preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <LightboxContent onClick={(e) => e.stopPropagation()}>
            <LightboxHeader>
              <strong>{activeProject.title}</strong>
              <LightboxClose type="button" aria-label="Close preview" onClick={() => setLightboxOpen(false)}>
                <CloseRounded fontSize="small" />
              </LightboxClose>
            </LightboxHeader>
            <LightboxImg src={optimizeImageUrl(activeProject.image)} alt={`${activeProject.title} full preview`} />
          </LightboxContent>
        </Lightbox>
      )}
    </Container>
  );
};

export default Projects;
