import ow from 'ow'
import Proposition from '../proposition/proposition'
import QuantifiableVariable from './quantifiable-variable'

const assertIsNumberVariable = variable => {
  ow(variable, 'is-number-variable', ow.object.instanceOf(NumberVariable))
}

/**
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number Number}
 * values represent floating-point numbers like <samp>37</samp> or
 * <samp>-9.25</samp>.
 *
 * The Number constructor contains constants and methods for working with
 * numbers. Values of other types can be converted to numbers using the Number()
 * function.

 * @memberof archetypes.rules
 * @extends {archetypes.rules.QuantifiableVariable}
 * @property {String} name - The NumberVariable's identifier.
 * @property {Number} value - A
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number Number}
 * instance.
 * @property {String} type - "archetypes.rules.NumberVariable" @readonly
 */
class NumberVariable extends QuantifiableVariable {
  /**
   * Create a new NumberVariable.
   * @param {String} name - The NumberVariable's identifier.
   * @param {Number} [value = 0] - A
   * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number Number}
   * instance.
   */
  constructor(name, value = 0) {
    super(name, value, ow.number)
  }

  /**
   * Determine whether this NumberVariable's value falls within a specified
   * group of numbers.
   *
   * @param {archetypes.rules.NumberVariable} start - The first member in an
   * ordered sequence of numbers.
   * @param {archetypes.rules.NumberVariable} end - The last member in an
   * ordered sequence of numbers.
   * @returns {archetypes.rules.Proposition} A `Proposition` whose value is
   * `true` if this NumberVariable's value is within the `start` and `end`
   * range; otherwise, `false`.
   */
  inRange(start, end) {
    assertIsNumberVariable(start)
    assertIsNumberVariable(end)
    const truthValue = ow.isValid(
      this.value,
      ow.number.inRange(start.value, end.value)
    )
    const name = `(${this.name} IN_RANGE [${start.value}..${end.value}])`
    return new Proposition(name, truthValue)
  }

  /**
   * Declares whether this NumberVariable's value is finite.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if finite; `false`, otherwise.
   */
  isFinite() {
    const truthValue = Number.isFinite(this.value)
    return new Proposition('IS_FINITE', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value is infinite.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if infinite; `false`, otherwise.
   */
  isInfinite() {
    const truthValue = ow.isValid(this.value, ow.number.infinite)
    return new Proposition('IS_INFINITE', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value is an Integer.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's an integer; `false`, otherwise.
   */
  isInteger() {
    const truthValue = ow.isValid(this.value, ow.number.integer)
    return new Proposition('IS_INTEGER', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `Int8`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `int8`; `false`, otherwise.
   */
  isInt8() {
    const truthValue = ow.isValid(this.value, ow.number.int8)
    return new Proposition('IS_INT_8', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `Int16`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `int16`; `false`, otherwise.
   */
  isInt16() {
    const truthValue = ow.isValid(this.value, ow.number.int16)
    return new Proposition('IS_INT_16', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `Int32`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `int32`; `false`, otherwise.
   */
  isInt32() {
    const truthValue = ow.isValid(this.value, ow.number.int32)
    return new Proposition('IS_INT_32', truthValue)
  }

  /**
   * Declares whether the sign of this NumberVariable's value type is negative.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if negative; `false`, otherwise.
   */
  isNegative() {
    const truthValue = ow.isValid(this.value, ow.number.negative)
    return new Proposition('IS_NEGATIVE', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `UInt8`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `uint8`; `false`, otherwise.
   */
  isUint8() {
    const truthValue = ow.isValid(this.value, ow.number.uint8)
    return new Proposition('IS_UNSIGNED_INT_8', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `UInt16`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `uint16`; `false`, otherwise.
   */
  isUint16() {
    const truthValue = ow.isValid(this.value, ow.number.uint16)
    return new Proposition('IS_UNSIGNED_INT_16', truthValue)
  }

  /**
   * Declares whether this NumberVariable's value type is `UInt32`.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if it's `uint32`; `false`, otherwise.
   */
  isUint32() {
    const truthValue = ow.isValid(this.value, ow.number.uint32)
    return new Proposition('IS_UNSIGNED_INT_32', truthValue)
  }

  /**
   * Declares whether the sign of this NumberVariable's value type is positive.
   *
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if positive; `false`, otherwise.
   */
  isPositive() {
    const truthValue = ow.isValid(this.value, ow.number.positive)
    return new Proposition('IS_POSITIVE', truthValue)
  }

  /**
   * Determine whether this NumberVariable's value is present within a list of
   * other NumberVariables.
   *
   * @param {Array<archetypes.rules.NumberVariable>} variables - An array of
   * NumberVariables.
   * @returns {archetypes.rules.Proposition} A `Proposition` with a value of
   * `true` if found; `false`, otherwise.
   */
  oneOf(variables) {
    const values = variables.map(({ value }) => value)
    const truthValue = ow.isValid(this.value, ow.number.oneOf(values))
    const name = `${this.value} ONE_OF ${values}`
    return new Proposition(name, truthValue)
  }

  /**
   * Return a number primitive.
   * @instance
   * @return {Number} value - A number primitive.
   */
  valueOf() {
    return this.value
  }

  static createNullObject(name) {
    const variable = new NumberVariable(name)
    variable.value = null
    return variable
  }
}

export default NumberVariable
