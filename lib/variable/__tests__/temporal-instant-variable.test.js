import { Temporal } from '@js-temporal/polyfill'
import ow from 'ow'
import TemporalInstantVariable from '../temporal-instant-variable'

describe('archetypes.rules.TemporalInstantVariable', () => {
  it('uses ow to validate', () => {
    expect(() => {
      const variable = Temporal.Duration.from('P40D')
      ow(variable, ow.object.instanceOf(Temporal.Duration))
    }).not.toThrow()
    expect(() => {
      const variable = Temporal.Duration.from('P40D')
      ow(variable, ow.instanceOf(Temporal.Instant))
    }).toThrow()

    expect(() => {
      const variable = Temporal.Now.instant()
      ow(variable, ow.object.instanceOf(Temporal.Instant))
    }).not.toThrow()
    expect(() => {
      const variable = Temporal.Now.instant()
      ow(variable, ow.instanceOf(Temporal.Duration))
    }).toThrow()

    expect(() => {
      const variable = Temporal.Now.plainDateTimeISO()
      ow(variable, ow.object.instanceOf(Temporal.PlainDateTime))
    }).not.toThrow()
    expect(() => {
      const variable = Temporal.Now.plainDateISO()
      ow(variable, ow.instanceOf(Temporal.PlainDateTime))
    }).toThrow()

    expect(() => {
      const variable = Temporal.Now.plainDateISO()
      ow(variable, ow.object.instanceOf(Temporal.PlainDate))
    }).not.toThrow()
    expect(() => {
      const variable = Temporal.Now.plainTimeISO()
      ow(variable, ow.instanceOf(Temporal.PlainDate))
    }).toThrow()
  })
  describe('represents a Temporal.Instant', () => {
    describe('with a constructor that accepts the parameter', () => {
      let variable = new TemporalInstantVariable('instant-example')
      it('name: string', () => {
        expect(variable.name).toBe('instant-example')
      })
      it('value: Temporal.Instant | undefined', () => {
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.Instant')
        variable = new TemporalInstantVariable(
          'instant-example',
          new Date().toTemporalInstant()
        )
        expect(variable.value[Symbol.toStringTag]).toBe('Temporal.Instant')
      })
      describe('with properties', () => {
        const instant = new Date().toTemporalInstant()
        const variable = new TemporalInstantVariable('instant-example', instant)
        it('name: string', () => {
          expect(variable.name).toBe('instant-example')
        })
        it('value: TemporalInstant', () => {
          expect(variable.value[Symbol.toStringTag]).toBe('Temporal.Instant')
        })
        it('type: string', () => {
          expect(variable?.type).toBe(
            'archetypes.rules.TemporalInstantVariable'
          )
        })
      })
      describe('with the static method', () => {
        it('createNullObject(name: string, epochNanoseconds: bigint)', () => {
          const variable =
            TemporalInstantVariable.createNullObject('null-instant')
          expect(variable.name).toBe('null-instant')
          expect(variable.value).toBe(null)
        })
      })
    })
  })
})
