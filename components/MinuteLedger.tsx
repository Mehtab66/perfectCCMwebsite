// One patient's November, the way CCM is actually counted: minutes from each contact add up
// inside the calendar month, and the running total crosses the 20-minute line for 99490.
// Built in HTML and SVG so it stays sharp, loads with the page and reads correctly to screen readers.

const days = 30;
const maxMinutes = 45;
const entries = [
  { day: 4, what: "Phone call with patient", who: "Maria L., RN", min: 12 },
  { day: 11, what: "Medication reconciliation", who: "Maria L., RN", min: 9 },
  { day: 19, what: "Care plan update", who: "Maria L., RN", min: 6 },
];
const total = entries.reduce((sum, entry) => sum + entry.min, 0);

const x = (day: number) => ((day - 0.5) / days) * 100; // centre of a day column, in %
const y = (minutes: number) => 100 - (minutes / maxMinutes) * 100; // in %

// Running total as a step line across the month (SVG units: x 0–300, y 0–100).
function stepPath() {
  let running = 0;
  let d = `M0 ${y(0)}`;
  for (const entry of entries) {
    d += ` H${x(entry.day) * 3}`;
    running += entry.min;
    d += ` V${y(running)}`;
  }
  return `${d} H300`;
}

let reachedOn = 0;
{
  let running = 0;
  for (const entry of entries) {
    running += entry.min;
    if (!reachedOn && running >= 20) reachedOn = entry.day;
  }
}
const atReach = entries.filter((entry) => entry.day <= reachedOn).reduce((sum, entry) => sum + entry.min, 0);

export function MinuteLedger() {
  return (
    <figure
      className="rounded-[14px] border border-line-strong bg-white"
      aria-label={`Example: ${total} qualifying minutes logged for one patient in November. The 20-minute threshold for CPT 99490 was reached on November ${reachedOn}.`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-4 sm:px-7">
        <p className="text-[16px]">
          <span className="font-bold text-ink">Elena Vasquez</span>
          <span className="ml-3 text-muted">Type 2 diabetes, hypertension</span>
        </p>
        <p className="text-[15px] font-semibold text-body">November 2026</p>
      </div>

      {/* Chart */}
      <div className="px-5 pt-8 sm:px-7" aria-hidden="true">
        <div className="relative ml-0 h-[210px] sm:ml-36">
          {/* Threshold rules */}
          {[
            { m: 20, label: "99490", note: "20 min" },
            { m: 40, label: "+99439", note: "40 min" },
          ].map((rule) => (
            <div key={rule.m} className="absolute inset-x-0 border-t border-dashed border-faint/60" style={{ top: `${y(rule.m)}%` }}>
              <span className="absolute -top-[11px] right-0 bg-white pl-2 text-[12.5px] text-muted sm:-left-36 sm:right-auto sm:w-32 sm:pl-0 sm:pr-2 sm:text-right">
                <b className="code text-[13px]">{rule.label}</b> {rule.note}
              </span>
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 border-t border-line-strong" />

          {/* Minutes logged on each contact */}
          {entries.map((entry) => (
            <div key={entry.day} className="absolute bottom-0 w-[2.2%] min-w-[7px] -translate-x-1/2 rounded-t-[3px] bg-teal-200" style={{ left: `${x(entry.day)}%`, height: `${(entry.min / maxMinutes) * 100}%` }}>
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[12px] font-semibold tabular-nums text-teal-darker">{entry.min}</span>
            </div>
          ))}

          {/* Running total */}
          <svg className="reveal absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 300 100" preserveAspectRatio="none">
            <path d={stepPath()} fill="none" stroke="#0A3D62" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
          <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-teal ring-2 ring-teal" style={{ left: `${x(reachedOn)}%`, top: `${y(atReach)}%` }} />
          <span className="absolute hidden -translate-y-full pb-3 pl-1 text-[13px] leading-tight text-ink sm:block" style={{ left: `${x(reachedOn)}%`, top: `${y(atReach)}%` }}>
            <b>Nov {reachedOn}</b>: {atReach} min, 99490 reached
          </span>
          <span className="absolute right-0 -translate-y-full pb-2 text-[13px] font-bold tabular-nums text-navy" style={{ top: `${y(total)}%` }}>{total} min</span>
        </div>

        {/* Day numbers */}
        <div className="relative ml-0 h-8 text-[11.5px] tabular-nums text-faint sm:ml-36">
          {Array.from({ length: days }, (_, i) => i + 1).map((day) => {
            const marked = entries.some((entry) => entry.day === day);
            const show = marked || day === 1 || day === days;
            return (
              <span
                key={day}
                className={`absolute top-2 -translate-x-1/2 ${marked ? "font-bold text-ink" : ""} ${show ? "" : "hidden md:inline"}`}
                style={{ left: `${x(day)}%` }}
              >
                {day}
              </span>
            );
          })}
        </div>
      </div>

      {/* The log behind the chart */}
      <table className="w-full border-t border-line text-left text-[15px]">
        <caption className="sr-only">Time logged for Elena Vasquez in November 2026</caption>
        <thead className="sr-only">
          <tr><th scope="col">Date</th><th scope="col">Activity</th><th scope="col">Staff</th><th scope="col">Minutes</th></tr>
        </thead>
        <tbody className="divide-y divide-line">
          {entries.map((entry) => (
            <tr key={entry.day}>
              <td className="w-20 py-3 pl-5 tabular-nums text-muted sm:w-28 sm:pl-7">Nov {entry.day}</td>
              <td className="py-3 pr-3 font-semibold text-ink">{entry.what}</td>
              <td className="hidden py-3 text-muted sm:table-cell">{entry.who}</td>
              <td className="whitespace-nowrap py-3 pr-5 text-right tabular-nums text-ink sm:pr-7">{entry.min} min</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line-strong bg-mist-50">
            <td className="py-3.5 pl-5 text-muted sm:pl-7">Dec 1</td>
            <td className="py-3.5 pr-3 font-semibold text-ink" colSpan={2}>Month closed. Suggested for billing review: <span className="code">99490</span></td>
            <td className="whitespace-nowrap py-3.5 pr-5 text-right font-bold tabular-nums text-navy sm:pr-7">{total} min</td>
          </tr>
        </tfoot>
      </table>
      <figcaption className="sr-only">Example patient month in Perfect CCM. Names are fictional.</figcaption>
    </figure>
  );
}
