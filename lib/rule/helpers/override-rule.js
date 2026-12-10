import ow from 'ow'
import Proposition from '../../proposition/proposition'
import RuleContext from '../../rule-context/rule-context'
import RuleOverride from '../../rule-override/rule-override'

const overrideRule = (ruleName, ruleContext, ruleOverride) => {
  ow(ruleName, 'is-string', ow.string)
  ow(ruleContext, 'is-fact', ow.object.instanceOf(RuleContext))
  ow(ruleOverride, 'is-rule-override', ow.object.instanceOf(RuleOverride))

  const name = `OVERRIDE: ${ruleName}, value = ${ruleOverride.value}. REASON: ${ruleOverride.toString()}`
  const { value } = ruleOverride
  return new Proposition(name, value)
}

export default overrideRule
