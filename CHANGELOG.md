# Changelog

# [1.4.0](https://github.com/commonality/archetypes-rules/compare/v1.3.13...v1.4.0) (2026-12-09)

### Features

* **quality:** analyze source code with Sonar ([2cd0214](https://github.com/commonality/archetypes-rules/commit/2cd021440b8fac9858fab65c7c5a3546838e62da))

## [1.3.13](https://github.com/commonality/archetypes-rules/compare/v1.3.12...v1.3.13) (2026-11-24)

### Bug Fixes

* **variable:** stabilize `Operator.isOperator` method ([6cd5267](https://github.com/commonality/archetypes-rules/commit/6cd52678799e6371b0eced50c4817b4bf587b1c1))

## [1.3.12](https://github.com/commonality/archetypes-rules/compare/v1.3.11...v1.3.12) (2026-11-22)

## [1.3.11](https://github.com/commonality/archetypes-rules/compare/v1.3.10...v1.3.11) (2026-11-22)

## [1.3.10](https://github.com/commonality/archetypes-rules/compare/v1.3.9...v1.3.10) (2026-11-19)

## [1.3.9](https://github.com/commonality/archetypes-rules/compare/v1.3.8...v1.3.9) (2026-11-19)

### Bug Fixes

* **publish:** release to NPM ([d2dc005](https://github.com/commonality/archetypes-rules/commit/d2dc00551630916cda01e1250a3f6e29e2045f29))

## [1.3.8](https://github.com/commonality/archetypes-rules/compare/v1.3.7...v1.3.8) (2026-11-19)

## [1.3.7](https://github.com/commonality/archetypes-rules/compare/v1.3.6...v1.3.7) (2026-11-18)

## [1.3.6](https://github.com/commonality/archetypes-rules/compare/v1.3.5...v1.3.6) (2026-11-17)

### Bug Fixes

* **ci:** stop using custom githooks ([1c14de4](https://github.com/commonality/archetypes-rules/commit/1c14de4df3a2e195b53864d0f23ab69a6c5ede66))

## [1.3.5](https://github.com/commonality/archetypes-rules/compare/v1.3.4...v1.3.5) (2026-11-10)


### Bug Fixes

* **licenses:** address documentation flags ([2f9e324](https://github.com/commonality/archetypes-rules/commit/2f9e3249d598a1299a256760ff25b5cb3f079877))

<h1>Change log</h1>

<h2>Table of contents</h2>

<blockquote>

- [1.3.4 (2026-11-09)](#134-2026-11-09)
  - [Defect fixes](#defect-fixes)
- [1.3.3 (2026-11-09)](#133-2026-11-09)
- [1.3.2 (2026-11-09)](#132-2026-11-09)
  - [Defect fixes](#defect-fixes-1)
- [1.3.1 (2026-11-09)](#131-2026-11-09)
  - [Defect fixes](#defect-fixes-2)
- [1.3.0 (2026-11-09)](#130-2026-11-09)
  - [Defect fixes](#defect-fixes-3)
  - [Features](#features)
- [1.2.2 (2020-02-07)](#122-2020-02-07)
- [1.2.1 (2020-02-06)](#121-2020-02-06)
- [1.2.0 (2019-06-19)](#120-2019-06-19)
  - [Features 1.2.0](#features-120)
- [1.1.3 (2019-06-14)](#113-2019-06-14)
- [1.1.2 (2019-06-02)](#112-2019-06-02)
- [1.1.1 (2019-05-21)](#111-2019-05-21)
  - [Defect fixes 1.1.1](#defect-fixes-111)
- [1.1.0 (2019-05-20)](#110-2019-05-20)
  - [Features 1.1.0](#features-110)
- [1.0.20 (2019-05-19)](#1020-2019-05-19)
  - [Build 1.0.20](#build-1020)
- [1.0.19 (2019-05-19)](#1019-2019-05-19)
  - [Build 1.0.19](#build-1019)
- [1.0.18 (2019-05-19)](#1018-2019-05-19)
  - [Build 1.0.18](#build-1018)
- [1.0.17 (2019-05-19)](#1017-2019-05-19)
  - [Build  1.0.17](#build--1017)
- [1.0.16 (2019-05-18)](#1016-2019-05-18)
  - [Build 1.0.16](#build-1016)
- [1.0.15 (2019-05-17)](#1015-2019-05-17)
  - [Build 1.0.15](#build-1015)
- [1.0.14 (2019-05-15)](#1014-2019-05-15)
  - [Build 1.0.14](#build-1014)
- [1.0.13 (2019-05-14)](#1013-2019-05-14)
  - [Build 1.0.13](#build-1013)
- [1.0.12 (2019-05-14)](#1012-2019-05-14)
  - [Build 1.0.12](#build-1012)
- [1.0.11 (2019-05-13)](#1011-2019-05-13)
  - [Build 1.0.11](#build-1011)
- [1.0.10 (2019-05-09)](#1010-2019-05-09)
  - [Build 1.0.10](#build-1010)
- [1.0.9 (2019-05-08)](#109-2019-05-08)
  - [Build 1.0.9](#build-109)
- [1.0.8 (2019-05-08)](#108-2019-05-08)
  - [Build 1.0.8](#build-108)
- [1.0.7 (2019-05-08)](#107-2019-05-08)
  - [Build 1.0.7](#build-107)
- [1.0.6 (2019-05-07)](#106-2019-05-07)
  - [Build 1.0.6](#build-106)
- [1.0.5 (2019-05-07)](#105-2019-05-07)
  - [Build 1.0.5](#build-105)
- [1.0.4 (2019-05-07)](#104-2019-05-07)
  - [Build 1.0.4](#build-104)
- [1.0.3 (2019-05-03)](#103-2019-05-03)
  - [Build 1.0.3](#build-103)
- [1.0.2 (2019-05-02)](#102-2019-05-02)
  - [Build 1.0.2](#build-102)
- [1.0.1 (2019-05-02)](#101-2019-05-02)
- [Refactor](#refactor)
  - [Summary of changes](#summary-of-changes)
- [1.0.0 (2019-04-30)](#100-2019-04-30)
  - [Defect fixes 1.0.0](#defect-fixes-100)
  - [Features 1.0.0](#features-100)

</blockquote>

## [1.3.4](https://github.com/commonality/archetypes-rules/compare/v1.3.3...v1.3.4) <small>(2026-11-09)</small>


### Defect fixes

1. **semantic release:** publish to GitHub's NPM registry
   * ([72a4ccd](https://github.com/commonality/archetypes-rules/commit/72a4ccd556f7decb3ae826be87c5fba2f7a1db0d)),
   * closes
     * [#1](https://github.com/commonality/archetypes-rules/issues/1)
     * [#2](https://github.com/commonality/archetypes-rules/issues/2)
     * [#3](https://github.com/commonality/archetypes-rules/issues/3)
     * [#4](https://github.com/commonality/archetypes-rules/issues/4)
     * [#5](https://github.com/commonality/archetypes-rules/issues/5)
     * [#6](https://github.com/commonality/archetypes-rules/issues/6)
     * [#7](https://github.com/commonality/archetypes-rules/issues/7)
     * [#8](https://github.com/commonality/archetypes-rules/issues/8)
     * [#9](https://github.com/commonality/archetypes-rules/issues/9)
     * [#10](https://github.com/commonality/archetypes-rules/issues/10)
     * [#11](https://github.com/commonality/archetypes-rules/issues/11)
     * [#12](https://github.com/commonality/archetypes-rules/issues/12)
     * [#13](https://github.com/commonality/archetypes-rules/issues/13)
     * [#14](https://github.com/commonality/archetypes-rules/issues/14)
     * [#15](https://github.com/commonality/archetypes-rules/issues/15)
     * [#16](https://github.com/commonality/archetypes-rules/issues/16)
     * [#17](https://github.com/commonality/archetypes-rules/issues/17)

## [1.3.3](https://github.com/commonality/archetypes-rules/compare/v1.3.2...v1.3.3) <small>(2026-11-09)</small>

## [1.3.2](https://github.com/commonality/archetypes-rules/compare/v1.3.1...v1.3.2) <small>(2026-11-09)</small>


### Defect fixes

1. **dev-deps:** update rollup
  ([ce79452](https://github.com/commonality/archetypes-rules/commit/ce7945269ed8cc7297d83e5dccae930dff3aeb5e))
1. **release:** disable ci checks
  ([318f877](https://github.com/commonality/archetypes-rules/commit/318f877291626585222a2a4139c1e76bc9a130c3))

## [1.3.1](https://github.com/commonality/archetypes-rules/compare/v1.3.0...v1.3.1) <small>(2026-11-09)</small>

### Defect fixes

1. **publish:** ensure we can publish to NPM registry
  ([ab0dc6c](https://github.com/commonality/archetypes-rules/commit/ab0dc6c9e0eef98e023aa321e570803c6628d78c))

## [1.3.0](https://github.com/commonality/archetypes-rules/compare/v1.2.2...v1.3.0) <small>(2026-11-09)</small>

### Defect fixes

1. **build:** fix errors during verify-and-release workflow
   * ([8165e0c](https://github.com/commonality/archetypes-rules/commit/8165e0ca179d4c167bfbb2f67f3d4a0e670fb9ec)),
   * closes [#205](https://github.com/commonality/archetypes-rules/issues/205)
2. **ci:** update outdated CI configurations
   * ([#200](https://github.com/commonality/archetypes-rules/issues/200))
   * ([a44c85f](https://github.com/commonality/archetypes-rules/commit/a44c85f205d27b7d409036c2f5a9dbbc10bfc344))
3. **release:** use defined git hooks
   * ([57260a9](https://github.com/commonality/archetypes-rules/commit/57260a95385a9c16d98450d010187644cad38ca6))
4. **release:** verify NPM_TOKEN
   * ([2a47625](https://github.com/commonality/archetypes-rules/commit/2a47625e3bb53db0127a646a4d049e27c89f2e92)),
   * closes [#205](https://github.com/commonality/archetypes-rules/issues/205)

### Features

1. **dist:** build source with tree shaking
   * ([5613d6c](https://github.com/commonality/archetypes-rules/commit/5613d6ca4ff861a875d2ba6c2a57746ff5f74ba6)),
   * closes [#205](https://github.com/commonality/archetypes-rules/issues/205)
1. **license:** Update © years
   * ([aa239c3](https://github.com/commonality/archetypes-rules/commit/aa239c312b074eb51ff033b7e35b54e80fb13e53))

## [1.2.2](https://github.com/commonality/archetypes-rules/compare/v1.2.1...v1.2.2) <small>(2020-02-07)</small>

## [1.2.1](https://github.com/commonality/archetypes-rules/compare/v1.2.0...v1.2.1) <small>(2020-02-06)</small>

## [1.2.0](https://github.com/commonality/archetypes-rules/compare/v1.1.3...v1.2.0) <small>(2019-06-19)</small>

### Features <small>1.2.0</small>

1. **operator:** pass factory and constructor options
   * ([d46ff3a](https://github.com/commonality/archetypes-rules/commit/d46ff3a)),
   * closes [#76](https://github.com/commonality/archetypes-rules/issues/76)

## [1.1.3](https://github.com/commonality/archetypes-rules/compare/v1.1.2...v1.1.3) <small>(2019-06-14)</small>

## [1.1.2](https://github.com/commonality/archetypes-rules/compare/v1.1.1...v1.1.2) <small>(2019-06-02)</small>

## [1.1.1](https://github.com/commonality/archetypes-rules/compare/v1.1.0...v1.1.1) <small>(2019-05-21)</small>

### Defect fixes <small>1.1.1</small>

1. **dist:** import module error
   * ([c22a8ef](https://github.com/commonality/archetypes-rules/commit/c22a8ef)),
   * closes
     * [#38](https://github.com/commonality/archetypes-rules/issues/38)
     * [#38](https://github.com/commonality/archetypes-rules/issues/38)
     * [#38](https://github.com/commonality/archetypes-rules/issues/38)
     * [#35](https://github.com/commonality/archetypes-rules/issues/35)
     * [#36](https://github.com/commonality/archetypes-rules/issues/36)
     * [#37](https://github.com/commonality/archetypes-rules/issues/37)
     * [#39](https://github.com/commonality/archetypes-rules/issues/39)

## [1.1.0](https://github.com/commonality/archetypes-rules/compare/v1.0.20...v1.1.0) <small>(2019-05-20)</small>

### Features <small>1.1.0</small>

1. **variable:** extend string-variable
  ([3e51767](https://github.com/commonality/archetypes-rules/commit/3e51767)),
  closes [#33](https://github.com/commonality/archetypes-rules/issues/33)

## [1.0.20](https://github.com/commonality/archetypes-rules/compare/v1.0.19...v1.0.20) <small>(2019-05-19)</small>

### Build <small>1.0.20</small>

**development-dependency**: bump eslint-config-prettier from 4.2.0 to 4.3.0
(#32)

## [1.0.19](https://github.com/commonality/archetypes-rules/compare/v1.0.18...v1.0.19) <small>(2019-05-19)</small>

### Build <small>1.0.19</small>

**development-dependency**: bump rollup-plugin-node-resolve from 4.2.4 to 5.0.0
(#31)

## [1.0.18](https://github.com/commonality/archetypes-rules/compare/v1.0.17...v1.0.18) <small>(2019-05-19)</small>

### Build <small>1.0.18</small>

**development-dependency**: bump lint-staged from 8.1.6 to 8.1.7 (#29)

## [1.0.17](https://github.com/commonality/archetypes-rules/compare/v1.0.16...v1.0.17) <small>(2019-05-19)</small>

### Build  <small>1.0.17</small>

**development-dependency**: bump rollup from 1.11.3 to 1.12.1 (#30)

## [1.0.16](https://github.com/commonality/archetypes-rules/compare/v1.0.15...v1.0.16) <small>(2019-05-18)</small>

### Build <small>1.0.16</small>

**development-dependency**: bump husky from 2.2.0 to 2.3.0 (#27)

## [1.0.15](https://github.com/commonality/archetypes-rules/compare/v1.0.14...v1.0.15) <small>(2019-05-17)</small>

### Build <small>1.0.15</small>

**development-dependency**: bump prettier from 1.17.0 to 1.17.1 (#26)

## [1.0.14](https://github.com/commonality/archetypes-rules/compare/v1.0.13...v1.0.14) <small>(2019-05-15)</small>

### Build <small>1.0.14</small>

**production-dependency**: bump ow from 0.13.0 to 0.13.1 (#25)

## [1.0.13](https://github.com/commonality/archetypes-rules/compare/v1.0.12...v1.0.13) <small>(2019-05-14)</small>

### Build <small>1.0.13</small>

**production-dependency**: bump fs-extra from 8.0.0 to 8.0.1 (#24)

## [1.0.12](https://github.com/commonality/archetypes-rules/compare/v1.0.11...v1.0.12) <small>(2019-05-14)</small>

### Build <small>1.0.12</small>

1. **production-dependency**: bump @sindresorhus/is from 0.16.0 to 0.17.0 (#23)
1. **production-dependency**: bump fs-extra from 7.0.1 to 8.0.0 (#21)
1. **production-dependency**: bump ow from 0.12.0 to 0.13.0 (#20)
1. **development-dependency**: bump eslint-plugin-prettier from 3.0.1 to 3.1.0
  (#22)
1. **development-dependency**: bump rollup-plugin-node-resolve from 4.2.3 to
  4.2.4 (#19)

## [1.0.11](https://github.com/commonality/archetypes-rules/compare/v1.0.10...v1.0.11) <small>(2019-05-13)</small>

### Build <small>1.0.11</small>

**development-dependency**: bump jsdoc from 3.6.1 to 3.6.2 (#18)

## [1.0.10](https://github.com/commonality/archetypes-rules/compare/v1.0.9...v1.0.10) <small>(2019-05-09)</small>

### Build <small>1.0.10</small>

**development-dependency**: bump all-contributors-cli from 6.3.1 to 6.4.0 (#17)

## [1.0.9](https://github.com/commonality/archetypes-rules/compare/v1.0.8...v1.0.9) <small>(2019-05-08)</small>

### Build <small>1.0.9</small>

1. **development-dependency**: bump eslint-plugin-node from 8.0.1 to 9.0.1 (#11)
1. **development-dependency**: bump jsdoc from 3.5.5 to 3.6.1 (#15)

## [1.0.8](https://github.com/commonality/archetypes-rules/compare/v1.0.7...v1.0.8) <small>(2019-05-08)</small>

### Build <small>1.0.8</small>

**development-dependency**: bump jest from 24.7.1 to 24.8.0 (#16)

## [1.0.7](https://github.com/commonality/archetypes-rules/compare/v1.0.6...v1.0.7) <small>(2019-05-08)</small>

### Build <small>1.0.7</small>

**development-dependency**: bump dictionary-en-us from 2.0.0 to 2.1.1 (#14)

## [1.0.6](https://github.com/commonality/archetypes-rules/compare/v1.0.5...v1.0.6) <small>(2019-05-07)</small>

### Build <small>1.0.6</small>

**development-dependency**: bump @sindresorhus/is from 0.15.0 to 0.16.0 (#13)

## [1.0.5](https://github.com/commonality/archetypes-rules/compare/v1.0.4...v1.0.5) <small>(2019-05-07)</small>

### Build <small>1.0.5</small>

**development-dependency**: bump lint-staged from 8.1.5 to 8.1.6 (#12)

## [1.0.4](https://github.com/commonality/archetypes-rules/compare/v1.0.3...v1.0.4) <small>(2019-05-07)</small>

### Build <small>1.0.4</small>

**development-dependency**: bump rollup from 1.10.1 to 1.11.3 (#10)

## [1.0.3](https://github.com/commonality/archetypes-rules/compare/v1.0.2...v1.0.3) <small>(2019-05-03)</small>

### Build <small>1.0.3</small>

**development-dependency**: bump jest-junit from 6.3.0 to 6.4.0 (#8)

## [1.0.2](https://github.com/commonality/archetypes-rules/compare/v1.0.1...v1.0.2) <small>(2019-05-02)</small>

### Build <small>1.0.2</small>

**development-dependency**: bump husky from 2.1.0 to 2.2.0 (#7)

## [1.0.1](https://github.com/commonality/archetypes-rules/compare/v1.0.0...v1.0.1) <small>(2019-05-02)</small>

## Refactor

**helpers**: reduce complexity (#6, #4)

### Summary of changes

1. test(qa): add sonar scanning
    * Add `sonarqube-scanner` for PR and Refactoring templates
    * Add `dotenv-extended` for 12-factor-style config strategy
    * Replace all copy/paste repo refs with this org/repo

2. test(config): cover env-config

3. refactor(complexity): remove unused functions
    * Replace all possible "lodash.is*" functions with "@sindresorhus/is.*"
    * Remove unused lodash dependencies
    * Reduce variable-factory's cyclomatic complexity

4. docs(readme): fix appveyor badge

5. ci(travis): fix npm-script

6. ci(windows): modify test config and expectations

    * Appveyor is not configured to load secret environment variables, so simply
      check to ensure the key counts match.

    * Appveyor doesn't have as many ENV VARs, so assert with
      "toBeLessThanOrEqual".

## 1.0.0 <small>(2019-04-30)</small>

### Defect fixes <small>1.0.0</small>

1. **dependency:** update audit failures
  ([5957d53](https://github.com/commonality/archetypes-rules/commit/5957d53))

### Features <small>1.0.0</small>

1. **inspection:** add type-inspector
  ([a53cb7d](https://github.com/commonality/archetypes-rules/commit/a53cb7d))
1. **rules:** initial import
  ([77ee7bc](https://github.com/commonality/archetypes-rules/commit/77ee7bc))
