/**
 * The version of this build.
 *
 * A server keeps a file for a while before it hands over a new one. A
 * browser that asks for a module by its plain name may be given the copy
 * it had last week, so a page can run against code the site has already
 * replaced.
 *
 * The version is written into the address of every module the workbench
 * imports. A module whose address carries the version is a different
 * module to the browser, so a new build is a new module and the old one
 * is never served again.
 *
 * The value is stamped by the deployment workflow, and it is the same
 * string the offline cache is named with.
 */
export const BUILD_VERSION = 'imon-world-art-v33';

/**
 * The address of a module, with the version on it.
 *
 * @param {string} path the path of the module, relative to this one
 * @returns {string} the path with the version on it
 */
export function versioned(path) {
  return path + (path.includes('?') ? '&' : '?') + 'v=' + BUILD_VERSION;
}
