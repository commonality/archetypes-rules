import { isDeepStrictEqual } from 'node:util'
import ow from 'ow'
import Proposition from '../proposition/proposition'
import Variable from './variable'

/**
 * The
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object Object}
 * type represents one of JavaScript's data types. It is used to store various
 * keyed collections and more complex entities. Objects can be created using the
 * Object() constructor or the object initializer / literal syntax.
 *
 * @memberof archetypes.rules
 * @extends {archetypes.rules.Variable}
 * @property {String} name - The ObjectVariable's identifier.
 * @property {Object} value - A
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object Object}
 * instance.
 * @property {String} type - "archetypes.rules.ObjectVariable" @readonly
 */
class ObjectVariable extends Variable {
  /**
   * Create a new ObjectVariable.
   * @param {String} name - The ObjectVariable's identifier.
   * @param {Object} [value = {}] - A
   * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object Object}
   * instance.
   */
  constructor(name, value = {}) {
    super(name, value, ow.object)
  }

  /**
   * A convenient alias method for
   * {@link archetypes.rules.ObjectVariable#equalTo}.
   *
   * @override
   * @instance
   * @param {archetypes.rules.ObjectVariable} variable - The object to compare.
   * @return {archetypes.rules.Proposition} `true` if deeply equal; `false`,
   * otherwise.
   */
  eq(variable) {
    return this.equalTo(variable)
  }

  /**
   * Evaluate whether this ObjectVariable's value is deeply equal to another
   * ObjectVariable's value.
   *
   * @override
   * @instance
   * @param {archetypes.rules.ObjectVariable} variable - The object to compare.
   * @return {archetypes.rules.Proposition} `true` if deeply equal; `false`,
   * otherwise.
   */
  equalTo(variable) {
    const truthValue = isDeepStrictEqual(this.value, variable.value)
    return Proposition.factory(this, truthValue, variable, 'EQUAL_TO')
  }

  /**
   * Test whether this ObjectVariable has any of the provided keys in another
   * ObjectVariable.
   *
   * @instance
   * @param {archetypes.rules.ObjectVariable} variable - The object with keys
   * you want to compare against.
   * @return {archetypes.rules.Proposition} `true` is this instance has any of
   * the same properties as the `variable`; `false` otherwise.
   */
  hasAnyProperties(variable) {
    const truthValue = ow.isValid(
      this.value,
      ow.object.hasAnyKeys(...Object.keys(variable.value))
    )
    return Proposition.factory(
      this,
      truthValue,
      variable,
      'INCLUDES_ANY_PROPERTIES'
    )
  }

  /**
   * Test whether this ObjectVariable has all of the provided keys in another
   * ObjectVariable.
   *
   * @instance
   * @param {archetypes.rules.ObjectVariable} variable - The object with keys
   * you want to compare against.
   * @return {archetypes.rules.Proposition} `true` is this instance has all of
   * the same properties as the `variable`; `false` otherwise.
   */
  hasProperties(variable) {
    const truthValue = ow.isValid(
      this.value,
      ow.object.hasKeys(...Object.keys(variable.value))
    )
    return Proposition.factory(
      this,
      truthValue,
      variable,
      'INCLUDES_PROPERTIES'
    )
  }

  /**
   * Determine whether this ObjectVariable has no enumerable properties.
   *
   * @return {archetypes.rules.Proposition} A Proposition with a value of `true`
   * if this object has available properties; otherwise `false`.
   */
  isEmpty() {
    const truthValue = ow.isValid(this.value, ow.object.empty)
    return new Proposition('IS_EMPTY', truthValue)
  }

  /**
   * Test an object to be of the same instance type.
   *
   * @param {(archetypes.rules.ObjectVariable)} variable - Another instance to
   * compare.
   * @return {archetypes.rules.Proposition} `true` is this instance is the same
   * instance type as `variable`; `false` otherwise.
   */
  isInstanceOf(variable) {
    const truthValue = ow.isValid(
      this.value,
      ow.object.instanceOf(variable.value.constructor)
    )
    return Proposition.factory(this, truthValue, variable, 'INSTANCE_OF')
  }

  /**
   * Determine whether this ObjectVariable has any enumerable properties.
   *
   * @return {archetypes.rules.Proposition} A Proposition with a value of `true`
   * if this object has no available properties; otherwise `false`.
   */
  isNonEmpty() {
    const truthValue = ow.isValid(this.value, ow.object.nonEmpty)
    return new Proposition('IS_NON_EMPTY', truthValue)
  }

  /**
   * Determine whether this ObjectVariable's value is a "plain object", i.e., an
   * object literal.
   *
   * ⓘ In JavaScript, a POJO (Plain-Old Javascript Object) is strictly defined
   * as an object whose prototype is either Object.prototype or null (created
   * via Object. create(null)), distinguishing it from instances of built-in
   * types like Date, Map, or custom classes.
   *
   * @return {archetypes.rules.Proposition} A Proposition with a value of `true`
   * if this is a plain old JavaScript object; otherwise `false`.
   */
  isPlain() {
    const truthValue = ow.isValid(this.value, ow.object.plain)
    return new Proposition('IS_PLAIN', truthValue)
  }

  /**
   * Alias method for {archetypes.rules.ObjectVariable#notEqualTo}.
   *
   * @param {archetypes.rules.ObjectVariable} variable - Another variable to be
   * compared.
   * @return {archetypes.rules.Proposition} The result of the deep equality
   * comparision.
   */
  neq(variable) {
    return this.notEqualTo(variable)
  }

  /**
   * Evaluate whether the current Variable's value is NOT equal to another
   * Variable's value.
   *
   * @param {archetypes.rules.ObjectVariable} variable - Another variable to be
   * compared.
   * @return {archetypes.rules.Proposition} The result of the deep equality
   * comparision.
   */
  notEqualTo(variable) {
    const truthValue = isDeepStrictEqual(this.value, variable.value) === false
    return Proposition.factory(this, truthValue, variable, 'NOT_EQUAL_TO')
  }

  /**
   * Return an Object.
   * @instance
   * @return {Object} value - An object instance.
   */
  valueOf() {
    return this.value
  }

  static createNullObject(name) {
    const variable = new ObjectVariable(name)
    variable.value = null
    return variable
  }
}

export default ObjectVariable
