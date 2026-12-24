import React from 'react';

const KEYWORDS = new Set([
  'from',
  'import',
  'def',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'return',
  'raise',
  'try',
  'except',
  'while',
  'break',
  'not',
  'as',
  'and',
  'or',
]);

const BUILTINS = new Set([
  'int',
  'range',
  'len',
  'pow',
  'gcd',
  'print',
  'input',
  'ValueError',
  'True',
  'False',
  'None',
  'np',
]);

const CONSTANTS = new Set(['ALFABETO', 'MOD', 'BLOQUE', 'PIN', 'K', 'K_inv']);

/**
 * Lightweight Python tokenizer styled after VS Code Light+ / Python IDLE
 * Keeps crisp classroom contrast (>= 4.5:1) on pure white daylight surfaces.
 */
export const PythonSyntaxLine: React.FC<{
  line: string;
  dimmed?: boolean;
}> = ({ line, dimmed = false }) => {
  // Split comment from code (respecting quotes)
  let commentIdx = -1;
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble && line[i - 1] !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) {
      commentIdx = i;
      break;
    }
  }

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  // Tokenize code part into strings, numbers, identifiers, and punctuation
  const tokenRegex = /(f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|\b\d+\b|\b[A-Za-z_Ññ][A-Za-z0-9_Ññ]*\b|[^\sA-Za-z0-9_Ññ"']+|\s+)/g;
  const rawTokens = codePart.match(tokenRegex) ?? [];

  let prevNonSpace = '';

  return (
    <span className={dimmed ? 'opacity-75' : 'opacity-100'}>
      {rawTokens.map((tok, idx) => {
        if (/^\s+$/.test(tok)) {
          return <React.Fragment key={idx}>{tok}</React.Fragment>;
        }

        let colorClass = 'text-[#0F172A]';
        if (
          (tok.startsWith('"') && tok.endsWith('"')) ||
          (tok.startsWith("'") && tok.endsWith("'")) ||
          tok.startsWith('f"') ||
          tok.startsWith("f'")
        ) {
          colorClass = 'text-[#A31515]'; // VS Code string crimson
        } else if (/^\d+$/.test(tok)) {
          colorClass = 'text-[#098658] font-semibold'; // VS Code number emerald
        } else if (KEYWORDS.has(tok)) {
          colorClass = 'text-[#AF00DB] font-semibold'; // VS Code keyword purple
        } else if (prevNonSpace === 'def') {
          colorClass = 'text-[#795E26] font-bold'; // VS Code function declaration ochre
        } else if (BUILTINS.has(tok)) {
          colorClass = 'text-[#0E7490] font-semibold'; // VS Code built-in teal
        } else if (CONSTANTS.has(tok)) {
          colorClass = 'text-[#1D4ED8] font-semibold'; // Constant cobalt
        } else if (/^[=+\-*/%@<>!:()[\],.]+$/.test(tok)) {
          colorClass = 'text-[#334155]';
        }

        prevNonSpace = tok;
        return (
          <span key={idx} className={colorClass}>
            {tok}
          </span>
        );
      })}
      {commentPart && <span className="text-[#008000] italic">{commentPart}</span>}
    </span>
  );
};
