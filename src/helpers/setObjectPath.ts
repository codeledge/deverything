import { PlainObject } from "../types";
import { isObject } from "../validators/isObject";

// Keys that would let a path walk reach Object.prototype (or a constructor's
// prototype) and change every object in the process.
const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Sets a value in an object using a dot-separated path.
 *
 * @param obj The object to set the value in.
 * @param path The path to the key to set, separated by dots.
 * @param value The value to set.
 * @throws Error when a segment of the path is `__proto__`, `constructor` or `prototype`.
 */
export const setObjectPath = (obj: PlainObject, path: string, value: any) => {
  const keys = path.split(".");

  if (keys.some((key) => UNSAFE_KEYS.has(key))) {
    throw new Error(`setObjectPath: unsafe path "${path}"`);
  }

  const set = (obj: PlainObject, relPath: string[], value: any) => {
    const key = relPath[0];
    if (relPath.length === 1) {
      obj[key] = value;
      return;
    }

    // creates an empty object if the key is not an own property, or it's not an object (overwrites),
    // so an object inherited from a prototype is never written into
    if (
      !Object.prototype.hasOwnProperty.call(obj, key) ||
      !isObject(obj[key])
    ) {
      obj[key] = {};
    }

    set(obj[key], relPath.slice(1), value);
  };

  set(obj, keys, value);
};
