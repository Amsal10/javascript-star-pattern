# JS Star Patterns

Open source collection of various star patterns and shapes in JavaScript.

## Installation

```bash
git clone <repository-url>
cd js-star-patterns
```

## Usage

### Run Demo

```bash
node demo.js
```

### Import and Use

```javascript
import { pyramid, diamond, rightTriangle } from './index.js';

console.log(pyramid(5));
console.log(diamond(7));
console.log(rightTriangle(10));
```

## Available Patterns

### Basic Patterns

| Pattern | Function | Description |
|---------|----------|-------------|
| Right Triangle | `rightTriangle(n)` | Classic right-angled triangle |
| Inverted Right Triangle | `invertedRightTriangle(n)` | Inverted version of right triangle |
| Left Triangle | `leftTriangle(n)` | Left-aligned triangle |
| Square | `square(n)` | Simple square of stars |
| Hollow Square | `hollowSquare(n)` | Square with empty center |

### Pyramid Patterns

| Pattern | Function | Description |
|---------|----------|-------------|
| Pyramid | `pyramid(n)` | Classic centered pyramid |
| Inverted Pyramid | `invertedPyramid(n)` | Inverted centered pyramid |
| Diamond | `diamond(n)` | Diamond shape (pyramid + inverted) |
| Hollow Pyramid | `hollowPyramid(n)` | Pyramid with hollow center |
| Hourglass | `hourglass(n)` | Two pyramids forming hourglass |
| Rhombus | `rhombus(n)` | Rhombus shape |

### Number Patterns

| Pattern | Function | Description |
|---------|----------|-------------|
| Number Pattern | `numberPattern(n)` | Sequential numbers in triangle |
| Number Triangle | `numberTriangle(n)` | Same number repeated per row |
| Reverse Number Pattern | `reverseNumberPattern(n)` | Numbers in decreasing rows |
| Floyd's Triangle | `floydTriangle(n)` | Floyd's triangle sequence |
| Pascal's Triangle | `pascalTriangle(n)` | Pascal's triangle with binomial coefficients |

### Special Patterns

| Pattern | Function | Description |
|---------|----------|-------------|
| Cross Pattern | `crossPattern(n)` | X-shaped cross |
| Sandglass | `sandglass(n)` | Diamond-shaped sandglass |
| Zigzag Pattern | `zigzag(n, width)` | Zigzag wave pattern |
| Arrow Pattern | `arrowPattern(n)` | Up and down arrow |
| Butterfly | `butterfly(n)` | Butterfly shape |
| Alphabet A | `alphabetA(n)` | Letter 'A' shape |
| Heart Pattern | `heartPattern(n)` | Heart shape |

## Examples

### Right Triangle
```
*
**
***
****
*****
```

### Pyramid
```
    *
   ***
  *****
 *******
*********
```

### Diamond
```
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *
```

### Number Triangle
```
1
22
333
4444
55555
```

### Heart Pattern
```
  *****   *****
 ******* *******
*************
 ***********
  *********
   *******
    *****
     ***
      *
```

## API Reference

All pattern functions accept a single parameter `n` (number of rows) and return a string containing the pattern with newline characters.

```javascript
// Basic usage
const pattern = pyramid(5);
console.log(pattern);

// Multiple lines
console.log('=== Pattern ===');
console.log(pyramid(5));
```

## Contributing

Contributions are welcome! Feel free to:
1. Add new patterns
2. Improve existing patterns
3. Fix bugs
4. Improve documentation

## License

MIT

## Author

Amsal Wahyudi

## Acknowledgments

- Inspired by various pattern programming challenges
- Created for educational purposes
