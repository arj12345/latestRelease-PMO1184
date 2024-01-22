import { useLayoutEffect } from "react"

export default function useEffectOnce(cb: React.EffectCallback) {
  useLayoutEffect(cb, []);
}