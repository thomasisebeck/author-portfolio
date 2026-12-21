import React from "react";

interface FormattedParagraphProps {
  text: string;
  className?: string;
}

export const FormattedParagraph: React.FC<FormattedParagraphProps> = ({
  text,
  className,
}) => {
  const parts = text.split(/(<em>.*?<\/em>|<strong>.*?<\/strong>)/g);

  return (
    <p className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("<em>") && part.endsWith("</em>")) {
          return <em key={i}> {part.slice(4, -5)} </em>;
        }

        if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
          const inner = part.slice(8, -9);
          if (inner.startsWith("<em>") && inner.endsWith("</em>")) {
            return (
              <strong key={i}>
                <em>{inner.slice(4, -5)} </em>
              </strong>
            );
          }
          return <strong key={i}> {inner} </strong>;
        }

        return <React.Fragment key={i}> {part} </React.Fragment>;
      })}
    </p>
  );
};

export default FormattedParagraph;
