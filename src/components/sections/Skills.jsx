import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { projects, skills } from "../../data/constants";
import { Tilt } from "react-tilt";
import { FaCode } from "react-icons/fa";
import {
  SiAdobexd,
  SiAmazonaws,
  SiAndroidstudio,
  SiBootstrap,
  SiCss3,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiGooglecolab,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJetpackcompose,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPrometheus,
  SiPython,
  SiReact,
  SiRedux,
  SiScikitlearn,
  SiTensorflow,
  SiVisualstudiocode,
} from "react-icons/si";

const skillIcons = {
  "React Js": SiReact,
  Redux: SiRedux,
  "Next Js": SiNextdotjs,
  HTML: SiHtml5,
  CSS: SiCss3,
  JavaScript: SiJavascript,
  Bootstrap: SiBootstrap,
  Flutter: SiFlutter,
  "Node Js": SiNodedotjs,
  "Express Js": SiExpress,
  Python: SiPython,
  Flask: SiFlask,
  Django: SiDjango,
  MySQL: SiMysql,
  Postgresql: SiPostgresql,
  MongoDB: SiMongodb,
  Firebase: SiFirebase,
  AWS: SiAmazonaws,
  "Google Cloud": SiGooglecloud,
  Docker: SiDocker,
  Jenkins: SiJenkins,
  Nginx: SiNginx,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  Java: SiOpenjdk,
  Kotlin: SiKotlin,
  "Jetpack Compose": SiJetpackcompose,
  XML: FaCode,
  "Android Studio": SiAndroidstudio,
  TensorFlow: SiTensorflow,
  "Google Colab": SiGooglecolab,
  "scikit-learn": SiScikitlearn,
  Git: SiGit,
  GitHub: SiGithub,
  Netlify: SiNetlify,
  "VS Code": SiVisualstudiocode,
  Postman: SiPostman,
  "Adobe XD": SiAdobexd,
  Figma: SiFigma,
};

const skillColors = {
  "React Js": "#61DAFB", Redux: "#764ABC", "Next Js": "#F2F2F2", HTML: "#E34F26", CSS: "#1572B6", JavaScript: "#F7DF1E", Bootstrap: "#7952B3", Flutter: "#54C5F8",
  "Node Js": "#339933", "Express Js": "#F2F2F2", Python: "#3776AB", Flask: "#F2F2F2", Django: "#44B78B", MySQL: "#4479A1", Postgresql: "#4169E1", MongoDB: "#47A248", Firebase: "#FFCA28",
  AWS: "#FF9900", "Google Cloud": "#4285F4", Docker: "#2496ED", Jenkins: "#D24939", Nginx: "#009639", Grafana: "#F46800", Prometheus: "#E6522C",
  Java: "#F89820", Kotlin: "#A97BFF", "Jetpack Compose": "#4285F4", XML: "#F2F2F2", "Android Studio": "#3DDC84",
  TensorFlow: "#FF6F00", "Google Colab": "#F9AB00", "scikit-learn": "#F7931E", Git: "#F05032", GitHub: "#F2F2F2", Netlify: "#00C7B7", "VS Code": "#007ACC", Postman: "#FF6C37", "Adobe XD": "#FF61F6", Figma: "#F24E1E",
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 0 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
const Title = styled.div`
  font-size: 52px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: clamp(32px, 9vw, 40px);
  }
`;
const Desc = styled.div`
  max-width: 640px;
  font-size: 18px;
  text-align: center;
  font-weight: 600;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    font-size: 15px;
    margin-bottom: 18px;
  }
`;

const Controls = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
`;

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;

const CategoryPill = styled.button`
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.primary : theme.border)};
  background: ${({ $active, theme }) =>
    $active ? theme.primary + "28" : theme.surface};
  color: ${({ $active, theme }) =>
    $active ? theme.text_primary : theme.text_secondary};
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 340px;
  padding: 10px 16px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  font-size: 14px;
  text-align: center;
  outline: none;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const SpotlightBar = styled.div`
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  margin-bottom: 10px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.primary + "66"};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
`;

const SpotlightAction = styled.button`
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    filter: brightness(1.1);
  }
`;

const SkillsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 20px;
  gap: 50px;
  justify-content: center;

  @media (max-width: 1100px) {
    gap: 32px;
  }

  @media (max-width: 768px) {
    margin-top: 8px;
    gap: 20px;
  }
`;

// Two cards per row on desktop/tablet, a single full-width card on phones.
const SkillCardWrap = styled.div`
  flex: 1 1 360px;
  min-width: 0;
  max-width: 500px;

  @media (max-width: 768px) {
    flex-basis: 100%;
    max-width: 560px;
  }
`;

const Skill = styled.div`
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  border-radius: 16px;
  padding: 18px 36px;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  &::before {
    content: "";
    position: absolute;
    width: 180px;
    height: 180px;
    top: -110px;
    right: -80px;
    border-radius: 50%;
    background: ${({ theme }) => theme.primary + "24"};
    filter: blur(30px);
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-7px);
      border-color: ${({ theme }) => theme.primary + "88"};
      box-shadow: 0 18px 42px rgba(23, 92, 230, 0.24);
    }
  }

  @media (max-width: 768px) {
    padding: 16px 24px;
  }

  @media (max-width: 500px) {
    padding: 14px 14px;
  }
