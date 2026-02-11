/**
 * Utility function to combine class names conditionally
 * @param {...any} classes - Classes to combine
 * @returns {string} Combined class names
 */
export function cn(...classes) {
  return classes
    .filter(Boolean)
    .flat()
    .join(' ')
    .trim();
}

/**
 * Utility to create BEM class names
 * @param {string} block - Block name
 * @param {string} [element] - Element name
 * @param {string} [modifier] - Modifier name
 * @returns {string} BEM class name
 */
export function bem(block, element, modifier) {
  let className = block;

  if (element) {
    className += `__${element}`;
  }

  if (modifier) {
    className += `--${modifier}`;
  }

  return className;
}
