import { isString } from 'es-toolkit/predicate'
import { camelCase } from 'es-toolkit/string'
import ow from 'ow'
import assignTypeTo from '../helpers/assign-type-to'
import typeInspector from '../type-inspector/type-inspector'
import validOperators from './valid-operators.json' with { type: 'json' }

/**
 * @interface
 * @inner
 * @name defaultOptions
 * @property {boolean} [throws = true] Whether to throw an <code>Error</code> if
 * the Operator evaluates to <code>true</code>.
 */
const defaultOptions = {
  throws: true
}

/**
 * (Boolean) <code>Operator</code>s represent specific words, symbols, or
 * logical connectors used to combine, narrow, or broaden search parameters in
 * databases, search engines, and programming.  They function by establishing
 * relationships between keywords or conditions to produce a precise set of
 * results or a <code>true</code>/<code>false</code> value.
 * @memberof archetypes.rules
 * @property {('AFTER' | 'AND' | 'BEFORE' | 'CONFORMS_TO' | 'ENDS_WITH' | 'EQ' |
 * 'EQUAL_TO' | 'EVERY' | 'EXCEEDS_MAX_LENGTH' | 'GREATER_THAN_OR_EQUAL_TO' |
 * 'GREATER_THAN' | 'GT' | 'GTE' | 'HAS_IN' | 'HAS' | 'INCLUDES' |
 * 'INCLUDES_ANY' | 'IS_EMPTY' | 'IS_NOT_EMPTY' | 'IS_ONE_OF' |
 * 'LACKS_MIN_LENGTH' | 'LESS_THAN_OR_EQUAL_TO' | 'LESS_THAN' | 'LT' | 'LTE' |
 * 'MATCH' | 'MATCHES' | 'NEQ' | 'NOT_EQUAL_TO' | 'NOT' | 'OR' | 'SOME' |
 * 'STARTS_WITH' | 'XOR')} name - The name of the archetypes.rules.Operator
 * @property {String} type - The read-only, fully namespaced, canonical name of
 * this Operator, .e.g., "archetypes.rules.Operator".
 */
class Operator {
  /**
   * Create a new Operator.
   * @param {String} name - The name of the boolean Operator.
   * @param {defaultOptions} [options = defaultOptions]
   * @param {boolean} [options.throws = true] Whether to throw an error when an
   * <code>Operator<wbr>.prototype<wbr>.name</code> is invalid.
   */
  constructor(name, options = defaultOptions) {
    Operator.isValid(name, options)
    this.name = name
    assignTypeTo(this)
  }

  /**
   * Converts a method name to camel case.
   * @returns {String} The name of the method/operation as camelCase
   * @example <caption> … </caption>
   *
   * import { Operator } from 'archetypes-rules'
   *
   * const or = new Operator('GREATER_THAN_OR_EQUAL_TO')
   * console.log(or.toOperationName()) // => greaterThanOrEqualTo
   *
   */
  toOperationName() {
    return camelCase(this.toString())
  }

  /**
   * @returns {String} The name of the Operator.
   */
  toString() {
    return this.name
  }

  /**
   * Create a new Operator by name or by passing another Operator instance.
   * @param {(string|Operator.prototype)} nameOrOperator The Operator to
   * (re)create
   * @param {defaultOptions} [options = defaultOptions] Behavioral options for
   * <code>Operators</code>.
   * @param {boolean} [options.throws = true] Whether to throw an error when an
   * <code>Operator<wbr>.prototype<wbr>.name</code> is invalid.
   * @return {Operator} A new <code>Operator</code> instance.
   */
  static factory(nameOrOperator, options = defaultOptions) {
    if (isString(nameOrOperator)) {
      return new Operator(nameOrOperator, options)
    }
    return nameOrOperator
  }

  /**
   * Determine whether an object is an Operator instance.
   * @param {RuleElement} ruleElement - Either an Operator, Proposition, or
   * Variable
   * @returns {boolean}
   */
  static isOperator(ruleElement) {
    ow(ruleElement, 'is-operator', ow.any(ow.object, ow.string))
    if (isString(ruleElement)) {
      return Operator.isValid(ruleElement, { throws: false })
    }
    return ruleElement?.type === typeInspector.OPERATOR
  }

  static isValid(name, options = defaultOptions) {
    if (options.throws) {
      ow(name, 'is-operator-valid', ow.string.oneOf(validOperators))
    }
    return validOperators.includes(name)
  }

  valueOf() {
    return this.toString()
  }
}

export default Operator
