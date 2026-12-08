# deverything

## 6.1.1

### Patch Changes

- e60f2c7: `setObjectPath` no longer allows prototype pollution. A path such as `"__proto__.polluted"` used to write onto `Object.prototype`, adding the property to every object in the process; a path with a `__proto__`, `constructor` or `prototype` segment now throws. It also no longer writes into an object inherited from a prototype: it creates an own object instead.

## 6.1.0

### Minor Changes

- 23a1708: Fix and tighten five helpers:
  - `extractEmailDomain` splits on the last `@` (a quoted local part may contain one), and trims and lowercases the domain.
  - `isEmail` must match the whole string: it used to accept any string containing an address, such as `"hello user@example.com"`. It no longer backtracks polynomially on strings with many dots, rejects empty domain labels (`a@b..c`), and now takes any value and is a type guard (`arg is string`).
  - `chunkArray` takes a readonly array and throws a `RangeError` for a size that is not a positive integer, which used to loop forever.
  - `clamp` no longer throws a `ReferenceError` where there is no `process` global (browsers) when `max < min`.
  - `groupByKey` is typed as a record keyed by the key's values (it was keyed by the item's keys) and takes a readonly array; `omit` returns `Omit<T, K>` instead of `Partial<T>` and takes a readonly key list.

### Patch Changes

- improvements

## 6.0.1

### Patch Changes

- fix isUUID
- 439bf4f: `isUUID` follows RFC 9562: it accepts versions 6, 7 and 8 and the Nil and Max UUIDs, which it used to reject. It now takes any value and is a type guard (`arg is string`), returning false for non-strings.
- 9252f68: Clarify that `randomAlphaNumericCode`, `randomNumericCode` and `randomPassword` use `Math.random` and are for tests and fixtures only, not real verification codes, reference codes or passwords.

## 6.0.0

### Major Changes

- c5af34b: drop `randomUUID` in favour of `incrementalUUID`. It is a counter-based test fixture, not a random id, and the old name led to it being used for production ids.

## 5.10.0

### Minor Changes

- 72fd433: roundToEven

## 5.9.0

### Minor Changes

- added formatCountryName

## 5.8.1

### Patch Changes

- locale

## 5.8.0

### Minor Changes

- formatInitials

## 5.6.0

### Minor Changes

- formatSlug

## 5.5.3

### Patch Changes

- chunk graphemes

## 5.5.2

### Patch Changes

- sign

## 5.5.1

### Patch Changes

- fix typo

## 5.5.0

### Minor Changes

- sortBySortedKeys

## 5.4.0

### Minor Changes

- formatFileSize

## 5.3.1

### Patch Changes

- escape sql pattern

## 5.3.0

### Minor Changes

- deprecated chunkedAsync
- deplecated chunkedDynamic
- added getCountryName
- added getFlagEmoji
- added paginationToSkipTake
- added skipTakeToPagination

## 5.2.0

### Minor Changes

- email domain

## 5.1.0

### Minor Changes

- Add `minCharacters` option to `randomParagraph` — ensures the generated paragraph meets a minimum character length by adding words beyond `maxWords`, while still respecting `maxCharacters` as an upper bound.

## 5.0.0

### Major Changes

- dropped and added, so major version
  - `bucketSortedDates` REMOVED
  - `objectDiff` REMOVED
  - parseArray and parsePrimitive added

## 4.10.2

### Patch Changes

- more names

## 4.10.1

### Patch Changes

- Fix missing singleton export

## 4.10.0

### Minor Changes

- chunkText

## 4.9.0

### Minor Changes

- singleton

## 4.8.0

### Minor Changes

- formatters

## 4.7.1

### Patch Changes

- count decimals rename

## 4.7.0

### Minor Changes

- countDecimalPlaces

## 4.6.0

### Minor Changes

- format progress and object random key value

## 4.5.0

### Minor Changes

- normalizeString

## 4.4.1

### Patch Changes

- export

## 4.4.0

### Minor Changes

- Dates improvements

## 4.3.2

### Patch Changes

- step option in date range series

## 4.3.1

### Patch Changes

- Added moveToIndex to helpers/index.ts

## 4.3.0

### Minor Changes

