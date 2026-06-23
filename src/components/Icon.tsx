import type { ReactNode } from "react";

export function Icon({ name, className = "", size = 24 }: { name: string; className?: string; size?: number }) {
  const s = { width: size, height: size, fill: "currentColor" };

  const icons: Record<string, ReactNode> = {
    arrow_forward: (
      <svg viewBox="0 0 24 24" {...s}><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
    ),
    monitoring: (
      <svg viewBox="0 0 24 24" {...s}><path d="M3 13h2v8H3v-8zm4-6h2v14H7V7zm4-2h2v16h-2V5zm4 6h2v10h-2V11zm4-4h2v14h-2V7z"/></svg>
    ),
    chat_bubble: (
      <svg viewBox="0 0 24 24" {...s}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
    ),
    task_alt: (
      <svg viewBox="0 0 24 24" {...s}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" {...s}><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 15c-3.87-1.04-6-4.69-6-7.91V6.5l6-2.5 6 2.5v2.59c0 3.22-2.13 6.87-6 7.91z"/></svg>
    ),
    rocket_launch: (
      <svg viewBox="0 0 24 24" {...s}><path d="M9.19 6.35c-2.04 2.29-3.44 5.16-3.88 8.23L2 18l2.42-3.31c.87.16 1.76.31 2.65.31 3.07 0 5.94-1.17 8.23-3.88l-6.11-4.77zM14.47 3.12l-2.35.7 2.2 1.72-1.72 2.2.7-2.35 2.05 1.12-1.12-2.05 2.35-.7-1.72-2.2 1.72-2.2-.7 2.35-2.05-1.12 1.12 2.05-2.35.7zM20.88 9.53l-1.12-2.05-2.35.7 1.72 2.2-1.72 2.2.7-2.35 2.05 1.12zM12 22s-2-2-2-4c0-1.1.9-2 2-2s2 .9 2 2c0 2-2 4-2 4z"/></svg>
    ),
    payments: (
      <svg viewBox="0 0 24 24" {...s}><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
    ),
    devices: (
      <svg viewBox="0 0 24 24" {...s}><path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"/></svg>
    ),
    send: (
      <svg viewBox="0 0 24 24" {...s}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
    ),
    analytics: (
      <svg viewBox="0 0 24 24" {...s}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-5h2v5zm4 0h-2V7h2v10zm4 0h-2v-3h2v3z"/></svg>
    ),
    check_circle: (
      <svg viewBox="0 0 24 24" {...s}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
    ),
    add: (
      <svg viewBox="0 0 24 24" {...s}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
    ),
    close: (
      <svg viewBox="0 0 24 24" {...s}><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
    ),
    menu: (
      <svg viewBox="0 0 24 24" {...s}><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    ),
    smart_toy: (
      <svg viewBox="0 0 24 24" {...s}><path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.66 0-3 1.34-3 3s1.34 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.66 0 3-1.34 3-3s-1.34-3-3-3zm-2 10H6V7h12v12zm-9-6c-.83 0-1.5-.67-1.5-1.5S8.17 10 9 10s1.5.67 1.5 1.5S9.83 13 9 13zm7.5-1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zM8 15h8v2H8v-2z"/></svg>
    ),
  };

  return (
    <span className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {icons[name] || <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="10"/></svg>}
    </span>
  );
}
