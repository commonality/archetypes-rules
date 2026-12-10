/* eslint-disable max-len */

import QuantifiableVariable from '../quantifiable-variable'
import SetVariable from '../set-variable'

describe('QuantifiableVariable', () => {
  describe('represents an entity with a', () => {
    let variable = null

    beforeEach(() => {
      variable = new QuantifiableVariable('timeOfDay', 'morning')
    })

    afterEach(() => {
      variable = null
    })

    test('name', () => {
      expect(variable.name).toBe('timeOfDay')
    })
    test('value', () => {
      expect(variable.value).toBe('morning')
    })
    test('type', () => {
      expect(variable.type).toBe('archetypes.rules.QuantifiableVariable')
    })
  })

  describe('has quantifier methods', () => {
    let amount = null
    let proposition = null
    let total = null
    beforeEach(() => {
      amount = new QuantifiableVariable('amount', 100.1)
      total = new QuantifiableVariable('total', 100.1)
    })

    afterEach(() => {
      amount = null
      proposition = null
      total = null
    })
    describe('equalTo', () => {
      it('evaluates whether it is equal to another variable', () => {
        proposition = amount.equalTo(total)
        expect(proposition.value).toBe(true)
      })
    })

    describe('eq', () => {
      it('is shorthand for "equalTo"', () => {
        // eq alias

        proposition = amount.eq(total)
        expect(proposition.value).toBe(true)
      })
    })
    describe('greaterThan', () => {
      it('evaluates whether it is greater than another QuantifiableVariable', () => {
        proposition = amount.greaterThan(total)
        expect(proposition.value).toBe(false)

        amount.value = 100.11
        proposition = amount.greaterThan(total)
        expect(proposition.value).toBe(true)
      })
    })

    describe('gt', () => {
      it('is shorthand for "greaterThan"', () => {
        proposition = amount.gt(total)
        expect(proposition.value).toBe(false)
      })
    })

    describe('greaterThanOrEqualTo', () => {
      it('evaluates whether it is greater than or equal to another variable', () => {
        proposition = amount.greaterThanOrEqualTo(total)
        expect(proposition.value).toBe(true)

        amount.value = 100.11
        proposition = amount.greaterThanOrEqualTo(total)
        expect(proposition.value).toBe(true)
      })
    })

    describe('gte', () => {
      it('is an alias for "greaterThanOrEqualTo"', () => {
        // gte alias

        proposition = amount.gte(total)
        expect(proposition.value).toBe(true)
      })
    })

    describe('lessThan', () => {
      it('evaluates whether it is less than another variable', () => {
        proposition = amount.lessThan(total)
        expect(proposition.value).toBe(false)

        amount.value = 0
        proposition = amount.lessThan(total)
        expect(proposition.value).toBe(true)
      })
    })

    describe('lt', () => {
      it('is an alias for "lessThan"', () => {
        // lt alias

        proposition = amount.lt(total)
        expect(proposition.value).toBe(false)
      })
    })

    describe('lessThanOrEqualTo', () => {
      it('evaluates whether it is less than or equal to another variable', () => {
        proposition = amount.lessThanOrEqualTo(total)
        expect(proposition.value).toBe(true)

        amount.value = 1
        proposition = amount.lessThanOrEqualTo(total)
        expect(proposition.value).toBe(true)

        amount.value = 1000
        proposition = amount.lessThanOrEqualTo(total)
        expect(proposition.value).toBe(false)
      })
    })
    describe('lte', () => {
      it('is an alias for "lessThanOrEqualTo"', () => {
        // lte alias

        proposition = amount.lte(total)
        expect(proposition.value).toBe(true)
      })
    })
    describe('notEqualTo', () => {
      it('evaluates whether it is not equal to another variable', () => {
        proposition = amount.notEqualTo(total)
        expect(proposition.value).toBe(false)

        amount.value = 0
        proposition = amount.notEqualTo(total)
        expect(proposition.value).toBe(true)
      })
    })
    describe('neq', () => {
      it('is an alias for "notEqualTo"', () => {
        // neq alias

        proposition = amount.neq(total)
        expect(proposition.value).toBe(false)
      })
    })
  })

  describe('static', () => {
    describe('isVariable', () => {
      it('evaluates whether a ruleElement is of type "archetypes.rules.QuantifiableVariable"', () => {
        const variable = new SetVariable('stubSetVariable', new Set())
        expect(QuantifiableVariable.isVariable(variable)).toBe(true)
      })
    })
    describe('createNullObject', () => {
      it('creates a QuantifiableVariable with a "null" value', () => {
        const variable = QuantifiableVariable.createNullObject('null')
        expect(variable).toBeInstanceOf(QuantifiableVariable)
        expect(variable.value).toBeNull()
      })
    })
  })
})