- week in dateRangeSeries

## 4.2.1

### Patch Changes

- fix export

## 4.2.0

### Minor Changes

- isSameUTCDay

## 4.1.0

### Minor Changes

- new date helpers and validators:
  - `groupByDateBucket()` - group items into date buckets based on their dates and specified time intervals
  - `getDateSeriesRange()` - get the smallest and biggest dates from an array of dates
  - `isBetweenDates()` - check if date falls between two other dates (left inclusive)
  - Enhanced `isFutureDate()` and `isPastDate()` with optional `referenceDate` parameter
  - Deprecated `bucketSortedDates()` in favor of `groupByDateBucket()`

## 4.0.0

### Major Changes

- add bucketSortedDates
- remove formatProgress
- remove toggleArray
- remove isPositive
- remove isNegative

## 3.3.1

### Patch Changes

- max fix

## 3.3.0

### Minor Changes

- utc tomorrow

## 3.2.0

### Breaking Changes for getDateRangeSeries (not bumping major pkg version)

- refactor getDateRangeSeries to support singular units and add calendarMonth handling in tests

## 3.1.1

### Patch Changes

- fix return types

## 3.1.0

### Minor Changes

- getDateRangeSeries

## 3.0.0

### Major Changes

- getKeys => returns normal keys, like Object.keys
- groupBy => groupByKey
- namedSeriesAll => DELETED

## 2.2.0

### Minor Changes

- implement arrayDiff and arrayIntersection optimizations, add mapByKey and pluck helpers, and enhance tests

## 2.1.2

### Patch Changes

- fix ts returns

## 2.1.1

### Patch Changes

- fix export

## 2.1.0

### Minor Changes

- added groupBy

## 2.0.2

### Patch Changes

- forgot export

## 2.0.1

### Patch Changes

- unique values return type

## 2.0.0

### Major Changes

- seriesAll => seriesAsync

## 1.13.0

### Minor Changes

- parseDate add asUTC option

## 1.12.1

### Patch Changes

- array

## 1.12.0

### Minor Changes

- getDateSeries

## 1.11.2

### Patch Changes

- small patch on helper and 2 type renames

## 1.11.1

### Patch Changes

- fix parseDate to be always local

## 1.11.0

### Minor Changes

- Various fixes on helpers and types

## 1.10.1

### Patch Changes

- export function

## 1.10.0

### Minor Changes

- add removeUndefinedValues
- add options.minChunkDuration

## 1.9.0

### Minor Changes

- namedSeriesAll
- update docs command pnpm bump -> pnpm release
- fix seriesAll test type error

## 1.8.1

### Patch Changes

- seriesAll support tuple type

## 1.8.0

### Minor Changes

- BigInt helpers and Forbid type

## 1.7.0

### Minor Changes

- noop

## 1.6.1

### Patch Changes

- NonNullable on Required

## 1.6.0

### Minor Changes

- Required and PickRequired Generics

## 1.5.4

### Patch Changes

- add minChunkTimeMs option

## 1.5.3

### Patch Changes

- fix chunkedDynamic

## 1.5.2

### Patch Changes

- idealChunkDuration

## 1.5.1

### Patch Changes

- return chunkedDynamic.fn index

## 1.5.0

### Minor Changes

- chunkedDynamic

## 1.4.1

### Patch Changes

- fix `first()` return type

## 1.4.0

### Minor Changes

- setCookie util

## 1.3.0

### Minor Changes

- randomEmptyValue

## 1.2.0

### Minor Changes

- Add new helpers
- Remove deprecated
  - `pretty` is now `stringify`
  - `randomNumericId` is now `incrementalId`

## 1.1.0

### Minor Changes

- minor fixes and more helpers

## 1.0.0

### Major Changes

- Breaking changes on args
  - percentageChange
  - randomInt
  - randomPositiveInt
  - randomNegativeInt
  - randomDate
  - randomMaxDate
  - checkEnvVars is dropped
  - randomPercentage is dropped
  - randomPositivePercentage is dropped

## 0.51.1

### Patch Changes

- setUrlSearchParams fix

## 0.51.0

### Minor Changes

- startOfDay

## 0.50.0

### Minor Changes

- dates

