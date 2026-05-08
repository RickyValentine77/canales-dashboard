import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Upload, Trophy, Target, DollarSign, Users } from "lucide-react";
import "./style.css";

const initialReps = [
  { name: "Monica", code: "103", position: "PART TIME", goal: 30000, sales: 0 },
  { name: "Rick", code: "148", position: "PART TIME", goal: 30000, sales: 0 },
  { name: "Sandra", code: "181", position: "PART TIME", goal: 30000, sales: 0 },
  { name: "Joseph", code: "215", position: "PART TIME", goal: 30000, sales: 0 },
  { name: "Steph", code: "225", position: "PART TIME", goal: 30000, sales: 0 },
  { name: "Uriel", code: "289", position: "PART TIME", goal: 55000, sales: 0 },
  { name: "Laura", code: "371", position: "FULL TIME", goal: 50000, sales: 0 },
  { name: "Miriam", code: "456", position: "PART TIME", goal: 30000, sales: 0 },
];

const STORE_GOAL = 465000;

function money(n) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function App() {
  const [reps, setReps] = useState(initialReps);
  const [uploads, setUploads] = useState([]);
  const [selectedRep, setSelectedRep] = useState("148");
  const [amount, setAmount] = useState("5883.39");
  const [fileName, setFileName] = useState("");

  const totalSales = useMemo(() => reps.reduce((sum, r) => sum + r.sales, 0), [reps]);
  const missing = Math.max(STORE_GOAL - totalSales, 0);
  const percent = Math.min((totalSales / STORE_GOAL) * 100, 100);
  const bestRep = [...reps].sort((a, b) => b.sales - a.sales)[0];

  const addSale = () => {
    const value = Number(String(amount).replace(/[$,]/g, ""));
    if (!selectedRep || Number.isNaN(value)) return;

    const rep = reps.find((r) => r.code === selectedRep);

    setReps((current) =>
      current.map((r) => (r.code === selectedRep ? { ...r, sales: r.sales + value } : r))
    );

    setUploads((current) => [
      {
        date: new Date().toLocaleString(),
        rep: `${rep.name} ${rep.code}`,
        amount: value,
        screenshot: fileName || "Screenshot uploaded",
      },
      ...current,
    ]);

    setAmount("");
    setFileName("");
  };

  return (
    <main>
      <section className="hero">
        <p>Canales Furniture</p>
        <h1>Store Goal Dashboard</h1>
        <span>Upload each sales screenshot, confirm the total, and the store goal updates.</span>
      </section>

      <section className="cards">
        <div className="card"><Target /><p>Store Goal</p><h2>{money(STORE_GOAL)}</h2></div>
        <div className="card"><DollarSign /><p>Monthly Total</p><h2 className="green">{money(totalSales)}</h2></div>
        <div className="card"><Users /><p>Missing</p><h2 className="red">{money(missing)}</h2></div>
        <div className="card"><Trophy /><p>Best Sales Rep</p><h2>{bestRep.name} {bestRep.code}</h2></div>
      </section>

      <section className="panel">
        <div className="progress-top">
          <strong>Store Goal Progress</strong>
          <strong>{percent.toFixed(1)}%</strong>
        </div>
        <div className="bar"><div style={{ width: `${percent}%` }} /></div>
      </section>

      <section className="panel">
        <h2>Upload Sales Screenshot</h2>
        <div className="form-grid">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
          />
          <select value={selectedRep} onChange={(e) => setSelectedRep(e.target.value)}>
            {reps.map((r) => <option key={r.code} value={r.code}>{r.name} {r.code}</option>)}
          </select>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Screenshot total, ex: 5883.39"
          />
          <button onClick={addSale}><Upload size={18}/> Confirm Total</button>
        </div>
        <small>For now, you upload the screenshot and type/confirm the total. Later, OCR can be added to read screenshots automatically.</small>
      </section>

      <section className="panel table-wrap">
        <h2>Rep Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Rank</th><th>Rep</th><th>Position</th><th>Sales Goal</th><th>This Month</th><th>Goal %</th>
            </tr>
          </thead>
          <tbody>
            {[...reps].sort((a,b)=>b.sales-a.sales).map((r, i) => (
              <tr key={r.code} className={r.sales >= r.goal ? "complete" : ""}>
                <td>{i + 1}</td>
                <td><b>{r.name} {r.code}</b></td>
                <td>{r.position}</td>
                <td>{money(r.goal)}</td>
                <td>{money(r.sales)}</td>
                <td>{Math.min((r.sales / r.goal) * 100, 100).toFixed(0)}%</td>
              </tr>
            ))}
            <tr className="team">
              <td colSpan="4"><b>TEAM TOTAL</b></td>
              <td><b>{money(totalSales)}</b></td>
              <td><b>{percent.toFixed(0)}%</b></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Upload History</h2>
        {uploads.length === 0 ? (
          <p className="muted">No screenshots confirmed yet.</p>
        ) : (
          uploads.map((u, i) => (
            <div className="history" key={i}>
              <span>{u.date} — {u.rep} — {u.screenshot}</span>
              <b>{money(u.amount)}</b>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
