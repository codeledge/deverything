---
"deverything": patch
---

`setObjectPath` no longer allows prototype pollution. A path such as `"__proto__.polluted"` used to write onto `Object.prototype`, adding the property to every object in the process; a path with a `__proto__`, `constructor` or `prototype` segment now throws. It also no longer writes into an object inherited from a prototype: it creates an own object instead.
