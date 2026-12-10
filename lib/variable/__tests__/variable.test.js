/* eslint-disable max-len */
import SetVariable from '../set-variable'
import Variable from '../variable'

describe('Variable', () => {
  describe('represents an entity with a', () => {
    let variable = null

    beforeEach(() => {
      variable = new Variable('timeOfDay', 'morning')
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
      expect(variable.type).toBe('archetypes.rules.Variable')
    })
  })

  describe('has the comparison method', () => {
    let amount = null
    let proposition = null
    let total = null
    beforeEach(() => {
      amount = new Variable('amount', 100.1)
      total = new Variable('total', 100.1)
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
      it('evaluates whether a ruleElement is of type "archetypes.rules.Variable"', () => {
        const variable = new SetVariable('stubSetVariable', new Set())
        expect(Variable.isVariable(variable)).toBe(true)
      })
    })
    describe('createNullObject', () => {
      it('creates a Variable with a "null" value', () => {
        const variable = Variable.createNullObject('null')
        expect(variable).toBeInstanceOf(Variable)
        expect(variable.value).toBeNull()
      })
    })
  })
})