## 0.49.0

### Minor Changes

- isStrictlyBetween

## 0.48.1

### Patch Changes

- fix Key having symbols

## 0.48.0

### Minor Changes

- setObjectPath

## 0.47.2

### Patch Changes

- added position to truncate

## 0.47.1

### Patch Changes

- chunkedAsync impr

## 0.47.0

### Minor Changes

- get cookie

## 0.46.1

### Patch Changes

- serialized

## 0.46.0

### Minor Changes

- WithDatey

## 0.45.0

### Minor Changes

- chunked functions

## 0.44.0

### Minor Changes

- randomObject isFile and many more

## 0.43.0

### Minor Changes

- add 3rd party helpers (no deps)

## 0.42.2

### Patch Changes

- percentage small fix

## 0.42.1

### Patch Changes

- format percentage

## 0.42.0

### Minor Changes

- added stringToCSSUnicode formatter function

## 0.41.0

### Minor Changes

- pick object and array include

## 0.40.0

### Minor Changes

- fix handle bug

## 0.39.0

### Minor Changes

- seriesAll and handle suffix

## 0.38.1

### Patch Changes

- removed isStringOfEmojis

## 0.38.0

### Minor Changes

- add string to unicode formatter

## 0.37.0

### Minor Changes

- map generics

## 0.36.0

### Minor Changes

- non-uniform distro

## 0.35.0

### Minor Changes

- added isStringOfEmojis() validator

## 0.34.0

### Minor Changes

- formatters

## 0.33.0

### Minor Changes

- urls search params

## 0.32.0

### Minor Changes

- scrambler

## 0.31.0

### Minor Changes

- multiply

## 0.30.0

### Minor Changes

- isNotEmptyString

## 0.29.0

### Minor Changes

- Added maxCharacters and number of words as variables for randomParagraph. Updated readme to suggest running pnpm bump.

## 0.28.1

### Patch Changes

- fix random pw

## 0.28.0

### Minor Changes

- company and phone number

## 0.27.1

### Patch Changes

- guard bool

## 0.27.0

### Minor Changes

- add math

## 0.26.0

### Minor Changes

- serializeObject

## 0.25.2

### Patch Changes

- addresses

## 0.25.1

### Patch Changes

- clamping

## 0.25.0

### Minor Changes

- normalize

## 0.24.0

### Minor Changes

- shuffle

## 0.23.1

### Patch Changes

- add direct val

## 0.23.0

### Minor Changes

- checks

## 0.22.3

### Patch Changes

- more nouns

## 0.22.2

### Patch Changes

- percentage and dates

## 0.22.1

### Patch Changes

- random date fix

## 0.22.0

### Minor Changes

- enums

## 0.21.2

### Patch Changes

- missing exports

## 0.21.1

### Patch Changes

- fix pretty

## 0.21.0

### Minor Changes

- Added moveToIndex helper function

## 0.20.0

### Minor Changes

- bank accounts

## 0.19.2

### Patch Changes

- clean spaces pro

## 0.19.1

### Patch Changes

- consts

## 0.19.0

### Minor Changes

- fixes and object firsts

## 0.18.0

### Minor Changes

- add diffs

## 0.17.1

### Patch Changes

- capitalize

## 0.17.0

### Minor Changes

- added promiseWithTimeout() function with test and readme entry

## 0.16.0

### Minor Changes

- better types

## 0.15.0

### Minor Changes

- fix clamp

## 0.14.0

### Minor Changes

- truncate

## 0.13.0

### Minor Changes

- isDates

## 0.12.0

### Minor Changes

- ip

## 0.11.0

### Minor Changes

- codes

## 0.10.1

### Patch Changes

- reduce date range

## 0.10.0

### Minor Changes

- merge

## 0.9.0

### Minor Changes

- banking

## 0.8.1

### Patch Changes

- fix enum

## 0.8.0

### Minor Changes

- added random enum value

## 0.7.2

### Patch Changes

- add funding link

## 0.7.0

### Minor Changes

- added banner and safe int

## 0.6.0

### Minor Changes

- added more validators

## 0.5.0

### Minor Changes

- added functions

## 0.4.1

### Patch Changes

- adding changesets
