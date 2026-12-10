import { Temporal } from '@js-temporal/polyfill'
import ow from 'ow'
import Proposition from '../proposition/proposition'
import TemporalVariable from './temporal-variable'

const assertIsTemporalPlainDateTimeVariable = variable => {
  ow(
    variable,
    'is-temporal-plain-date-time-variable',
    ow.object.instanceOf(TemporalPlainDateTimeVariable)
  )
}

const defaultTemporalPlainDateTimeShape = {
  year: ow.number,
  month: ow.number,
  day: ow.number,
  hour: ow.any(ow.absent.number, ow.undefined),
  minute: ow.any(ow.absent.number, ow.undefined),
  second: ow.any(ow.absent.number, ow.undefined),
  millisecond: ow.any(ow.absent.number, ow.undefined),
  microsecond: ow.any(ow.absent.number, ow.undefined),
  nanosecond: ow.any(ow.absent.number, ow.undefined),
  calendar: ow.string.oneOf([
    'buddhist',
    'chinese',
    'coptic',
    'dangi',
    'ethioaa',
    'ethiopic',
    'gregory',
    'hebrew',
    'indian',
    'islamic-civil',
    'islamic-tbla',
    'islamic-umalqura',
    'iso8601',
    'japanese',
    'persian',
    'roc'
  ])
}

/**
 * @memberOf archetypes.rules.TemporalPlainDateTime
 * @inner
 * @name defaultTemporalPlainDateTimeParams
 * @property {number} [year = new Date().getFullYear()] - A number, truncated to
 * an integer, representing the year in the ISO calendar system.
 * @property {number} [month = (new Date().getMonth() + 1)] - A number,
 * truncated to an integer, representing the month in the ISO calendar system.
 * @property {number} [day = new Date().getDate()] - A number, truncated to an
 * integer, representing the day of the month in the ISO calendar system.
 * @property {number} [hour = 0] - A number, truncated to an integer,
 * representing the hour component.
 * @property {number} [minute = 0] - A number, truncated to an integer,
 * representing the minute component.
 * @property {number} [second = 0] - A number, truncated to an integer,
 * representing the second component.
 * @property {number} [millisecond = 0] - A number, truncated to an integer,
 * representing the millisecond component.
 * @property {(number|undefined)} [microsecond = undefined] - A number,
 * truncated to an integer, representing the microsecond component.
 * @property {(number|undefined)} [nanosecond = undefined] - A number, truncated
 * to an integer, representing the nanosecond component.
 * @property {String} [calendar = 'iso8601'] - A string representing the
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal#calendars calendar}
 * to use. See
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/supportedValuesOf#supported_calendar_types `Intl.supportedValuesOf()`}
 * for a list of commonly supported calendar types. Defaults to `"iso8601"`.
 * Note that irrespective of the `calendar`, the `year`, `month`, and `day` must
 * be in the ISO 8601 calendar system.
 */
const defaultTemporalPlainDateTimeParams = (() => {
  const orderedPropertyValues = (() => {
    const date = new Date()
    const TIMEZONE_INDICATOR = 'Z'
    const isoDate = date.toISOString().replace(TIMEZONE_INDICATOR, '')
    const delimeters = /[-|T|:|.]/g
    return isoDate.split(delimeters).map(Number)
  })()
  const [year, month, day, hour, minute, second, millisecond] =
    orderedPropertyValues
  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
    millisecond,
    microsecond: undefined,
    nanosecond: undefined,
    calendar: 'iso8601'
  }
})()

const validOrderedProperties = [
  'year',
  'month',
  'day',
  'hour',
  'minute',
  'second',
  'millisecond',
  'microsecond',
  'nanosecond',
  'calendar'
]

const toParameters = literal => {
  const propertyNameValuePairs = validOrderedProperties.map(name => {
    const value = literal[name]
    return [name, value]
  })
  const params = new Map(propertyNameValuePairs).values()
  return Array.from(params)
}

