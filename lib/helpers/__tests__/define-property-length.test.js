import {
  definePropertyByteLength,
  definePropertyMaxByteLength,
  definePropertyMinByteLength
} from '../define-property-length'

describe('helpers/define-property-length', () => {
  class MockClass {
    constructor() {
      this.value = {
        byteLength: 8,
        maxByteLength: 16,
        minByteLength: undefined
      }
    }
  }
  let mock = null

  beforeEach(() => {
    mock = new MockClass()
  })

  afterEach(() => {
    mock = null
  })

  describe('has the reusable helper function', () => {
    describe('definePropertyByteLength', () => {
      it('assigns the property `byteLength`', () => {
        expect(mock?.byteLength).toBeUndefined()
        definePropertyByteLength(mock)
        expect(mock?.byteLength).toBeDefined()
        expect(mock?.byteLength).toBe(8)
      })
    })
    describe('definePropertyMaxByteLength', () => {
      it('assigns the property `maxByteLength`', () => {
        expect(mock?.maxByteLength).toBeUndefined()
        definePropertyMaxByteLength(mock)
        expect(mock?.maxByteLength).toBeDefined()
        expect(mock?.maxByteLength).toBe(16)
      })
    })
    describe('definePropertyMinByteLength', () => {
      it('assigns the property `minByteLength`', () => {
        expect(mock?.minByteLength).toBeUndefined()
        definePropertyMinByteLength(mock)
        mock.minByteLength = 8
        expect(mock?.minByteLength).toBeDefined()
        expect(mock?.minByteLength).toBe(8)
      })
    })
  })
})
