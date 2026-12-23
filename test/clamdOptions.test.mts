import { clamdOptions } from '@lib/clam/clamdOptions.mjs'
import { describe, expect, it } from 'vitest'

describe('clamdOptions', () => {
  it('leaves koa-utils its own socket when none is named', () => {
    expect(clamdOptions(undefined)).toBeUndefined()
    expect(clamdOptions('')).toBeUndefined()
  })

  it('moves the socket and keeps the other defaults of koa-utils', () => {
    expect(clamdOptions('/run/ci/clamd.ctl')).toStrictEqual({
      clamdscan: { socket: '/run/ci/clamd.ctl', timeout: 60_000, multiscan: true, localFallback: false }
    })
  })
})
