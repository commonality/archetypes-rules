import { isDeepStrictEqual } from 'node:util'
import { isEmpty } from 'es-toolkit/compat'
import includes from 'es-toolkit/compat/includes'
import ow from 'ow'
import Proposition from '../proposition/proposition'
import Variable from './variable'

/**
 * @classdesc
 * An archetypes.rules.Variable sub-type whose <code>value</code> property is of
 * type
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array Array}.
 *
 * <p>The {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array Array} object, as with arrays in other programming languages, enables storing a
 * collection of multiple items under a single variable name, and has members for
 * performing common array operations.
 *
 * @extends {archetypes.rules.Variable}
 * @memberof archetypes.rules
 * @property {String} name - The variable's identifier.
 * @property {Array.<T>} value - An
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array Array}.
 * @property {String} type - "archetypes.rules.ArrayVariable" @readonly
 */

class ArrayVariable extends Variable {
  /**
   * Create a new ArrayVariable.
   * @param {String} name - The variable's identifier
   * @param {Array.<T>} [values = []] - An
   * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array Array}
   * of values.
   */
  constructor(name, values = []) {
    super(name, values, ow.array)
  }

  /**
   * Determine whether an ArrayVariable's value (Array) has nothing in it.
   *
   * @returns {Proposition} - Proposition with a value of `true` if the
   * ArrayVariable.prototype.value array has no elements otherwise `false`.
   * @memberof ArrayVariable
   */

  isEmpty() {
    return new Proposition('IS_EMPTY', isEmpty(this.value))
  }

  /**
   * Determine whether an ArrayVariable's value (Array) has anything in it.
   *
   * @returns {Proposition} - Proposition with a value of `true` if the
   * ArrayVariable.prototype.value array has elements otherwise `false`.
   * @memberof ArrayVariable
   */

  isNonEmpty() {
    return new Proposition('IS_NON_EMPTY', isEmpty(this.value) === false)
  }

  // endsWith(variable) {
  //   const truthValue = ow.isValid(
  //     this.value,
  //     ow.array.endsWith(...variable.value)
  //   )
  //   return new Proposition(this, truthValue, variable, 'ENDS_WITH')
  // }

  /**
   * Determine whether another ArrayVariable is deeply equal to this one.
   *
   * @override
   *
   * @param {ArrayVariable} arrayVariable - Another ArrayVariable to compare
   * against.
   * @returns {boolean} - True of all elements match, otherwise false.
   * @memberof ArrayVariable
   */

  equalTo(variable) {
    const value = isDeepStrictEqual(this.value, variable.value)
    return Proposition.factory(this, value, variable, '===')
  }

  greaterThan(variable) {
    const value = this.value.length > variable.value.length
    return Proposition.factory(this, value, variable, '>')
  }

  greaterThanOrEqualTo(variable) {
    const value = this.value.length >= variable.value.length
    return Proposition.factory(this, value, variable, '≥')
  }

  includes(variable) {
    const value = includes(this.value, ...variable.value)
    return Proposition.factory(this, value, variable, 'INCLUDES')
  }

  includesAny(variable) {
    const truthValue = ow.isValid(
      this.value,
      ow.array.includesAny(...variable.value)
    )
    return Proposition.factory(this, truthValue, variable, 'INCLUDES_ANY')
  }

  lessThan(variable) {
    const value = this.value.length < variable.value.length
    return Proposition.factory(this, value, variable, '<')
  }

  lessThanOrEqualTo(variable) {
    const value = this.value.length <= variable.value.length
    return Proposition.factory(this, value, variable, '⩽')
  }

  notEqualTo(variable) {
    const truthValue = ow.isValid(
      this.value,
      ow.array.not.deepEqual(variable.value)
    )
    return Proposition.factory(this, truthValue, variable, '≠')
  }

  // startsWith(variable) {
  //   const truthValue = ow.isValid(
  //     this.value,
  //     ow.array.startsWith(...variable.value)
  //   )
  //   return new Proposition(this, truthValue, variable, 'STARTS_WITH')
  // }

  static createNullObject(name) {
    const variable = new ArrayVariable(name)
    variable.value = null
    return variable
  }
}

export default ArrayVariable
