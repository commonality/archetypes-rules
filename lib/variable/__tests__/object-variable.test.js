import ObjectVariable from '../object-variable.js'

describe('ObjectVariable', () => {
  describe('represents a variable that', () => {
    it('has an Object as its value', () => {
      const VALUE = {}
      const variable = new ObjectVariable('object-variable-test', VALUE)
      expect(variable.value).toBeInstanceOf(Object)
    })
  })
  describe('when given a value that is not an Object', () => {
    it('throws an ArgumentError', () => {
      expect(() => {
        /* eslint-disable-next-line no-new */
        new ObjectVariable('json', '{}')
      }).toThrow()
    })
  })
  describe('valueOf()', () => {
    it('returns the Object value', () => {
      const VALUE = {}
      const variable = new ObjectVariable('object-variable-test', VALUE)
      expect(variable.valueOf()).toBe(variable.value)
      expect(variable.type).toBe('archetypes.rules.ObjectVariable')
    })
  })
  describe('has the equality operations', () => {
    describe('equalTo(variable)', () => {
      const literal = {
        a: {
          b: {
            c: {
              toString() {
                return 'c'
              }
            }
          }
        }
      }
      it('evalutes whether two object variables are deeply equal', () => {
        let variable = new ObjectVariable('control-variable', {
          a: {
            b: {
              c: {
                toString() {
                  return 'c'
                }
              }
            }
          }
        })
        let comparison = new ObjectVariable('test-variable', {
          a: {
            b: {
              c: {
                toString() {
                  return 'c'
                }
              }
            }
          }
        })
        expect(variable.equalTo(comparison).value).toBe(false)
        variable = new ObjectVariable('control', literal)
        comparison = new ObjectVariable('test', literal)
        expect(variable.equalTo(comparison).value).toBe(true)
        expect(comparison.equalTo(variable).value).toBe(true)
      })
      it('has an alias method called "eq"', () => {
        let variable = new ObjectVariable('control-variable', {
          a: {
            b: {
              c: {
                toString() {
                  return 'c'
                }
              }
            }
          }
        })
        let comparison = new ObjectVariable('test-variable', {
          a: {
            b: {
              c: {
                toString() {
                  return 'c'
                }
              }
            }
          }
        })
        expect(variable.eq(comparison).value).toBe(false)
        variable = new ObjectVariable('control', literal)
        comparison = new ObjectVariable('test', literal)
        expect(variable.eq(comparison).value).toBe(true)
        expect(comparison.eq(variable).value).toBe(true)
      })
    })
    describe('notEqualTo(variable)', () => {
      it("evaluates whether the current Variable's value is NOT equal to another Variable's value", () => {
        const variable = new ObjectVariable('v', { a: 1 })
        const another = new ObjectVariable('a', { b: 1 })
        expect(variable.notEqualTo(another).value).toBe(true)
        expect(variable.neq(another).value).toBe(true)
      })
    })
    describe('hasAnyProperties(variable)', () => {
      it('determines whether an ObjectVariable share any of the same properties as another ObjectVariable', () => {
        const x = new ObjectVariable('x', { a: 1, b: 2, c: 3 })
        let y = new ObjectVariable('y', { c: 3.1, d: 4.1, e: 5.1 })
        let p = x.hasAnyProperties(y)
        expect(p.value).toBe(true)

        y = new ObjectVariable('y', { d: 4, e: 5, f: 6 })
        p = x.hasAnyProperties(y)
        expect(p.value).toBe(false)
      })
    })
    describe('hasProperties(variable)', () => {
      it('determines whether an ObjectVariable shares all of the same properties as another ObjectVariable', () => {
        const x = new ObjectVariable('x', { a: 1, b: 2, c: 3 })
        let y = new ObjectVariable('y', { c: 3.1, d: 4.1, e: 5.1 })
        let p = x.hasProperties(y)
        expect(p.value).toBe(false)

        y = new ObjectVariable('y', { a: 4, b: 5, c: 6 })
        p = x.hasProperties(y)
        expect(p.value).toBe(true)

        y.value.f = 7
        p = x.hasProperties(y)
        expect(p.value).toBe(false)
      })
    })
    describe('isEmpty()', () => {
      it('determines whether a ObjectVariable has no available properties', () => {
        const variable = new ObjectVariable('empty-example', Object.create({}))
        expect(variable.isEmpty).toBeDefined()
        expect(variable.isEmpty().value).toBe(true)

        variable.value = { propertyName: 'propertyValue' }
        expect(variable.isEmpty().value).toBe(false)
      })
    })
    describe('isNonEmpty()', () => {
      it('determines whether a ObjectVariable has any available properties', () => {
        const variable = new ObjectVariable(
          'non-empty-example',
          Object.create({})
        )
        expect(variable.isNonEmpty).toBeDefined()
        expect(variable.isNonEmpty().value).toBe(false)

        variable.value = { propertyName: 'propertyValue' }
        expect(variable.isNonEmpty().value).toBe(true)
      })
    })
    describe('isInstanceOf(variable)', () => {
      it("tests whether an ObjectVariable's value is the same instance type as another ObjectVariable's value", () => {
        class Foo {
          toString() {
            return this.constructor.name
          }
        }

        class Bar extends Foo {}

        const variable = new ObjectVariable('object-variable', new Foo())
        const fooVariable = new ObjectVariable('foo-object-variable', new Foo())
        const barVariable = new ObjectVariable('bar-object-variable', new Bar())

        expect(variable.isInstanceOf).toBeDefined()
        expect(fooVariable.isInstanceOf(variable).value).toBe(true)
        expect(variable.isInstanceOf(fooVariable).value).toBe(true)
        expect(variable.isInstanceOf(barVariable).value).toBe(false)
        expect(barVariable.isInstanceOf(fooVariable).value).toBe(true)
      })
    })
    describe('isPlain()', () => {
      it("checks whether an ObjectVariable's value is an Object literal", () => {
        let variable = new ObjectVariable('pojo', {})
        expect(variable.isPlain().value).toBe(true)

        variable = new ObjectVariable('pojo', {
          do() {
            return null
          }
        })
        expect(variable.isPlain().value).toBe(true)

        class Snafu {}
        variable = new ObjectVariable('non-pojo', new Snafu())
        expect(variable.isPlain().value).toBe(false)
      })
    })
  })
  describe('v2.0.0 has a BREAKING CHANGE: there is no method for', () => {
    const variable = new ObjectVariable('variable', {})
    it('greaterThan(variable)', () => {
      expect(variable.greaterThan).toBeUndefined()
    })
    it('gt(variable)', () => {
      expect(variable.gt).toBeUndefined()
    })
    it('greaterThanOrEqualTo(variable)', () => {
      expect(variable.greaterThanOrEqualTo).toBeUndefined()
    })
    it('gte(variable)', () => {
      expect(variable.gte).toBeUndefined()
    })
    it('lessThan(variable)', () => {
      expect(variable.lessThan).toBeUndefined()
    })
    it('lt(variable)', () => {
      expect(variable.lt).toBeUndefined()
    })
    it('lessThanOrEqualTo(variable)', () => {
      expect(variable.lessThanOrEqualTo).toBeUndefined()
    })
    it('lte(variable)', () => {
      expect(variable.lte).toBeUndefined()
    })
  })
  describe('static', () => {
    describe('createNullObject', () => {
      it('creates an ObjectVariable with a "null" value', () => {
        const variable = ObjectVariable.createNullObject('null')
        expect(variable).toBeInstanceOf(ObjectVariable)
        expect(variable.value).toBeNull()
      })
    })
  })
})
