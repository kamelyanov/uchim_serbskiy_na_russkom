import type { ReactNode } from 'react';
import { Fragment } from 'react';

// Лёгкий рендерер разметки правил грамматики: абзацы, списки (- и 1.),
// таблицы (| a | b |) и инлайн-выделение **жирный** / *курсив*.

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter((p) => p.length > 0);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={i} className="font-semibold text-foreground">{p.slice(2, -2)}</strong>;
    }
    if (p.startsWith('*') && p.endsWith('*')) {
      return <em key={i} className="font-medium not-italic text-[hsl(var(--primary))]">{p.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{p}</Fragment>;
  });
}

function Table({ rows }: { rows: string[] }) {
  const cells = rows
    .filter((r) => !/^\|[\s:\-|]+\|$/.test(r.trim()))
    .map((r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
  if (cells.length === 0) return null;
  const [head, ...body] = cells;
  return (
    <div className="mb-3 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {head.map((c, i) => (
              <th
                key={i}
                className="border border-border bg-secondary px-3 py-1.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground first:rounded-l-lg last:rounded-r-lg"
              >
                {renderInline(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className="border border-border bg-card px-3 py-1.5 font-serifbian first:font-medium first:text-muted-foreground"
                >
                  {renderInline(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RuleText({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let table: string[] = [];
  let para: string[] = [];

  const flushList = () => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    blocks.push(
      <Tag key={`l${blocks.length}`} className="mb-3 space-y-1.5 pl-1 text-sm leading-relaxed">
        {list.items.map((it, i) => (
          <li key={i} className="flex gap-2">
            {!list!.ordered && <span className="mt-[2px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />}
            <span>{renderInline(it)}</span>
          </li>
        ))}
      </Tag>
    );
    list = null;
  };
  const flushTable = () => {
    if (table.length === 0) return;
    blocks.push(<Table key={`t${blocks.length}`} rows={table} />);
    table = [];
  };
  const flushPara = () => {
    if (para.length === 0) return;
    blocks.push(
      <p key={`p${blocks.length}`} className="mb-3 text-sm leading-relaxed last:mb-0">
        {renderInline(para.join(' '))}
      </p>
    );
    para = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line.includes('|') && line.startsWith('|')) {
      flushPara();
      flushList();
      table.push(line);
      continue;
    }
    flushTable();
    const bullet = line.match(/^[-•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      flushPara();
      const ordered = numbered !== null;
      const content = (bullet ?? numbered)![1];
      if (!list || list.ordered !== ordered) {
        flushList();
        list = { ordered, items: [] };
      }
      list.items.push(content);
      continue;
    }
    if (line === '') {
      flushPara();
      flushList();
      continue;
    }
    para.push(line);
  }
  flushPara();
  flushList();
  flushTable();

  return <div>{blocks}</div>;
}
