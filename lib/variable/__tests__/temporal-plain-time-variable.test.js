// import { Temporal } from '@js-temporal/polyfill'
import TemporalPlainTimeVariable from '../temporal-plain-time-variable'

describe('archetypes.rules.TemporalPlainTimeVariable', () => {
  describe('represents a Temporal.PlainTime', () => {
    describe('with a constructor that accepts the parameter', () => {
      let variable = new TemporalPlainTimeVariable('plain-time-example')
      it('name: string', () => {
        expect(variable.name).toBe('plain-time-example')
      })
      it('value: Temporal.PlainTime | undefined', () => {
        console.log(`variable.value = ${variable.value}`)
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainTime')
        variable = new TemporalPlainTimeVariable('all-params-example', {
          hour: 23,
          minute: 11,
          second: 26
        })
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainTime')
        variable = new TemporalPlainTimeVariable('no-params-example')
        expect(variable).toBeDefined()
        expect(variable.value).toBeDefined()
      })
      describe('with properties', () => {
        const name = 'lunar-monolith-discovery-time'
        const variable = new TemporalPlainTimeVariable(name, {
          hour: 20,
          minute: 2,
          second: 12
        })
        it('name: string', () => {
          expect(variable.name).toBe(name)
        })
        it('value: Temporal.PlainTime', () => {
          expect(variable.value[Symbol.toStringTag]).toBe('Temporal.PlainTime')
        })
        it('type: string', () => {
          expect(variable?.type).toBe(
            'archetypes.rules.TemporalPlainTimeVariable'
          )
        })
      })
      describe('with the (overridden) instance methods', () => {
        describe('after(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainTime occurs after another TemporalPlainTimeVariable", () => {
            const birthday = new TemporalPlainTimeVariable('birthday', {
              hour: 20,
              minute: 1,
              second: 1
            })
            const today = new TemporalPlainTimeVariable('today', {
              hour: 23,
              minute: 11,
              second: 27
            })
            const p = today.after(birthday)
            expect(p.value).toBe(true)
            expect(p.name).toBe('(today AFTER birthday)')
            expect(birthday.after(today).value).toBe(false)
          })
        })
        describe('before(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainTime occurs before another TemporalPlainTimeVariable", () => {
            const birthday = new TemporalPlainTimeVariable('birthday', {
              hour: 20,
              minute: 1,
              second: 1
            })
            const today = new TemporalPlainTimeVariable('today', {
              hour: 23,
              minute: 11,
              second: 27
            })
            const p = today.before(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today BEFORE birthday)')
            expect(birthday.before(today).value).toBe(true)
          })
        })
        describe('equalTo(variable) & eq(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainTime occurs at the same time & time as another TemporalPlainTimeVariable", () => {
            const birthday = new TemporalPlainTimeVariable('birthday', {
              hour: 20,
              minute: 1,
              second: 1
            })
            const today = new TemporalPlainTimeVariable('today', {
              hour: 23,
              minute: 11,
              second: 27
            })
            const p = today.equalTo(birthday)
            expect(p.value).toBe(false)
            expect(p.name).toBe('(today === birthday)')
            expect(today.equalTo(today).value).toBe(true)
            expect(today.eq(today).value).toBe(true)
          })
        })
        describe('notEqualTo(variable) & neq(variable)', () => {
          it("returns a Proposition declaring whether the caller's PlainTime does NOT occur at the SAME time & time as another TemporalPlainTimeVariable", () => {
            const birthday = new TemporalPlainTimeVariable('birthday', {
              hour: 20,
              minute: 1,
              second: 1
            })
            const today = new TemporalPlainTimeVariable('today', {
              hour: 23,
              minute: 11,
              second: 27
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
          const variable =
            TemporalPlainTimeVariable.createNullObject('null-plain-time')
          expect(variable.name).toBe('null-plain-time')
          expect(variable.value).toBe(null)
        })
      })
    })
  })
})
