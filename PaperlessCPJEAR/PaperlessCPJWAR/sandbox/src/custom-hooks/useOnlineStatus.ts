import { useState } from "react";
import useEventListener from "./useEventListener";

export default function useOnlineStatus() {
  const [online, setOnline] = useState<Boolean>(navigator.onLine);

  useEventListener("online", () => setOnline(navigator.onLine));
  useEventListener("offline", () => setOnline(navigator.onLine));

  return online;
}