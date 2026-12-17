import { useEffect, useState } from "react";

export function useKathmanduClock(timeZone = "Asia/Kathmandu"): string {
  const formatNow = () =>
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).format(new Date());

  const [time, setTime] = useState<string>(formatNow);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatNow()), 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return `${time} NPT`;
}
