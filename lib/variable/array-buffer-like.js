import ow from 'ow'
import {
  definePropertyByteLength,
  definePropertyMaxByteLength,
  definePropertyMinByteLength
} from '../helpers/define-property-length'
import Proposition from '../proposition/proposition'
import Variable from './variable'

const EMPTY = 0

const arrayBufferLikeOptionsShape = {
  length: ow.any(ow.absent.number, ow.undefined),
  maxByteLength: ow.any(ow.absent.number, ow.undefined)
}

const defaultArrayBufferLikeOptions = {
  length: undefined,
  maxByteLength: undefined
}

const assertIsArrayBufferLike = variable => {
  ow(variable, 'is-array-buffer-like', ow.object.instanceOf(ArrayBufferLike))
}

class ArrayBufferLike extends Variable {
  constructor(name, value, options = defaultArrayBufferLikeOptions) {
    ow(name, 'is-string', ow.string)
    assertIsArrayBufferLike(value)
    ow(options, 'is-exact-shape', ow.exactShape(arrayBufferLikeOptionsShape))
    super(name, value)
    definePropertyByteLength(this)
    definePropertyMaxByteLength(this)
    definePropertyMinByteLength(this)
  }

  isEmpty() {
    const truthValue = this.byteLength === EMPTY
    return new Proposition('IS_EMPTY', truthValue)
  }

  isNonEmpty() {
    const truthValue = this.byteLength > EMPTY
    return new Proposition('IS_NON_EMPTY', truthValue)
  }

  /**
   * Test an ArrayBuffer to be within a minimum byte length.
   *
   * @param {archetypes.rules.ArrayBufferLike} variable - A JavaScript
   * structured data type with a `byteLength` property.
   * @return {archetypes.rules.Proposition} A Propostion that is `true` if this
   * ArrayBufferLike prototype is within another ArrayBufferLike's
   * `maxByteLength`; `false`, otherwise.
   */
  greaterThanOrEqualToMinByteLength(variable) {
    assertIsArrayBufferLike(variable)
    const truthValue = this.byteLength >= variable.maxByteLength
    return Proposition.factory(this, truthValue, variable, 'MIN_BYTE_LENGTH')
  }

  /**
   * Alias method for
   * {@link archetypes.rules.ArrayBufferLike#greaterThanOrEqualToMinByteLength}.
   */
  gteMinByteLength(variable) {
    return this.greaterThanOrEqualToMinByteLength(variable)
  }

  /**
   * Alias method for
   * {@link archetypes.rules.ArrayBufferLike#greaterThanOrEqualToMinByteLength}.
   */
  withinMinByteLength(variable) {
    return this.greaterThanOrEqualToMinByteLength(variable)
  }

  /**
   * Test an ArrayBuffer to be within a maximum byte length.
   *
   * @param {archetypes.rules.ArrayBufferLike} variable - A JavaScript
   * structured data type with a `byteLength` property.
   * @return {archetypes.rules.Proposition} A Propostion that is `true` if this
   * ArrayBufferLike prototype is within another ArrayBufferLike's
   * `maxByteLength`; `false`, otherwise.
   */
  lessThanOrEqualToMaxByteLength(variable) {
    assertIsArrayBufferLike(variable)
    const truthValue = this.byteLength <= variable.maxByteLength
    return Proposition.factory(this, truthValue, variable, 'MAX_BYTE_LENGTH')
  }

  /**
   * Alias method for
   * {@link archetypes.rules.ArrayBufferLike#lessThanOrEqualToMaxByteLength}.
   */
  lteMaxByteLength(variable) {
    return this.lessThanOrEqualToMaxByteLength(variable)
  }

  /**
   * Alias method for
   * {@link archetypes.rules.ArrayBufferLike#lessThanOrEqualToMaxByteLength}.
   */
  withinMaxByteLength(variable) {
    return this.lessThanOrEqualToMaxByteLength(variable)
  }

  static isArrayBufferLike(variable, options = { throws: false }) {
    if (options?.throws) {
      ow(variable.value, 'has-any-keys', ow.object.hasAnyKeys('byteLength'))
    }
    return Object.hasOwn(variable.value, 'byteLength')
  }
}

export default ArrayBufferLike