`;

const SkillTitle = styled.div`
  position: relative;
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 768px) {
    font-size: 22px;
    margin-bottom: 14px;
  }
`;

const SkillList = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;

  @media (max-width: 500px) {
    gap: 8px;
    margin-bottom: 12px;
  }
`;
const SkillItem = styled.button`
  position: relative;
  font: inherit;
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
  border: 1px solid
    ${({ $selected, $color }) => ($selected ? $color : $color + "88")};
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  background: ${({ $selected, $color, theme }) =>
    $selected
      ? `linear-gradient(135deg, ${$color + "44"}, ${$color + "18"})`
      : theme.mode === "light"
      ? "rgba(255, 255, 255, 0.85)"
      : "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"};
  box-shadow: ${({ $selected, $color }) =>
    $selected
      ? `0 0 0 2px ${$color + "66"}`
      : "inset 0 1px 0 rgba(255, 255, 255, 0.06)"};
  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-3px) scale(1.03);
      border-color: ${({ $color }) => $color};
      background: linear-gradient(135deg, ${({ $color }) => $color + "40"}, rgba(255, 255, 255, 0.05));
    }
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 8px 12px;
  }
  @media (max-width: 500px) {
    font-size: 13px;
    padding: 6px 10px;
    gap: 6px;
    border-radius: 10px;
  }
`;
const SkillImage = styled.img`
  width: 24px;
  height: 24px;
`;

const SkillLogo = styled.span`
  width: 24px;
  height: 24px;
  display: inline-flex;
  flex: 0 0 24px;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 7px;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => $color + "22"};

  svg {
    width: 100%;
    height: 100%;
  }
`;

const normalizeTech = (name) =>
  name.toLowerCase().replace(/\s+/g, "").replace(/\.js$|js$/, "");

const Skills = ({
  selectedSkill,
  onSelectSkill,
  onExploreProjectsByTech,
}) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...skills.map((group) => group.title)],
    []
  );

  const visibleGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skills
      .filter(
        (group) => activeCategory === "All" || group.title === activeCategory
      )
      .map((group) => ({
        ...group,
        skills: q
          ? group.skills.filter((s) => s.name.toLowerCase().includes(q))
          : group.skills,
      }))
      .filter((group) => group.skills.length > 0);
  }, [activeCategory, searchQuery]);

  const matchingTag = useMemo(() => {
    if (!selectedSkill?.name) return null;
    const target = normalizeTech(selectedSkill.name);
    for (const p of projects) {
      for (const tag of p.tags || []) {
        if (normalizeTech(tag) === target) return tag;
      }
    }
    return null;
  }, [selectedSkill]);

  const matchingCount = useMemo(() => {
    if (!matchingTag) return 0;
    return projects.filter((p) => (p.tags || []).includes(matchingTag)).length;
  }, [matchingTag]);

  return (
    <Container id="Skills">
      <Wrapper>
        <Title>Skills</Title>
        <Desc>
          Technologies I use to design, build, deploy, and maintain digital
          products. Click any skill to inspect or cross-filter projects.
        </Desc>

        <Controls>
          <FilterRow role="tablist" aria-label="Skill categories">
            {categories.map((cat) => (
              <CategoryPill
                key={cat}
                type="button"
                $active={activeCategory === cat}
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </CategoryPill>
            ))}
          </FilterRow>
          <SearchInput
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills (e.g. React, Docker, Python)..."
            aria-label="Filter skills"
          />
        </Controls>

        {selectedSkill && (
          <SpotlightBar aria-live="polite">
            <span>
              <strong>{selectedSkill.name}</strong> ({selectedSkill.category})
              {matchingCount > 0
                ? ` — used in ${matchingCount} featured project${
                    matchingCount > 1 ? "s" : ""
                  }`
                : ""}
            </span>
            {matchingTag && onExploreProjectsByTech && (
              <SpotlightAction
                type="button"
                onClick={() => onExploreProjectsByTech(matchingTag)}
              >
                View in Projects →
              </SpotlightAction>
            )}
          </SpotlightBar>
        )}

        <SkillsContainer>
          {visibleGroups.map((skill) => (
            <SkillCardWrap key={skill.title}>
            <Tilt style={{ height: "100%" }}>
              <Skill>
                <SkillTitle>{skill.title}</SkillTitle>
                <SkillList>
                  {skill.skills.map((item) => {
                    const isSelected = selectedSkill?.name === item.name;
                    return (
                    <SkillItem
                      key={item.name}
                      type="button"
                      title={item.name}
                      $selected={isSelected}
                      $color={skillColors[item.name] || "#854CE6"}
                      aria-pressed={isSelected}
                      onClick={() =>
                        onSelectSkill?.(
                          isSelected
                            ? null
                            : { name: item.name, category: skill.title }
                        )
                      }
                    >
                      {skillIcons[item.name] ? (
                        <SkillLogo aria-hidden="true" $color={skillColors[item.name] || "#854CE6"}>
                          {React.createElement(skillIcons[item.name])}
                        </SkillLogo>
                      ) : (
                        <SkillImage src={item.image} alt="" loading="lazy" decoding="async" />
                      )}
                      {item.name}
                    </SkillItem>
                    );
                  })}
                </SkillList>
              </Skill>
            </Tilt>
            </SkillCardWrap>
          ))}
        </SkillsContainer>
      </Wrapper>
    </Container>
  );
};

export default Skills;
