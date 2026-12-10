import { isDeepStrictEqual } from 'node:util'
import ow from 'ow'
import Proposition from '../proposition/proposition'
import Variable from './variable'

const assertIsQuantifiable = variable => {
  ow(variable, 'is-quantifiable', ow.object.instanceOf(QuantifiableVariable))
}

/**
 * Provides comparison operations for number-like variables such as `Number` and
 * `BigInt`.
 *
 * @abstract
 * @memberof archetypes.rules
 * @extends {archetypes.rules.Variable}
 * @hideconstructor
 */
class QuantifiableVariable extends Variable {
  /**
   * Evaluate whether the current variable's value is the same as another
   * variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} A unique evaluation with a
   * truth-value.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  equalTo(variable) {
    assertIsQuantifiable(variable)
    const value = isDeepStrictEqual(this.value, variable.value)
    return Proposition.factory(this, value, variable, '===')
  }
  /**
   * A convenient alias method for
   * {@link archetypes.rules.QuantifiableVariable#equalTo}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} A unique evaluation with a
   * truth-value.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  eq(variable) {
    return this.equalTo(variable)
  }
  /**
   * Evaluate whether the current Variable's value is greater than another
   * Variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  greaterThan(variable) {
    assertIsQuantifiable(variable)
    const value = this.value > variable.value
    return Proposition.factory(this, value, variable, '>')
  }
  /**
   * Alias for {@link archetypes.rules.QuantifiableVariable#greaterThan}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  gt(variable) {
    return this.greaterThan(variable)
  }
  /**
   * Evaluate whether the current Variable's value is greater than or equal to
   * another variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  greaterThanOrEqualTo(variable) {
    assertIsQuantifiable(variable)
    const value = this.value >= variable.value
    return Proposition.factory(this, value, variable, '≥')
  }
  /**
   * Alias for
   * {@link archetypes.rules.QuantifiableVariable#greaterThanOrEqualTo}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  gte(variable) {
    return this.greaterThanOrEqualTo(variable)
  }
  /**
   * Evaluate whether the current Variable's value is less than another
   * Variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  lessThan(variable) {
    assertIsQuantifiable(variable)
    const value = this.value < variable.value
    return Proposition.factory(this, value, variable, '<')
  }
  /**
   * Alias for {@link archetypes.rules.QuantifiableVariable#lessThan}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  lt(variable) {
    return this.lessThan(variable)
  }
  /**
   * Evaluate whether the current Variable's value is less than or equal to
   * another Variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  lessThanOrEqualTo(variable) {
    assertIsQuantifiable(variable)
    const value = this.value <= variable.value
    return Proposition.factory(this, value, variable, '⩽')
  }
  /**
   * Alias for {@link archetypes.rules.QuantifiableVariable#lessThanOrEqualTo}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  lte(variable) {
    return this.lessThanOrEqualTo(variable)
  }
  /**
   * Evaluate whether the current Variable's value is NOT equal to another
   * Variable's value.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the qualifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  notEqualTo(variable) {
    assertIsQuantifiable(variable)
    const value = this.value !== variable.value
    return Proposition.factory(this, value, variable, '≠')
  }
  /**
   * Alias for {@link archetypes.rules.QuantifiableVariable#notEqualTo}.
   *
   * @param {archetypes.rules.QuantifiableVariable} variable - Another variable
   * to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.QuantifiableVariable}.
   */
  neq(variable) {
    return this.notEqualTo(variable)
  }

  static createNullObject(name) {
    const variable = new QuantifiableVariable(name)
    variable.value = null
    return variable
  }
}

export default QuantifiableVariable
