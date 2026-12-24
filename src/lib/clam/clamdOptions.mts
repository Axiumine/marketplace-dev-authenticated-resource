/**
 * Options for `initClamScan()`: none by default, so the daemon is reached on koa-utils' own socket,
 * `/var/run/clamav/clamd.ctl`. `CLAMD_SOCKET` names another one: CI runs its own `clamd` in a container, because a runner
 * has no daemon of its own (`.github/tools/ci-datastores.sh`).
 *
 * ⚠️ `initClamScan()` merges one level deep, so `clamdscan` replaces koa-utils' whole block: its other three defaults travel
 * with the path.
 */
export function clamdOptions(socket: string | undefined) {
  return socket ? { clamdscan: { socket, timeout: 60_000, multiscan: true, localFallback: false } } : undefined
}
