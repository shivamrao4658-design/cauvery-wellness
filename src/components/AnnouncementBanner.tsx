import { useState } from "react";
import { useLiveSite } from "../context/LiveSiteContext";

export function AnnouncementBanner() {
  const { settings } = useLiveSite();
  const [dismissed, setDismissed] = useState(false);

  if (!settings || !settings.announcementEnabled || !settings.announcementText || dismissed) {
    return null;
  }

  const inner = <span className="text-xs font-medium sm:text-sm">{settings.announcementText}</span>;

  return (
    <div
      className="relative z-40 flex items-center justify-center px-9 py-2 text-center"
      style={{
        backgroundColor: settings.announcementBg || "#065f46",
        color: settings.announcementTextColor || "#ffffff",
      }}
    >
      {settings.announcementLink ? (
        <a href={settings.announcementLink} className="underline-offset-2 hover:underline">
          {inner}
        </a>
      ) : (
        inner
      )}
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 rounded p-1 opacity-80 hover:opacity-100"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>
    </div>
  );
}
