"use client";

import { useSyncExternalStore } from "react";

// Hora atual com resolução de minuto. No servidor (e durante a hidratação)
// devolve `null`, então o HTML pré-renderizado nunca depende do relógio.

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => Math.floor(Date.now() / 60_000);
const getServerSnapshot = () => null;

export function useNow(): Date | null {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return minute === null ? null : new Date(minute * 60_000);
}