/**
 * ⓘ A calendar date and time, but no timezone.
 *
 * A
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime `Temporal.PlainDateTime`}
 * is essentially the combination of a
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate `Temporal.PlainDate`}
 * and a
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime `Temporal.PlainTime`}.
 * Because the date and time information don't have much interaction, all
 * general information about date properties is documented in the PlainDate
 * object, and all general information about time properties is documented in
 * the PlainTime object.
 *
 * If the date-time represents a specific instant that should remain invariant
 * across time zones, you should use the
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime `Temporal.ZonedDateTime`}
 * object instead. Use `Temporal.PlainDateTime` when you need to represent an
 * event happening at a specific wall-clock time that may be a different instant
 * in different time zones.
 *
 * @memberof archetypes.rules
 * @extends {archetypes.rules.TemporalVariable}
 * @property {String} name - The `Temporal.PlainDateTime`'s identifier.
 * @property {Object} [value = defaultTemporalPlainDateTimeParams] - A
 * `Temporal.PlainDateTime` object.
 */
class TemporalPlainDateTimeVariable extends TemporalVariable {
  /**
   * @construct
   * @param {String} name - The `Temporal.PlainDateTime`'s identifier.
   * @param {Object} [value = defaultTemporalPlainDateTimeParams] - A
   * `Temporal.PlainDateTime` object.
   * @param {number} [value.year = new Date().getFullYear()] - A number,
 * truncated to an integer, representing the `year` in the ISO calendar system.
   * @param {number} [value.month = (new Date().getMonth() + 1)] - A number,
     truncated to an integer, representing the `month` in the ISO calendar
     system.
   * @param {number} [value.day = new Date().getDate()] - A number, truncated to
     an integer, representing the `day` of the `month` in the ISO calendar
     system.
   * @param {(number|undefined)} [value.hour] - A number, truncated to an
     integer, representing the `hour` component.
   * @param {(number|undefined)} [value.minute] - A number, truncated to an
     integer, representing the `minute` component.
   * @param {(number|undefined)} [value.second] - A number, truncated to an
     integer, representing the `second` component.
   * @param {(number|undefined)} [value.millisecond] - A number, truncated to an
     integer, representing the `millisecond` component.
   * @param {(number|undefined)} [value.microsecond] - A number, truncated to an
     integer, representing the `microsecond` component.
   * @param {(number|undefined)} [value.nanosecond] - A number, truncated to an
     integer, representing the `nanosecond` component.
   * @param {('buddhist' | 'chinese' | 'coptic' | 'dangi' | 'ethioaa' |
     'ethiopic' | 'gregory' | 'hebrew' | 'indian' | 'islamic-civil' |
     'islamic-tbla' | 'islamic-umalqura' | 'iso8601' | 'japanese' | 'persian' |
     'roc')} [value.calendar = 'iso8601'] - A
   * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/supportedValuesOf#supported_calendar_types supported CALENDAR_ID}.
   *
   * @example
   * import { archetypes } from '@commonlities/archetypes-rules'
   * const { TemporalPlainDateTimeVariable } = archetypes.rules *
   * const variable = new TemporalPlainDateTimeVariable('plain-date-time', {
   *   year: 2025,
   *   month: 10,
   *   day: 28,
   *   hour: 1,
   *   minute: 30,
   *   second: 30,
   *   millisecond: 0,
   *   microsecond: 0,
   *   nanosecond: 0,
   *   calendar: 'iso8601'
   * })
   */

