import type React from "react";
import FormattedParagraph from "./FormattedParagraph";
import { useState } from "react";

const FADE_IN_STYLES = `
  .fade-in-text {
    opacity: 0;
    animation: fadeIn 0.8s ease forwards;

    -webkit-animation: fadeIn 0.8s ease forwards;
    -moz-animation: fadeIn 0.8s ease forwards;
    -o-animation: fadeIn 0.8s ease forwards;
    -ms-animation: fadeIn 0.8s ease forwards;
  }

  @keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }

  @-moz-keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }

  @-webkit-keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }

  @-o-keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }

  }

  @-ms-keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
`;

export const FadeInParagraph: React.FC<{
  text: string;
  delayMs: number;

  className?: string;
}> = ({ text, delayMs, className }) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <>
      <style>{FADE_IN_STYLES}</style>
      <div
        key={replayKey}
        onClick={() => setReplayKey((k) => k + 1)}
        className="fade-in-text cursor-pointer"
        style={{
          animationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
          WebkitAnimationDelay: replayKey === 0 ? `${delayMs}ms` : "0ms",
        }}
        title="Click to replay fade-in"
      >
        <FormattedParagraph text={text} className={className} />
      </div>
    </>
  );
};
