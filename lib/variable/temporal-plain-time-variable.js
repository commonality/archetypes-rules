// ⓘ Just a time: no date, no timezone.

import { Temporal } from '@js-temporal/polyfill'
import ow from 'ow'
import TemporalVariable from './temporal-variable'

const defaultInfoShape = {
  hour: ow.any(ow.number.inRange(0, 23), ow.undefined),
  minute: ow.any(ow.number.inRange(0, 59), ow.undefined),
  second: ow.any(ow.number.inRange(0, 59), ow.undefined),
  millisecond: ow.any(ow.absent.number.inRange(0, 999), ow.undefined),
  microsecond: ow.any(ow.absent.number.inRange(0, 999), ow.undefined),
  nanosecond: ow.any(ow.absent.number.inRange(0, 999), ow.undefined)
}

const assertValidParameterType = variable => {
  const value = variable?.value ?? variable
  ow(
    value,
    ow.any(
      ow.object.exactShape(defaultInfoShape),
      ow.object.instanceOf(Temporal.PlainTime),
      ow.object.instanceOf(Temporal.PlainTime),
      ow.object.instanceOf(Temporal.ZonedDateTime),
      ow.string
    )
  )
}

const defaultOptions = {
  overflow: 'constrain'
}

/**
 * The
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime `Temporal.PlainTime`}
 * object represents a time without a date or time zone; for example, a
 * recurring event that happens at the same time every day. It is fundamentally
 * represented as a combination of _hour_, _minute_, _second_, _millisecond_,
 * _microsecond_, and _nanosecond_ values.
 *
 * A `PlainTime` is essentially the time part of a `Temporal.PlainTime` object,
 * with the date information removed. Because the date and time information
 * don't have much interaction, all general information about time properties is
 * documented here.
 *
 * ## RFC 9557 format
 *
 * `PlainTime` objects can be serialized and parsed using the RFC 9557 format,
 * an extension to the ISO 8601 / RFC 3339 format. The string has the following
 * form:
 *
 * ```plain
 * HH:mm:ss.sssssssss
 * ```
 *
 * <dl>
 * <dt><code>HH</code>
 * <dd>A two-digit number from <samp>00</samp> to <samp>23</samp>. It may be :
 * prefixed by the time designator `T` or `t`.<p>
 *
 * </dd>
 *
 * <dt><code>mm</code> <small>(optional)</small>
 * <dd>A two-digit number from <samp>00</samp> to <samp>59</samp>.
 * Defaults to <samp>00</samp>.<p>
 *
 * </dd>
 *
 * <dt><code>ss.sssssssss</code> <small>(optional)</small>
 * <dd>
 *
 * A two-digit number from <samp>00</samp> to <samp>59</samp>. May optionally be
 * followed by a `.` or `,` and one to nine digits. Defaults to <samp>00</samp>.
 * The `HH`, `mm`, and `ss` components can be separated by `:` or nothing. You
 * can omit either just `ss` or both `ss` and `mm`, so the time can be one of
 * three forms: `HH`, `HH:mm`, or `HH:mm:ss.sssssssss`.
 *
 * </dd></dl>
 *
 * As an input, you may optionally include the date, offset, time zone
 * identifier, and calendar, in the same format as PlainTime, but they will be
 * ignored. A date-only string will be rejected. Other annotations in the
 * [key=value] format are also ignored, and they must not have the critical
 * flag.
 *
 * When serializing, you can configure the fractional second digits.
 *
 * @memberof archetypes.rules
 * @extends {archetypes.rules.TemporalVariable}
 * @property {String} name - The `Temporal.PlainTime`'s identifier.
 * @property {Object} [value = new Temporal.PlainTime()] - A
 * `Temporal.PlainTime` object.
 */
class TemporalPlainTimeVariable extends TemporalVariable {
  /**
   * Creates a new Temporal.PlainTime object by directly supplying the
   * underlying data.
   *
   * @construct
   * @param {String} name - The identifier for a `Temporal.PlainTime` variable.
   * @param
   * {(defaultInfoShape|string|Temporal.PlainTime|Temporal.PlainTime|Temporal.ZonedDateTime)}
   * [value = new Temporal.PlainTime()] - The `Temporal.PlainTime` object.
   */
  constructor(
    name,
    value = new Temporal.PlainTime(),
    options = defaultOptions
  ) {
    ow(name, ow.string.nonEmpty)
    assertValidParameterType(value)
    const opts = { ...defaultOptions, ...options }
    const plainTime = Temporal.PlainTime.from(value, opts)
    super(name, plainTime, Temporal.PlainTime)
  }

  after(variable) {
    assertValidParameterType(variable)
    return super.after(variable)
  }

  before(variable) {
    assertValidParameterType(variable)
    return super.before(variable)
  }

  equalTo(variable) {
    assertValidParameterType(variable)
    return super.equalTo(variable)
  }

  eq(variable) {
    return this.equalTo(variable)
  }

  notEqualTo(variable) {
    assertValidParameterType(variable)
    return super.notEqualTo(variable)
  }

  neq(variable) {
    assertValidParameterType(variable)
    return super.neq(variable)
  }
}

export default TemporalPlainTimeVariable
