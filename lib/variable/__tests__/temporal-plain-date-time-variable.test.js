// import { Temporal } from '@js-temporal/polyfill'
import TemporalPlainDateTimeVariable from '../temporal-plain-date-time-variable'

describe('archetypes.rules.TemporalPlainDateTimeVariable', () => {
  describe('represents a Temporal.PlainDateTime', () => {
    describe('with a constructor that accepts the parameter', () => {
      let variable = new TemporalPlainDateTimeVariable(
        'plain-date-time-example'
      )
      it('name: string', () => {
        expect(variable.name).toBe('plain-date-time-example')
      })
      it('value: Temporal.PlainDateTime | undefined', () => {
        expect(variable.value[Symbol.toStringTag]).toBe(
          'Temporal.PlainDateTime'
        )
        variable = new TemporalPlainDateTimeVariable('all-params-example', {
          year: 2026,
          month: 11,
          day: 26,
          hour: 8,
          minute: 10,
          second: 30,
          millisecond: 500,
          nanosecond: 0,
          calendar: 'buddhist'
        })
        expect(variable.value[Symbol.toStringTag]).toBe(
          'Temporal.PlainDateTime'
        )
        variable = new TemporalPlainDateTimeVariable('no-params-example')
        expect(variable).toBeDefined()
        expect(variable.value).toBeDefined()
      })
      describe('with properties', () => {
        const instant = new Date().toTemporalInstant()
        const name = 'plain-date-time-example'
        const variable = new TemporalPlainDateTimeVariable(name, instant)
        it('name: string', () => {
          expect(variable.name).toBe(name)
        })
        it('value: TemporalInstant', () => {
          expect(variable.value[Symbol.toStringTag]).toBe(
            'Temporal.PlainDateTime'
          )
        })
        it('type: string', () => {
          expect(variable?.type).toBe(
            'archetypes.rules.TemporalPlainDateTimeVariable'
          )
        })
      })
      describe('with the (overridden) instance methods', () => {
        describe('after(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs after another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.after(birthday)
            expect(p.value).toBe(true)
            expect(p.name).toBe('(today AFTER birthday)')
            expect(birthday.after(today).value).toBe(false)
          })
        })
        describe('before(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs before another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.before(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today BEFORE birthday)')
            expect(birthday.before(today).value).toBe(true)
          })
        })
        describe('equalTo(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs at the same date & time as another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.equalTo(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today === birthday)')
            expect(today.equalTo(today).value).toBe(true)
            expect(today.eq(today).value).toBe(true)
          })
        })
        describe('greaterThan(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs AFTER another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.greaterThan(birthday)
            expect(p.value).toBe(true)
            expect(p.name).toBe('(today > birthday)')
            expect(birthday.greaterThan(today).value).toBe(false)
            expect(today.gt(birthday).value).toBe(true)
          })
        })
        describe('greaterThanOrEqualTo(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs AFTER or at the SAME date & time as another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.greaterThanOrEqualTo(birthday)
            expect(p.value).toBe(true)
            expect(p.name).toBe('(today ≥ birthday)')
            expect(birthday.greaterThanOrEqualTo(today).value).toBe(false)
            expect(today.gte(today).value).toBe(true)
          })
        })
        describe('lessThan(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs BEFORE another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.lessThan(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today < birthday)')
            expect(birthday.lessThan(today).value).toBe(true)
            expect(birthday.lt(today).value).toBe(true)
          })
        })
        describe('lessThanOrEqualTo(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime occurs BEFORE or at the SAME date & time as another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.lessThanOrEqualTo(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today ⩽ birthday)')
            expect(birthday.lessThanOrEqualTo(today).value).toBe(true)
            expect(today.lte(today).value).toBe(true)
          })
        })
        describe('notEqualTo(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDateTime does NOT occur at the SAME date & time as another TemporalPlainDateTimeVariable", () => {
            const birthday = new TemporalPlainDateTimeVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateTimeVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.notEqualTo(birthday)
            expect(p.value).toBe(true)
            expect(p.name).toBe('(today ≠ birthday)')
            expect(birthday.notEqualTo(today).value).toBe(true)
            expect(today.notEqualTo(today).value).toBe(false)
            expect(today.neq(today).value).toBe(false)
          })
        })
      })
      describe('with the static method', () => {
        it('createNullObject(name: string, epochNanoseconds: bigint)', () => {
          const variable = TemporalPlainDateTimeVariable.createNullObject(
            'null-plain-date-time'
          )
          expect(variable.name).toBe('null-plain-date-time')
          expect(variable.value).toBe(null)
        })
      })
    })
  })
})
