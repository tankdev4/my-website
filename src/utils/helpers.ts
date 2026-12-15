import { useEffect, useState } from "react";

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function formatIst(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function useIstClock(): string {
  const [time, setTime] = useState<string>(() => formatIst());
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatIst()), 30000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function triggerResumePrint(): void {
  const prev = document.title;
  document.title = "Devang Tank — Product & UI-UX Designer Resume";
  let done = false;
  const restore = () => {
    if (done) return;
    done = true;
    document.title = prev;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
  window.setTimeout(restore, 2500);
}
