/**
 * JS Star Patterns Library
 * Collection of various star patterns in JavaScript
 */

/**
 * Right Triangle Pattern
 * Example (n=5):
 * *
 * **
 * ***
 * ****
 * *****
 */
export function rightTriangle(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += '*'.repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Inverted Right Triangle Pattern
 * Example (n=5):
 * *****
 * ****
 * ***
 * **
 * *
 */
export function invertedRightTriangle(n) {
  let pattern = '';
  for (let i = n; i >= 1; i--) {
    pattern += '*'.repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Pyramid Pattern
 * Example (n=5):
 *     *
 *    ***
 *   *****
 *  *******
 * *********
 */
export function pyramid(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += ' '.repeat(n - i) + '*'.repeat(2 * i - 1) + '\n';
  }
  return pattern;
}

/**
 * Inverted Pyramid Pattern
 * Example (n=5):
 * *********
 *  *******
 *   *****
 *    ***
 *     *
 */
export function invertedPyramid(n) {
  let pattern = '';
  for (let i = n; i >= 1; i--) {
    pattern += ' '.repeat(n - i) + '*'.repeat(2 * i - 1) + '\n';
  }
  return pattern;
}

/**
 * Diamond Pattern
 * Example (n=5):
 *     *
 *    ***
 *   *****
 *  *******
 * *********
 *  *******
 *   *****
 *    ***
 *     *
 */
export function diamond(n) {
  let pattern = pyramid(n);
  for (let i = n - 1; i >= 1; i--) {
    pattern += ' '.repeat(n - i) + '*'.repeat(2 * i - 1) + '\n';
  }
  return pattern;
}

/**
 * Left Triangle Pattern
 * Example (n=5):
 *     *
 *    **
 *   ***
 *  ****
 * *****
 */
export function leftTriangle(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += ' '.repeat(n - i) + '*'.repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Square Pattern
 * Example (n=5):
 * *****
 * *****
 * *****
 * *****
 * *****
 */
export function square(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += '*'.repeat(n) + '\n';
  }
  return pattern;
}

/**
 * Hollow Square Pattern
 * Example (n=5):
 * *****
 * *   *
 * *   *
 * *   *
 * *****
 */
export function hollowSquare(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    if (i === 1 || i === n) {
      pattern += '*'.repeat(n) + '\n';
    } else {
      pattern += '*' + ' '.repeat(n - 2) + '*\n';
    }
  }
  return pattern;
}

/**
 * Hollow Pyramid Pattern
 * Example (n=5):
 *     *
 *    * *
 *   *   *
 *  *     *
 * *********
 */
export function hollowPyramid(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    if (i === 1) {
      pattern += ' '.repeat(n - 1) + '*' + '\n';
    } else if (i === n) {
      pattern += '*'.repeat(2 * n - 1) + '\n';
    } else {
      pattern += ' '.repeat(n - i) + '*' + ' '.repeat(2 * i - 3) + '*' + '\n';
    }
  }
  return pattern;
}

/**
 * Number Pattern
 * Example (n=5):
 * 1
 * 12
 * 123
 * 1234
 * 12345
 */
export function numberPattern(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      pattern += j;
    }
    pattern += '\n';
  }
  return pattern;
}

/**
 * Number Triangle Pattern
 * Example (n=5):
 * 1
 * 22
 * 333
 * 4444
 * 55555
 */
export function numberTriangle(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += String(i).repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Reverse Number Pattern
 * Example (n=5):
 * 12345
 * 1234
 * 123
 * 12
 * 1
 */
export function reverseNumberPattern(n) {
  let pattern = '';
  for (let i = n; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
      pattern += j;
    }
    pattern += '\n';
  }
  return pattern;
}

/**
 * Floyd's Triangle
 * Example (n=5):
 * 1
 * 2 3
 * 4 5 6
 * 7 8 9 10
 * 11 12 13 14 15
 */
export function floydTriangle(n) {
  let pattern = '';
  let num = 1;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      pattern += num + ' ';
      num++;
    }
    pattern += '\n';
  }
  return pattern;
}

/**
 * Pascal's Triangle
 * Example (n=5):
 * 1
 * 1 1
 * 1 2 1
 * 1 3 3 1
 * 1 4 6 4 1
 */
export function pascalTriangle(n) {
  let pattern = '';
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j <= i; j++) {
      row.push(binomialCoefficient(i, j));
    }
    pattern += row.join(' ') + '\n';
  }
  return pattern;
}

function binomialCoefficient(n, k) {
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  let res = 1;
  for (let i = 0; i < k; i++) {
    res = res * (n - i) / (i + 1);
  }
  return res;
}

/**
 * Hourglass Pattern
 * Example (n=5):
 * *********
 *  *******
 *   *****
 *    ***
 *     *
 *    ***
 *   *****
 *  *******
 * *********
 */
export function hourglass(n) {
  let pattern = invertedPyramid(n);
  for (let i = 2; i <= n; i++) {
    pattern += ' '.repeat(n - i) + '*'.repeat(2 * i - 1) + '\n';
  }
  return pattern;
}

