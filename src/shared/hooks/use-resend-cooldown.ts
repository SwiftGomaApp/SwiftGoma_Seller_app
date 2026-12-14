import { useEffect, useState } from "react";

export function useResendCooldown(active: boolean, seconds: number) {
  const [cooldown, setCooldown] = useState(seconds);
  const [wasActive, setWasActive] = useState(active);

  if (active !== wasActive) {
    setWasActive(active);
    if (active) setCooldown(seconds);
  }

  useEffect(() => {
    if (!active || cooldown <= 0) return;
    const id = setInterval(() => setCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active, cooldown]);

  return [cooldown, () => setCooldown(seconds)] as const;
}
