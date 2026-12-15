"use client";

import { startTransition, useEffect, useState } from "react";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function formatJakartaTime(date: Date) {
  const parts = timeFormatter.formatToParts(date);
  const hour = parts.find((part) => part.type === "hour")?.value ?? "00";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  return `${hour}:${minute} WIB`;
}

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const next = formatJakartaTime(new Date());
      startTransition(() => setTime(next));
    };

    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <time
      suppressHydrationWarning
      className="tabular-nums"
      aria-label={
        time ? `Local time in Indonesia: ${time}` : "Local time in Indonesia"
      }
    >
      {time ?? "--:-- WIB"}
    </time>
  );
}
