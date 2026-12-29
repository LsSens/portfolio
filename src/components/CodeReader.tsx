import { useId, useRef, useState } from "react";
import { getExcerpt, type Reading } from "@/data/projects";

const TOKENS =
  /(\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|return|if|for|of|while|await|async|function|export|private|class|constructor|case|new|throw|continue|null|undefined|this|as)\b/g;

const paint = (line: string) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKENS)) {
    parts.push(line.slice(last, match.index));
    parts.push(
      <span key={match.index} className={match[1] ? "tok-text" : "tok-word"}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  parts.push(line.slice(last));
  return parts;
};

const CodeReader = ({ project, readings }: { project: string; readings: Reading[] }) => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const reading = readings[active];
  const excerpt = getExcerpt(reading.id);
  const hasTabs = readings.length > 1;

  const moveTab = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + readings.length) % readings.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="min-w-0">
      {hasTabs && (
        <div role="tablist" aria-label={`Trechos de ${project}`} className="flex flex-wrap gap-x-6 gap-y-1 mb-4" onKeyDown={moveTab}>
          {readings.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => (tabs.current[index] = element)}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className={`py-2 border-b-2 font-medium ${
                index === active ? "border-cobalto text-cobalto" : "border-transparent text-tinta-suave hover:text-tinta"
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>
      )}

      <div
        {...(hasTabs && { role: "tabpanel", id: `${baseId}-panel`, "aria-labelledby": `${baseId}-tab-${active}` })}
      >
        {!hasTabs && <h4 className="font-medium text-cobalto mb-3">{reading.tab}</h4>}
        <p className="mb-5 max-w-[60ch]">{reading.note}</p>
        <figure className="bg-nevoa rounded-md">
          <pre
            key={reading.id}
            tabIndex={0}
            aria-label={`Trecho de ${excerpt.file}`}
            className="code-scroll overflow-x-auto py-5 font-mono text-[0.72rem] sm:text-[0.78rem] leading-[1.75]"
          >
            <code className="block w-max min-w-full">
              {excerpt.lines.map((line, index) => (
                <span key={index} className={`code-line ${excerpt.marked.includes(index) ? "is-marked" : ""}`}>
                  <span className="code-number" aria-hidden="true">{excerpt.start + index}</span>
                  <span className="code-text">{paint(line)}{"\n"}</span>
                </span>
              ))}
            </code>
          </pre>
          <figcaption className="px-5 pb-4 text-sm">
            <a href={excerpt.url} target="_blank" rel="noopener noreferrer" className="link break-all">
              Abrir {excerpt.file} no GitHub
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  );
};

export default CodeReader;
