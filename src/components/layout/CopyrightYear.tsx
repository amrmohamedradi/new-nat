"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => String(new Date().getFullYear());
const buildYear = () => process.env.BUILD_YEAR;

export function CopyrightYear() {
  return useSyncExternalStore(subscribe, currentYear, buildYear);
}
