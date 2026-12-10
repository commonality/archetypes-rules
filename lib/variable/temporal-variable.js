import { Temporal } from '@js-temporal/polyfill'
import ow from 'ow'
import Proposition from '../proposition/proposition'
import Variable from './variable'

const assertValidTemporalParameterType = (variable, temporalObjectType) => {
  const param = variable?.value ?? variable
  const valid = parameter =>
    ['Temporal.Duration', 'Temporal.Instant'].includes(
      parameter[Symbol.toStringTag]
    )
  ow(
    param,
    ow.any(
      ow.object.is(param => valid(param)),
      ow.object.is(param => valid(param)),
      ow.object.instanceOf(temporalObjectType)
    )
  )
}

/**
 * A base class for all Temporal*Variable members.
 *
 * @memberof archetypes.rules
 * @extends {archetypes.rules.Variable}
 */
class TemporalVariable extends Variable {
  #temporalObjectType = undefined

  constructor(
    name,
    value = Temporal.Now.instant(),
    temporalObjectType = Temporal.Instant
  ) {
    ow(name, ow.string.nonEmpty)
    assertValidTemporalParameterType(value, temporalObjectType)
    super(name, value)
    this.#temporalObjectType = temporalObjectType
  }

  /**
   * Evaluate whether the current `TemporalVariable`'s value occurs _after_
   * another `TemporalVariable`'s value.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another
   * `TemporalVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of `TemporalVariable`.
   */

  after(variable) {
    assertValidTemporalParameterType(variable, this.#temporalObjectType)
    const AFTER = 1
    const truthValue =
      this.#temporalObjectType.compare(this.value, variable.value) === AFTER
    return Proposition.factory(this, truthValue, variable, 'AFTER')
  }

  /**
   * Evaluate whether the current `TemporalVariable`'s value occurs _before_
   * another `TemporalVariable`'s value.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another
   * `TemporalVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of `TemporalVariable`.
   */

  before(variable) {
    assertValidTemporalParameterType(variable, this.#temporalObjectType)
    const BEFORE = -1
    const truthValue =
      this.#temporalObjectType.compare(this.value, variable.value) === BEFORE
    return Proposition.factory(this, truthValue, variable, 'BEFORE')
  }

  /**
   * Evaluate whether the current `TemporalVariable`'s value occurs _at the same
   * date and time_ as another `TemporalVariable`'s value.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another
   * `TemporalVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of `TemporalVariable`.
   */

  equalTo(variable) {
    assertValidTemporalParameterType(variable, this.#temporalObjectType)
    const truthValue = this.value.equals(variable.value)
    return Proposition.factory(this, truthValue, variable, '===')
  }

  /**
   * A convenient alias method for
   * {@link archetypes.rules.TemporalVariable#equalTo}.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another variable to
   * be compared.
   * @returns {archetypes.rules.Proposition} A unique evaluation with a
   * truth-value.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.TemporalVariable}.
   */

  eq(variable) {
    return this.equalTo(variable)
  }

  /**
   * Evaluate whether the current Variable's value is NOT equal to another
   * Variable's value.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another variable to
   * be compared.
   * @returns {archetypes.rules.Proposition} The result of the qualifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.TemporalVariable}.
   */

  notEqualTo(variable) {
    assertValidTemporalParameterType(variable, this.#temporalObjectType)
    const truthValue = this.value.equals(variable.value) === false
    return Proposition.factory(this, truthValue, variable, '≠')
  }

  /**
   * Alias for {@link archetypes.rules.TemporalVariable#notEqualTo}.
   *
   * @param {archetypes.rules.TemporalVariable} variable - Another variable to
   * be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   * @throws {ArgumentError} An
   * {@link https://github.com/sindresorhus/ow/blob/main/source/argument-error.ts ArgumentError}
   * whenever the `variable` parameter is not an instance of
   * {@link archetypes.rules.TemporalVariable}.
   */

  neq(variable) {
    return this.notEqualTo(variable)
  }
}

export default TemporalVariable
