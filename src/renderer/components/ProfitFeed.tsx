import { useEffect, useState } from "react";

interface Snapshot {
  league: string;
  checked: string;
  unit: string;
  rows: {name: string; cost: number; margin: number}[];
  materials: {name: string; inputs: string[]; cost: number | null}[];
}
declare global { interface Window { profitFeed?: {latest(): Promise<Snapshot>} } }

export function ProfitFeed() {
  const [data, setData] = useState<Snapshot>();
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (!window.profitFeed) throw Error();
        const next = await window.profitFeed.latest();
        if (active) { setData(next); setError(""); }
      } catch {
        if (active) setError("Feed unavailable. Open the desktop app with GitHub CLI signed in to an account with repository access, and check that the scanner has published a snapshot.");
      }
    }
    void load();
    const timer = setInterval(load, 60 * 60 * 1000);
    return () => { active = false; clearInterval(timer); };
  }, [refresh]);
  return <section><h2>Profit watch</h2><button onClick={() => setRefresh(v => v + 1)}>Refresh snapshot</button>
    {error && <p role="status">{error}</p>}{!data && !error && <p>Loading prices…</p>}
    {data && <><p>{data.league} · {new Date(data.checked).toLocaleString()} · poe.ninja</p>
      <h3>Currency conversions</h3><p>Estimated gross margins before spread and gold fees, in {data.unit}.</p>
      <ul>{data.rows.map(row => <li key={row.name}>{row.name}: {row.margin.toPrecision(3)}</li>)}</ul>
      <h3>Craft materials</h3><p>Selected inputs per attempt. Base, retries and sale value are excluded.</p>
      <ul>{data.materials.map(row => <li key={row.name}>{row.name}: {row.cost === null ? "Missing price" : row.cost.toPrecision(3) + " " + data.unit}<br/>{row.inputs.join(", ")}</li>)}</ul>
    </>}
  </section>;
}
