import React, { useState } from "react";
import styled from "styled-components";
import {
  ChatBubbleOutlineRounded,
  CheckRounded,
  ContentCopy,
  Email,
  GitHub,
  LinkedIn,
} from "@mui/icons-material";
import { Bio } from "../../data/constants";

const TOPICS = [
  "Job Opportunity",
  "Freelance Project",
  "Collaboration",
  "General",
];

const Container = styled.section`
  position: relative;
  z-index: 1;
  padding: 100px 24px;
  scroll-margin-top: 90px;

  @media (max-width: 768px) {
    padding: 76px 16px;
  }
`;

const Card = styled.div`
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 64px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 28px;
  background:
    radial-gradient(circle at 90% 10%, ${({ theme }) => theme.primary + "28"}, transparent 34%),
    ${({ theme }) => theme.surface};
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.18);
  text-align: center;

  @media (max-width: 640px) {
    padding: 44px 22px;
    border-radius: 22px;
  }

  @media (max-width: 380px) {
    padding: 36px 16px;
  }
`;

const Eyebrow = styled.p`
  color: ${({ theme }) => theme.primary};
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  max-width: 720px;
  margin: 14px auto 0;
  color: ${({ theme }) => theme.text_primary};
  font-size: clamp(32px, 7vw, 64px);
  line-height: 1.05;
  letter-spacing: -0.055em;
  overflow-wrap: break-word;
`;

const Description = styled.p`
  max-width: 630px;
  margin: 24px auto 0;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 16px;
  line-height: 1.75;

  @media (max-width: 480px) {
    margin-top: 18px;
    font-size: 15px;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 34px;
`;

const ContactLink = styled.a`
  min-width: 190px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 22px;
  border: 1px solid ${({ $primary, theme }) =>
    $primary ? theme.primary : theme.border};
  border-radius: 12px;
  color: ${({ $primary, theme }) =>
    $primary ? "#ffffff" : theme.text_primary};
  background: ${({ $primary, theme }) =>
    $primary ? theme.primary : "transparent"};
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-3px);
      background: ${({ theme }) => theme.primary};
      color: #ffffff;
    }
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.primary};
    outline-offset: 4px;
  }

  @media (max-width: 480px) {
    width: 100%;
    min-width: 0;
  }
`;

const ActionButton = styled(ContactLink).attrs({ as: "button", type: "button" })``;

const Composer = styled.div`
  max-width: 620px;
  margin: 28px auto 0;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) =>
    theme.mode === "light" ? "rgba(255,255,255,0.75)" : "rgba(9, 9, 23, 0.55)"};
  text-align: left;

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const TopicRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
`;

const TopicChip = styled.button`
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.primary : theme.border)};
  background: ${({ $active, theme }) =>
    $active ? theme.primary + "2a" : "transparent"};
  color: ${({ $active, theme }) =>
    $active ? theme.text_primary : theme.text_secondary};
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 96px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card_light};
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const ComposerFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
`;

const ComposerButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
`;

const Contact = () => {
  const [composerOpen, setComposerOpen] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [copiedMsg, setCopiedMsg] = useState(false);

  const formattedMessage = `Topic: ${topic}\n\n${
    message.trim() || "Hi Lakindu, I'd like to connect regarding a project/opportunity."
  }`;

  const handleCopyMessage = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // Ignore clipboard failures.
    }
  };

  return (
    <Container id="Contact" aria-labelledby="contact-title">
      <Card>
        <Eyebrow>Start a conversation</Eyebrow>
        <Title id="contact-title">Let&apos;s build something useful.</Title>
        <Description>
          Have a software opportunity, a product idea, or a technical challenge?
          Connect with me on LinkedIn, explore my GitHub, or compose a quick note.
        </Description>
        <Actions>
          <ContactLink
            $primary
            href={Bio.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn aria-hidden="true" />
            Connect on LinkedIn
          </ContactLink>
          <ContactLink
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub aria-hidden="true" />
            View GitHub
          </ContactLink>
          <ActionButton
            aria-expanded={composerOpen}
            onClick={() => setComposerOpen((open) => !open)}
          >
            <ChatBubbleOutlineRounded aria-hidden="true" fontSize="small" />
            {composerOpen ? "Hide Quick Note" : "Draft Quick Note"}
          </ActionButton>
          {Bio.email && (
            <ContactLink href={`mailto:${Bio.email}`}>
              <Email aria-hidden="true" />
              Send Email
            </ContactLink>
          )}
        </Actions>

        {composerOpen && (
          <Composer>
            <TopicRow role="group" aria-label="Message topic">
              {TOPICS.map((item) => (
                <TopicChip
                  key={item}
                  type="button"
                  $active={topic === item}
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                >
                  {item}
                </TopicChip>
              ))}
            </TopicRow>
            <TextArea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Write a quick note about ${topic.toLowerCase()}...`}
              aria-label="Quick message"
            />
            <ComposerFooter>
              <ComposerButton type="button" onClick={handleCopyMessage}>
                {copiedMsg ? (
                  <CheckRounded fontSize="small" />
                ) : (
                  <ContentCopy fontSize="small" />
                )}
                {copiedMsg ? "Copied to clipboard" : "Copy formatted note"}
              </ComposerButton>
              {Bio.email && (
                <ContactLink
                  href={`mailto:${Bio.email}?subject=${encodeURIComponent(
                    `Portfolio Inquiry: ${topic}`
                  )}&body=${encodeURIComponent(formattedMessage)}`}
                >
                  <Email fontSize="small" aria-hidden="true" />
                  Open in Mail App
                </ContactLink>
              )}
            </ComposerFooter>
          </Composer>
        )}
      </Card>
    </Container>
  );
};

export default Contact;
