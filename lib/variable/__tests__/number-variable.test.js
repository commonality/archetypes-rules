import NumberVariable from '../number-variable.js'

describe('NumberVariable', () => {
  describe('represents a variable that', () => {
    it('has a Number primitive as its value', () => {
      const VALUE = 42
      const variable = new NumberVariable('number-variable-test', VALUE)
      expect(typeof variable.value).toBe('number')
    })
  })
  describe('when given a value that is not a Number', () => {
    it('throws an ArgumentError', () => {
      expect(() => {
        /* eslint-disable-next-line no-new */
        new NumberVariable('number', '42')
      }).toThrow()
    })
  })
  describe('valueOf()', () => {
    it('returns the Number primitive', () => {
      const VALUE = 1
      const variable = new NumberVariable('number-variable-test', VALUE)
      expect(variable.valueOf()).toBe(variable.value)
      expect(variable.type).toBe('archetypes.rules.NumberVariable')
    })
  })
  describe('provides evaluation operations for countable entities', () => {
    describe('inRange(start, end)', () => {
      it('checks whether this NumberVariable value falls within a group of NumberVariables', () => {
        const categories = {
          computers: {
            start: new NumberVariable('start', 0),
            end: new NumberVariable('end', 99)
          },
          socialStudies: {
            start: new NumberVariable('start', 300),
            end: new NumberVariable('end', 399)
          }
        }
        let deweyDecimalNumber = new NumberVariable('deweyDecimalNumber', 98)
        let isComputerCategory = deweyDecimalNumber.inRange(
          categories.computers.start,
          categories.computers.end
        )
        expect(isComputerCategory.value).toBe(true)

        let isSocialStudiesCategory = deweyDecimalNumber.inRange(
          categories.socialStudies.start,
          categories.socialStudies.end
        )
        expect(isSocialStudiesCategory.value).toBe(false)

        deweyDecimalNumber = new NumberVariable('deweyDecimalNumber', 301)
        isComputerCategory = deweyDecimalNumber.inRange(
          categories.computers.start,
          categories.computers.end
        )
        expect(isComputerCategory.value).toBe(false)

        isSocialStudiesCategory = deweyDecimalNumber.inRange(
          categories.socialStudies.start,
          categories.socialStudies.end
        )
        expect(isSocialStudiesCategory.value).toBe(true)
      })
    })
    describe('isFinite()', () => {
      it('determines whether a NumberVariable is finite', () => {
        let variable = new NumberVariable('is-finite', 100_000)
        expect(variable.isFinite().value).toBe(true)

        variable = new NumberVariable('is-finite', Number.POSITIVE_INFINITY)
        expect(variable.isFinite().value).toBe(false)
      })
    })
    describe('isInfinite()', () => {
      it('determines whether a NumberVariable is infinite', () => {
        let variable = new NumberVariable(
          'is-infinite',
          Number.POSITIVE_INFINITY
        )
        expect(variable.isInfinite().value).toBe(true)

        variable = new NumberVariable('is-infinite', 1)
        expect(variable.isInfinite().value).toBe(false)
      })
    })
    describe('isInteger()', () => {
      it('determines whether a NumberVariable is an Integer', () => {
        const variable = new NumberVariable('is-integer', 101)
        expect(variable.isInteger().value).toBe(true)
        variable.value = 3.14
        expect(variable.isInteger().value).toBe(false)
      })
    })
    describe('isInt8()', () => {
      it('determines whether a NumberVariable is a signed, 8-bit integer', () => {
        const variable = new NumberVariable('is-int-8', 12)
        expect(variable.isInt8().value).toBe(true)
        variable.value = ~~127
        expect(variable.isInt8().value).toBe(true)
      })
    })
    describe('isInt16()', () => {
      it('determines whether a NumberVariable is a signed, 16-bit integer', () => {
        const variable = new NumberVariable('is-int-16', (32_767 << 16) >> 16)
        expect(variable.isInt16().value).toBe(true)
        variable.value = 32_768
        expect(variable.isInt16().value).toBe(false)
      })
    })
    describe('isInt32()', () => {
      it('determines whether a NumberVariable is a signed, 32-bit integer', () => {
        const variable = new NumberVariable('is-int-32', -2_147_483_648 | 0)
        expect(variable.isInt32().value).toBe(true)
        variable.value = Number.NEGATIVE_INFINITY
        expect(variable.isInt32().value).toBe(false)
      })
    })
    describe('isNegative()', () => {
      it('determines whether a NumberVariable has a negative sign', () => {
        const variable = new NumberVariable('is-positive', 101)
        expect(variable.isNegative().value).toBe(false)
        variable.value = -777
        expect(variable.isNegative().value).toBe(true)
      })
    })
    describe('isUint8()', () => {
      it('determines whether a NumberVariable is an unsinged, 8-bit integer', () => {
        const toUint8 = value => (value >>> 0) & 0xff
        const variable = new NumberVariable('is-u-int-8', -12_345)
        expect(variable.isUint8().value).toBe(false)
        variable.value = toUint8(255)
        expect(variable.isUint8().value).toBe(true)
      })
    })
    describe('isUint16()', () => {
      it('determines whether a NumberVariable is an unsinged, 16-bit integer', () => {
        const toUint16 = value => value & 0xffff
        const variable = new NumberVariable('is-u-int-16', -5)
        expect(variable.isUint16().value).toBe(false)
        variable.value = toUint16(70_000)
        expect(variable.isUint16().value).toBe(true)
      })
    })
    describe('isUint32()', () => {
      it('determines whether a NumberVariable is an unsinged, 32-bit integer', () => {
        const toUint132 = value => value >>> 0
        const variable = new NumberVariable('is-u-int-32', -5)
        expect(variable.isUint32().value).toBe(false)
        variable.value = toUint132(12_345)
        expect(variable.isUint32().value).toBe(true)
      })
    })
    describe('isPositive()', () => {
      it('determines whether a NumberVariable has a positive sign', () => {
        const variable = new NumberVariable('is-positive', 101)
        expect(variable.isPositive().value).toBe(true)
        variable.value = -777
        expect(variable.isPositive().value).toBe(false)
      })
    })
    describe('oneOf(variables)', () => {
      it('checks whether this NumberVariable matches any in a list of NumberVariables', () => {
        const variables = [0, 2, 4].map(
          num => new NumberVariable(`number-variable-${num}`, num)
        )
        const numberThree = new NumberVariable('number-variable-3', 3)
        expect(numberThree.oneOf(variables).value).toBe(false)
        const numberTwo = new NumberVariable('number-variable-2', 2)
        expect(numberTwo.oneOf(variables).value).toBe(true)
      })
    })
  })
  describe('createNullObject', () => {
    it('returns an instance of itself with value === null', () => {
      const name = 'null-number-variable'
      const variable = NumberVariable.createNullObject(name)
      expect(variable).toBeInstanceOf(NumberVariable)
      expect(variable.name).toBe(name)
      expect(variable.value).toBe(null)
    })
  })
})
