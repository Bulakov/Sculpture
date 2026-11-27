import { useEffect, useState } from "react";
import { neon } from "./neon";
 
export default function NeonRestList({ table = "sculptures" }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    neon
      .from(table)
      .select("*")
      .limit(20)
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setRows(data);
      });
  }, [table]);
 
  if (error) return <p style={{ color: "crimson" }}>Error: {error}</p>;
  return (
    <ul>
      {rows.map((r) => (
        <li key={r.id}>
          {r.title} - {r.artist} ({r.year})
        </li>
      ))}
    </ul>
  );
}
