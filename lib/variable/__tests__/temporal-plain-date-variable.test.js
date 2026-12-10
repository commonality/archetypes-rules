// import { Temporal } from '@js-temporal/polyfill'
import TemporalPlainDateVariable from '../temporal-plain-date-variable'

describe('archetypes.rules.TemporalPlainDateVariable', () => {
  describe('represents a Temporal.PlainDate', () => {
    describe('with a constructor that accepts the parameter', () => {
      let variable = new TemporalPlainDateVariable('plain-date-example')
      it('name: string', () => {
        expect(variable.name).toBe('plain-date-example')
      })
      it('value: Temporal.PlainDate | undefined', () => {
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainDate')
        variable = new TemporalPlainDateVariable('all-params-example', {
          year: 2026,
          month: 11,
          day: 26,
          calendar: 'buddhist'
        })
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainDate')
        variable = new TemporalPlainDateVariable('no-params-example')
        expect(variable).toBeDefined()
        expect(variable.value).toBeDefined()
      })
      describe('with properties', () => {
        const name = 'lunar-monolith-discovery-date'
        const variable = new TemporalPlainDateVariable(name, {
          year: 2001,
          month: 2,
          day: 12
        })
        it('name: string', () => {
          expect(variable.name).toBe(name)
        })
        it('value: TemporalInstant', () => {
          expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainDate')
        })
        it('type: string', () => {
          expect(variable?.type).toBe(
            'archetypes.rules.TemporalPlainDateVariable'
          )
        })
      })
      describe('with the (overridden) instance methods', () => {
        describe('after(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDate occurs after another TemporalPlainDateVariable", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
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
          it("returns a Proposition declaring whether the caller's PlainDate occurs before another TemporalPlainDateVariable", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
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
        describe('equalTo(variable) & eq(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDate occurs at the same date & time as another TemporalPlainDateVariable", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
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
        describe('notEqualTo(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainDate does NOT occur at the SAME date & time as another TemporalPlainDateVariable", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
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
        describe('greaterThanOrEqualTo(variable) & gte(variable)', () => {
          it("checks whether the current `TemporalPlainDateVariable`'s value occurs _after_ or on the same date as another `TemporalPlainDateVariable`'s value", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.greaterThanOrEqualTo(birthday)
            expect(p.value).toBe(true)
            expect(birthday.gte(today).value).toBe(false)
            const anniversary = new TemporalPlainDateVariable('anniversary', {
              year: 2026,
              month: 11,
              day: 27
            })
            expect(anniversary.greaterThanOrEqualTo(today).value).toBe(true)
            expect(today.gte(anniversary).value).toBe(true)
          })
        })
        describe('greaterThan(variable) & gt(variable)', () => {
          it("checks whether the current `TemporalPlainDateVariable`'s value occurs _after_ another `TemporalPlainDateVariable`'s value", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.greaterThan(birthday)
            expect(p.value).toBe(true)
            expect(birthday.gt(today).value).toBe(false)
          })
        })
        describe('lessThanOrEqualTo(variable) & lte(variable)', () => {
          it("checks whether the current `TemporalPlainDateVariable`'s value occurs _before_ or on the same date as another `TemporalPlainDateVariable`'s value", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            expect(today.lessThanOrEqualTo(birthday).value).toBe(false)
            expect(birthday.lte(today).value).toBe(true)
            const anniversary = new TemporalPlainDateVariable('anniversary', {
              year: 2026,
              month: 11,
              day: 27
            })
            expect(anniversary.lessThanOrEqualTo(today).value).toBe(true)
            expect(today.lte(anniversary).value).toBe(true)
          })
        })
        describe('lessThan(variable) & lt(variable)', () => {
          it("checks whether the current `TemporalPlainDateVariable`'s value occurs _before_ another `TemporalPlainDateVariable`'s value", () => {
            const birthday = new TemporalPlainDateVariable('birthday', {
              year: 2000,
              month: 1,
              day: 1
            })
            const today = new TemporalPlainDateVariable('today', {
              year: 2026,
              month: 11,
              day: 27
            })
            const p = today.lessThan(birthday)
            expect(p.value).toBe(false)
            expect(birthday.lt(today).value).toBe(true)
          })
        })
      })
      describe('with the static method', () => {
        it('createNullObject(name: string, epochNanoseconds: bigint)', () => {
          const variable =
            TemporalPlainDateVariable.createNullObject('null-plain-date')
          expect(variable.name).toBe('null-plain-date')
          expect(variable.value).toBe(null)
        })
      })
    })
  })
})