  constructor(name, value = defaultTemporalPlainDateTimeParams) {
    const params = {
      ...defaultTemporalPlainDateTimeParams,
      ...value
    }
    ow(params, ow.object.exactShape(defaultTemporalPlainDateTimeShape))

    const plainDateTimeValue = new Temporal.PlainDateTime(
      ...toParameters(params)
    )
    super(name, plainDateTimeValue, Temporal.PlainDateTime)
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _after_ another `TemporalPlainDateTimeVariable`'s value.
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  after(variable) {
    assertIsTemporalPlainDateTimeVariable(variable)
    const AFTER = 1
    const value =
      Temporal.PlainDateTime.compare(this.value, variable.value) === AFTER
    return Proposition.factory(this, value, variable, 'AFTER')
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _before_ another `TemporalPlainDateTimeVariable`'s value.
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  before(variable) {
    assertIsTemporalPlainDateTimeVariable(variable)
    const BEFORE = -1
    const value =
      Temporal.PlainDateTime.compare(this.value, variable.value) === BEFORE
    return Proposition.factory(this, value, variable, 'BEFORE')
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _at the same date and time_ as another `TemporalPlainDateTimeVariable`'s
   * value.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  equalTo(variable) {
    assertIsTemporalPlainDateTimeVariable(variable)
    const SAME = 0
    const value =
      Temporal.PlainDateTime.compare(this.value, variable.value) === SAME
    return Proposition.factory(this, value, variable, '===')
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _after_ another `TemporalPlainDateTimeVariable`'s value.
   *
   * ⓘ This method is effectively an alias of the `after` method.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  greaterThan(variable) {
    const { value } = this.after(variable)
    return Proposition.factory(this, value, variable, '>')
  }

  /**
   * A shortened alias for
   * {@link archetypes.rules.TemporalPlainDateTimeVariable#greaterThan}.
   *
   * @override
   * @instance
   */
  gt(variable) {
    return this.greaterThan(variable)
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _after_ or _at the same date and time_ as another
   * `TemporalPlainDateTimeVariable`'s value.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  greaterThanOrEqualTo(variable) {
    const { value } = this.after(variable).or(this.eq(variable))
    return Proposition.factory(this, value, variable, '≥')
  }

  /**
   * A shortened alias for
   * {@link archetypes.rules.TemporalPlainDateTimeVariable#greaterThanOrEqualTo}.
   *
   * @override
   * @instance
   */
  gte(variable) {
    return this.greaterThanOrEqualTo(variable)
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _before_ another `TemporalPlainDateTimeVariable`'s value.
   *
   * ⓘ This method is effectively an alias of the `before` method.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  lessThan(variable) {
    const { value } = this.before(variable)
    return Proposition.factory(this, value, variable, '<')
  }

  /**
   * A shortened alias for
   * {@link archetypes.rules.TemporalPlainDateTimeVariable#lessThan}.
   *
   * @override
   * @instance
   */
  lt(variable) {
    return this.lessThan(variable)
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value occurs
   * _before_ or _at the same date and time_ as another
   * `TemporalPlainDateTimeVariable`'s value.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * `TemporalPlainDateTimeVariable` to be compared.
   * @returns {archetypes.rules.Proposition} The result of the quantifier
   * comparision.
   */

  lessThanOrEqualTo(variable) {
    const { value } = this.before(variable).or(this.eq(variable))
    return Proposition.factory(this, value, variable, '⩽')
  }

  /**
   * A shortened alias for
   * {@link archetypes.rules.TemporalPlainDateTimeVariable#lessThanOrEqualTo}.
   *
   * @override
   * @instance
   */
  lte(variable) {
    return this.lessThanOrEqualTo(variable)
  }

  /**
   * Evaluate whether the current `TemporalPlainDateTimeVariable`'s value _is
   * not equal to_ another `TemporalPlainDateTimeVariable`'s value.
   *
   * @override
   * @instance
   *
   * @param {archetypes.rules.TemporalPlainDateTimeVariable} variable - Another
   * TemporalPlainDateTimeVariable to be compared.
   * @returns {archetypes.rules.Proposition} The result of the qualifier
   * comparision.
   */

  notEqualTo(variable) {
    const value = this.eq(variable).value === false
    return Proposition.factory(this, value, variable, '≠')
  }

  /**
   * A shortened alias for
   * {@link archetypes.rules.TemporalPlainDateTimeVariable#notEqualTo}.
   *
   * @override
   * @instance
   */
  neq(variable) {
    return this.notEqualTo(variable)
  }

  static createNullObject(name, value = defaultTemporalPlainDateTimeParams) {
    const variable = new TemporalPlainDateTimeVariable(name, value)
    variable.value = null
    return variable
  }
}

export default TemporalPlainDateTimeVariable