/**
 * Arrow Pattern (Up and Down)
 * Example (n=5):
 *     *
 *    ***
 *   *****
 *  *******
 * *********
 *  *******
 *   *****
 *    ***
 *     *
 */
export function arrowPattern(n) {
  let pattern = '';
  // Up part
  for (let i = 1; i <= n; i++) {
    pattern += ' '.repeat(n - i) + '*'.repeat(i) + '\n';
  }
  // Down part
  for (let i = n - 1; i >= 1; i--) {
    pattern += ' '.repeat(n - i) + '*'.repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Cross Pattern
 * Example (n=5):
 * *   *
 *  * *
 *   *
 *  * *
 * *   *
 */
export function crossPattern(n) {
  let pattern = '';
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j || i + j === n - 1) {
        pattern += '*';
      } else {
        pattern += ' ';
      }
    }
    pattern += '\n';
  }
  return pattern;
}

/**
 * Sandglass Pattern
 * Example (n=5):
 * *****
 *  * *
 *   *
 *  * *
 * *****
 */
export function sandglass(n) {
  let pattern = '';
  const mid = Math.floor(n / 2);
  // Upper half
  for (let i = 0; i <= mid; i++) {
    pattern += ' '.repeat(i) + '*'.repeat(n - 2 * i) + '\n';
  }
  // Lower half
  for (let i = mid - 1; i >= 0; i--) {
    pattern += ' '.repeat(i) + '*'.repeat(n - 2 * i) + '\n';
  }
  return pattern;
}

/**
 * Zigzag Pattern
 * Example (n=5, width=3):
 *   *
 *  *
 * *
 *  *
 *   *
 */
export function zigzag(n, width = 3) {
  let pattern = '';
  for (let i = 0; i < n; i++) {
    let pos = i % (2 * (width - 1));
    if (pos >= width) {
      pos = 2 * (width - 1) - pos;
    }
    pattern += ' '.repeat(pos) + '*' + '\n';
  }
  return pattern;
}

/**
 * Rhombus Pattern
 * Example (n=5):
 *     *****
 *    *****
 *   *****
 *  *****
 * *****
 */
export function rhombus(n) {
  let pattern = '';
  for (let i = 1; i <= n; i++) {
    pattern += ' '.repeat(n - i) + '*'.repeat(n) + '\n';
  }
  return pattern;
}

/**
 * Butterfly Pattern
 * Example (n=5):
 * *        *
 * **      **
 * ***    ***
 * ****  ****
 * **********
 * **********
 * ****  ****
 * ***    ***
 * **      **
 * *        *
 */
export function butterfly(n) {
  let pattern = '';
  // Upper part
  for (let i = 1; i <= n; i++) {
    pattern += '*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i) + '\n';
  }
  // Lower part
  for (let i = n; i >= 1; i--) {
    pattern += '*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i) + '\n';
  }
  return pattern;
}

/**
 * Alphabet Pattern (A)
 * Example (n=5):
 *   A
 *  A A
 * AAAAA
 * A   A
 * A   A
 */
export function alphabetA(n) {
  let pattern = '';
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if ((i === Math.floor(n / 2) && j > 0 && j < n - 1) ||
          (j === 0 && i > Math.floor(n / 2)) ||
          (j === n - 1 && i > Math.floor(n / 2)) ||
          (i === n - 1 && j > 0 && j < n - 1)) {
        pattern += 'A';
      } else {
        pattern += ' ';
      }
    }
    pattern += '\n';
  }
  return pattern;
}

/**
 * Heart Pattern
 * Example (n=5):
 *  *****   *****
 * ******* *******
 * ***************
 *  *************
 *   ***********
 *    *********
 *     *******
 *      *****
 *       ***
 *        *
 */
export function heartPattern(n) {
  let pattern = '';
  const size = n;
  
  // Upper part of heart
  for (let i = size / 2; i <= size; i += 2) {
    for (let j = 1; j < size - i; j += 2) {
      pattern += ' ';
    }
    for (let j = 1; j <= i; j++) {
      pattern += '*';
    }
    for (let j = 1; j <= size - i; j++) {
      pattern += ' ';
    }
    for (let j = 1; j <= i; j++) {
      pattern += '*';
    }
    pattern += '\n';
  }
  
  // Lower part of heart
  for (let i = size; i >= 1; i--) {
    for (let j = i; j < size; j++) {
      pattern += ' ';
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      pattern += '*';
    }
    pattern += '\n';
  }
  return pattern;
}

// Export all patterns as an object
export const patterns = {
  rightTriangle,
  invertedRightTriangle,
  pyramid,
  invertedPyramid,
  diamond,
  leftTriangle,
  square,
  hollowSquare,
  hollowPyramid,
  numberPattern,
  numberTriangle,
  reverseNumberPattern,
  floydTriangle,
  pascalTriangle,
  hourglass,
  arrowPattern,
  crossPattern,
  sandglass,
  zigzag,
  rhombus,
  butterfly,
  alphabetA,
  heartPattern
};
