import { useEffect, useState } from "react";

/** Typed item level (1–100). Keeps what you type, applies it when it's a valid number. */
export function LevelInput({ id, value, onChange }: { id: string; value: number; onChange: (n: number) => void }) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  return (
    <input
      id={id}
      className="level-input"
      type="number"
      inputMode="numeric"
      min={1}
      max={100}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const n = Number(e.target.value);
        if (Number.isInteger(n) && n >= 1 && n <= 100) onChange(n);
      }}
      onBlur={() => setText(String(value))}
    />
  );
}
