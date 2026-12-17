import { useEffect, useState } from 'react'
import { fetchSpeed } from './api'

const POLL_MS = 20_000
/** A speed older than this is not shown any more. */
const MAX_AGE_MS = 90_000

/**
 * Live speed of a train (km/h), polled only while a screen that shows it is open. Null while unknown.
 * `number` empty: nothing is fetched.
 */
export function useSpeed(number: string): number | null {
  const [speed, setSpeed] = useState<{ value: number; time: number } | null>(null)
  useEffect(() => {
    setSpeed(null)
    if (!number) return
    const ctrl = new AbortController()
    let timer = 0
    const load = async () => {
      try {
        const v = await fetchSpeed(number, ctrl.signal)
        setSpeed(v === null ? null : { value: v, time: Date.now() })
      } catch {
        /* keep the last value until it is too old */
      }
      if (!ctrl.signal.aborted) timer = window.setTimeout(load, POLL_MS)
    }
    load()
    return () => {
      ctrl.abort()
      clearTimeout(timer)
    }
  }, [number])
  return speed && Date.now() - speed.time < MAX_AGE_MS ? Math.round(speed.value) : null
}
