import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathProps> = ({ tex, block = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        macros: {
          '\\E': '\\mathbb{E}',
          '\\Pr': '\\operatorname{Pr}',
          '\\Var': '\\operatorname{Var}',
          '\\OPT': '\\operatorname{OPT}',
          '\\ALG': '\\operatorname{ALG}',
          '\\R': '\\mathbb{R}',
          '\\Z': '\\mathbb{Z}',
          '\\N': '\\mathbb{N}',
          '\\Bin': '\\operatorname{Bin}',
          '\\Geo': '\\operatorname{Geo}',
          '\\Ber': '\\operatorname{Ber}',
          '\\Uni': '\\operatorname{Uni}',
        },
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  if (block) {
    return (
      <div
        className={`my-2 overflow-x-auto text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const M: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <MathTex tex={children} block={false} className={className} />
);

export const MB: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <MathTex tex={children} block={true} className={className} />
);
