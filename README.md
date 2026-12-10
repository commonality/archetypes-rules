<h1>@commonalities/archetypes-rules</h1>
<div align="center"><figure>

![banner](./docs/img/archetype-rules-logo.svg)

<figcaption align="left">

Move conditional logic out of source code and database triggers and into a reusable package, where you can be independently store, manage, and share explicit rules, saved as `JSON`. (Grules Rule Language (GRL) support coming soon).

[![NPM version][npm-image]][npm-url] [![The MIT License][license-image]][license-url] [![FOSSA Status][fossa-image]][fossa-url] [![Known Vulnerabilities][vulnerabilities-image]][vulnerabilities-url] [![Security Rating][sonar-status-security-src]][sonar-status-security-url] [![Code coverage badge][src-coverage-badge]][href-coverage] [![Codacy code quality][codacy-image]][codacy-url] [![Reliability Rating][sonar-status-reliability-src]][sonar-status-reliability-url] [![Maintainability Rating][sonar-status-maintainability-src]][sonar-status-maintainability-url] [![Technical Debt Rating][sonar-status-tech-debt-src]][sonar-status-tech-debt-url]

</figcaption></figure></div>

<a name="toc"></a>

<h2>Table of Contents</h2>

<!-- toc -->

- [1. Overview](#1-overview)
  - [1.1. `Rules`](#11-rules)
  - [1.2. `RuleElements`](#12-ruleelements)
    - [1.2.1. `Propositions`](#121-propositions)
    - [1.2.2. `Variables`](#122-variables)
    - [1.2.3. `Operators`](#123-operators)
  - [1.3. `RuleContexts` (aka "facts")](#13-rulecontexts-aka-facts)
  - [1.4. `Rules` evaluate `RuleContexts`/`Facts`](#14-rules-evaluate-rulecontextsfacts)
- [2. Installation](#2-installation)
- [3. Usage](#3-usage)
  - [3.1. Example 1: Is this customer eligible for a discount](#31-example-1-is-this-customer-eligible-for-a-discount)
  - [3.2. Example 2: Group discount for six or more people](#32-example-2-group-discount-for-six-or-more-people)
  - [3.3. Example 3: Is an airline passenger eligible for an upgrade?](#33-example-3-is-an-airline-passenger-eligible-for-an-upgrade)
- [4. API](#4-api)
- [5. Maintainers](#5-maintainers)
- [6. Contributions](#6-contributions)
- [7. License](#7-license)

<!-- tocstop -->

<!-- tocend -->

## 1. Overview

<figure><figcaption>

Figure 1: **Class diagram for the `archetypes.rules` namespace.**

</figcaption>

![archetype.rules namespace class diagram][archetypes-rules-overview]

</figure>

### 1.1. `Rules`

`archetypes-rules` models Boolean logic. Instead of writing conditionals like
<samp>if / else if / else</samp>, you can instead create Rules that describe and
evaluate Facts (aka, RuleContexts).

Rules are explicit constraints that govern actions. Rules evaluate Facts, or
RuleContexts.

Rules are defined with⏤and stored as⏤JSON.

### 1.2. `RuleElements`

Rules contain one or more RuleElements. There are three types of `RuleElements`:
`Propositions`, `Operators`, and `Variables`.

#### 1.2.1. `Propositions`

**Propositions** are statements that are either, `true`, `false`, or `null`
(unknown). [_Learn
more..._](https://github.com/commonality/archetypes-rules/wiki/Propositions)

#### 1.2.2. `Variables`

**Variables** are symbols that represent the value of something. [_Learn
more..._](https://github.com/commonality/archetypes-rules/wiki/Variables)

#### 1.2.3. `Operators`

**Operators**: Boolean, comparison, and quantifier operators.

### 1.3. `RuleContexts` (aka "facts")

`RuleContexts` are facts, stored as JSON in files, databases, etc.

### 1.4. `Rules` evaluate `RuleContexts`/`Facts`

`Rules` evaluate `RuleContexts`. During evaluation, we determine whether a
`RuleContext`/`Fact` complies with a `Rule` returning a `Proposition` that tells us whether a given set of facts conform to
the defined `Rule`.

> [!TIP]
> `RuleElements` are evaluated using [Reverse Polish Notation (RPN)](https://en.wikipedia.org/wiki/Reverse_Polish_notation). See the [examples in section 3](#3-usage) for details.

<small>[⬆︎ toc](#toc)</small>

## 2. Installation

**archetype-rules** uses [**pnpm** ![External
link][octicon-link-external]](https://pnpm.io) as its package manager.

```sh
pnpm add @commonalities/archetypes-rules
```

<small>[⬆︎ toc](#toc)</small>

## 3. Usage

### 3.1. Example 1: Is this customer eligible for a discount

Suppose we have a very simple rule that checks whether a customer is eligible
for a discount. In order to be eligible, the customer simply needs to be a Gold
Card holder.

<figure><figcaption>

Figure 3.1–1: **A simple Rule with one Proposition.**

</figcaption>

```javascript
import { archetypes } from '@commonalities/archetypes-rules'
const { Rule, RuleContext } = archetypes.rules

// Create the rule
const rule = new Rule(
  'eligibleForDiscount'
)

// Add a `Proposition`, i.e., a statement that
// has a value of `true` or `false`
rule.addProposition(
  'customerIsGoldCardHolder', true
)

// Create a `RuleContext`, i.e., a "Fact"
const ruleContext = new RuleContext(
  'customer-uuid'
)

// Provide the truth statement as to whether the
// actual customer has a Gold Card
ruleContext.addProposition(
  'customerIsGoldCardHolder', true
)

// Evaluate
const result = rule.evaluate(ruleContext)

// Log the resulting Proposition
console.log(result)
// => Proposition { name: 'customerIsGoldCardHolder', value: true, type:
//   'archetypes.rules.Proposition' }
```

</figure>

### 3.2. Example 2: Group discount for six or more people

Say you provide a discount to a group of six or more people:

<figure><figcaption>

Figure 3.2–1: **A simple Rule with two Variables.**

</figcaption>

```javascript
import { archetypes } from '@commonalities/archetypes-rules'
const { Rule, RuleContext } = archetypes.rules

// Create the rule
const rule = new Rule(
  'eligible-for-group-discount'
)

// Declare a "placeholder" variable for the actual number of people
// (This value will be retrieved from the RuleContext)
rule.addVariable(
  'actual-num-people', 'NULL_NUMBER_VARIABLE'
)

// Declare the minimum number of people required for discount
rule.addVariable(
  'min-num-people', 6
)

// Compare the two, i.e.,
// actual-num-people >= min-num-people
rule.addOperator('GREATER_THAN_OR_EQUAL_TO')

// Create a RuleContext, i.e., a "Fact"
const ruleContext = new RuleContext(
  'eligible-for-group-discount-fact'
)

// How many people are there?
ruleContext.addVariable(
  'actual-num-people', 5
)

// Declare the "placeholder" minimun number of people required for discount
// (This value will be retrieved from the Rule)
ruleContext.addVariable(
  'min-num-people', 'NULL_NUMBER_VARIABLE'
)

// Evaluate
const result = rule.evaluate(ruleContext)

// Log the resulting Proposition
console.log(result)
// OUTPUT:
// Proposition statement =
// (actualNumPeople >= minNumPeople), value = false
```

</figure>

### 3.3. Example 3: Is an airline passenger eligible for an upgrade?

In this example, we’re determining whether a given airline passenger is eligible
to have their coach seat upgraded to a first-class seat. In order to be
eligible, a passenger must:

1. Be in economy class now and either
   - Hold a Gold member card or
   - Hold a Silver member card and
1. Their carry-on luggage must be less than or equal to 15.0 pounds.

In order to determine this, we must compare a passenger’s facts with our rule.

<figure><figcaption>

Figure 3.3–1: **A moderately complex rule** exmaple.

</figcaption>

```javascript
import { archetypes } from '@commonalities/archetypes-rules'
const { Rule, RuleContext } = archetypes.rules

// Create the rule
const rule = new Rule('eligible-for-upgrade')

// Populate the rule using method chaining
rule
  .addProposition('passenger-is-economy', true)
  .addProposition('passenger-is-gold-card-holder', true)
  .addProposition('passenger-is-silver-card-holder', true)
  .addOperator('OR')
  .addOperator('AND')
  .addVariable('passenger-carry-on-baggage-weight', 'NULL_NUMBER_VARIABLE')
  .addVariable('passenger-carry-on-baggage-allowance', 15.0)
  .addOperator('LESS_THAN_OR_EQUAL_TO')
  .addOperator('AND')

// Create the RuleContext
const fact = new RuleContext('eligibleForUpgradeFact')

// Load it with the facts about the passenger
fact
  .addProposition('passengerIsEconomy', true)
  .addProposition('passengerIsGoldCardHolder', true)
  .addProposition('passengerIsSilverCardHolder', false)
  .addVariable('passenger-carry-on-baggage-weight', 10.0)
  .addVariable('passenger-carry-on-baggage-allowance', 'NULL_NUMBER_VARIABLE')

// Log the resulting Proposition
console.log(rule.evaluate(fact))
// => Proposition statement = ( (passengerIsEconomy AND
// (passengerIsGoldCardHolder OR passengerIsSilverCardHolder) ) AND (
//  passenger-carry-on-baggage-weight <= passenger-carry-on-baggage-allowance )
// ), value = true
```

</figure>

<small>[⬆︎ toc](#toc)</small>

## 4. API

For comprehensive documentation, please see the [GitHub pages for @commonalities/archetypes-rules](https://commonality.github.io/archetypes-rules/).

## 5. Maintainers

The following people maintain this product repository.

1. [@gregswindle](https://github.com/gregswindle)
1. [@zaira-ardor](https://github.com/zaira-ardor)

> [!NOTE]
>
> The [Maintainer Guide](./docs/maintainer-guide/README.md) describes how we develop and release **archetype-rules** (and has useful information for Maintainers and Trusted Committers).

<small>[⬆︎ toc](#toc)</small>

## 6. Contributions

[![GitHub Contributors](https://img.shields.io/github/contributors/commonality/archetypes-rules.svg?style=social)](https://github.com/commonality/archetypes-rules/graphs/contributors)・[![GitHub](https://img.shields.io/github/stars/commonality/archetypes-rules.svg?style=social)](https://github.com/commonality/archetypes-rules)・[![GitHub](https://img.shields.io/github/forks/commonality/archetypes-rules.svg?style=social)](https://github.com/commonality/archetypes-rules/network)

💛 We gratefully accept [Pull Requests][pr-url]. Here's what you need to know to get started.

Before submitting a Pull Request, please review our:

- [Code of Conduct](code-of-conduct.md)
- [Contributing Aggreement](CONTRIBUTING.md)
- [Developer Guide](docs/developer-guide#README.md)
- [Maintainer/Trusted Committer Guide](docs/maintainer-guide#readme)
- [Architecture Decision Records](docs/adr#readme)

<small>[![Back to Table of contents][octicon-triangle-up][toc]](#toc)</small>

## 7. License

[MIT](LICENSE) © 2019–2026 Greg Swindle.

View the latest [**detailed legal NOTICE** report ![External link][octicon-link-external]][fossa-legal-notice-url].

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2Fcommonality%2Farchetypes-rules.svg?type=large&issueType=license)](https://app.fossa.com/projects/git%2Bgithub.com%2Fcommonality%2Farchetypes-rules?ref=badge_large&issueType=license)

<small>[⬆︎ toc](#toc)</small>

<!-- ⛔️ Do not remove this line or anything under it. ⛔️  -->

<!-- Link and image refs -->

[src-coverage-badge]:
    https://app.codacy.com/project/badge/Coverage/28d1bcd9d85a4c27acb6b9ba5fc8481a
[href-coverage]: https://app.codacy.com/gh/commonality/archetypes-rules/coverage
[archetypes-rules-overview]:
    https://raw.githubusercontent.com/commonality/archetypes-rules/refs/heads/main/docs/assets/archetypes.rules-overview.svg
    'Class diagram for archetypes.rules'
[codacy-image]:
  https://app.codacy.com/project/badge/Grade/28d1bcd9d85a4c27acb6b9ba5fc8481a
[codacy-url]:
  https://app.codacy.com/gh/commonality/archetypes-rules/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade
[fossa-image]:
  https://app.fossa.com/api/projects/git%2Bgithub.com%2Fcommonality%2Farchetypes-rules.svg?type=shield&issueType=license
[fossa-legal-notice-url]:
  https://app.fossa.com/projects/git%2Bgithub.com%2Fcommonality%2Farchetypes-rules?utm_source=share_link
[fossa-url]:
  https://app.fossa.com/projects/git%2Bgithub.com%2Fcommonality%2Farchetypes-rules?ref=badge_shield&issueType=license
[license-image]: https://img.shields.io/badge/license-MIT-blue.svg
[license-url]: http://opensource.org/licenses/MIT
[npm-image]: https://img.shields.io/npm/v/@commonalities/archetypes-rules.svg
[npm-url]: https://npmjs.org/package/@commonalities/archetypes-rules
[pr-url]: https://github.com/commonality/archetypes-rules/pulls 'View
    @commonalities/archetypes-rules Pull Requests'
[sonar-status-maintainability-src]:
    https://sonarcloud.io/api/project_badges/measure?project=commonality_archetypes-rules&metric=sqale_rating
    'Maintainability metrics'
[sonar-status-maintainability-url]:
    https://sonarcloud.io/component_measures?metric=sqale_rating&id=commonality_archetypes-rules
<!-- [sonar-status-quality-gate-src]:
    https://sonarcloud.io/api/project_badges/measure?project=commonality_archetypes-rules&metric=alert_status
    'Quality gate metrics'
[sonar-status-quality-gate-url]:
    https://sonarcloud.io/summary/new_code?id=commonality_archetypes-rules -->
[sonar-status-reliability-src]:
    https://sonarcloud.io/api/project_badges/measure?project=commonality_archetypes-rules&metric=reliability_rating
[sonar-status-reliability-url]:
    https://sonarcloud.io/component_measures?metric=reliability_rating&id=commonality_archetypes-rules
[sonar-status-security-src]:
    https://sonarcloud.io/api/project_badges/measure?project=commonality_archetypes-rules&metric=security_rating
[sonar-status-security-url]:
    https://sonarcloud.io/component_measures?metric=security_rating&id=commonality_archetypes-rules
[sonar-status-tech-debt-src]:
    https://sonarcloud.io/api/project_badges/measure?project=commonality_archetypes-rules&metric=sqale_index
[sonar-status-tech-debt-url]:
    https://sonarcloud.io/component_measures?metric=sqale_index&id=commonality_archetypes-rules

[vulnerabilities-image]:
  https://snyk.io/test/github/commonality/archetypes-rules/badge.svg?&targetFile=package.json
[vulnerabilities-url]:
  https://snyk.io/test/github/commonality/archetypes-rules?targetFile=package.json

<!-- Octicon img references  -->

[octicon-link-external]:
    https://cdnjs.cloudflare.com/ajax/libs/octicons/8.3.0/svg/link-external.svg
[octicon-triangle-up]:
  https://cdnjs.cloudflare.com/ajax/libs/octicons/8.3.0/svg/triangle-up.svg
