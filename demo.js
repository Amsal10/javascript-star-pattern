/**
 * Interactive Demo for JS Star Patterns
 * Run with: node demo.js
 */

import * as patterns from './index.js';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const patternsToDemo = [
  { name: 'Right Triangle', fn: patterns.rightTriangle, n: 5 },
  { name: 'Inverted Right Triangle', fn: patterns.invertedRightTriangle, n: 5 },
  { name: 'Pyramid', fn: patterns.pyramid, n: 5 },
  { name: 'Inverted Pyramid', fn: patterns.invertedPyramid, n: 5 },
  { name: 'Diamond', fn: patterns.diamond, n: 5 },
  { name: 'Left Triangle', fn: patterns.leftTriangle, n: 5 },
  { name: 'Square', fn: patterns.square, n: 5 },
  { name: 'Hollow Square', fn: patterns.hollowSquare, n: 5 },
  { name: 'Hollow Pyramid', fn: patterns.hollowPyramid, n: 5 },
  { name: 'Number Pattern', fn: patterns.numberPattern, n: 5 },
  { name: 'Number Triangle', fn: patterns.numberTriangle, n: 5 },
  { name: 'Reverse Number Pattern', fn: patterns.reverseNumberPattern, n: 5 },
  { name: 'Floyd\'s Triangle', fn: patterns.floydTriangle, n: 5 },
  { name: 'Pascal\'s Triangle', fn: patterns.pascalTriangle, n: 5 },
  { name: 'Hourglass', fn: patterns.hourglass, n: 5 },
  { name: 'Arrow Pattern', fn: patterns.arrowPattern, n: 5 },
  { name: 'Cross Pattern', fn: patterns.crossPattern, n: 5 },
  { name: 'Sandglass', fn: patterns.sandglass, n: 5 },
  { name: 'Zigzag Pattern', fn: patterns.zigzag, n: 8 },
  { name: 'Rhombus', fn: patterns.rhombus, n: 5 },
  { name: 'Butterfly', fn: patterns.butterfly, n: 5 },
  { name: 'Alphabet A', fn: patterns.alphabetA, n: 5 },
  { name: 'Heart Pattern', fn: patterns.heartPattern, n: 6 },
];

function showMenu() {
  console.log('\n' + '='.repeat(50));
  console.log('JS STAR PATTERNS LIBRARY - INTERACTIVE DEMO');
  console.log('='.repeat(50));
  console.log('\nPilih pola yang ingin ditampilkan:\n');
  
  patternsToDemo.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name}`);
  });
  
  console.log('\n0. Keluar');
  console.log('\n' + '='.repeat(50));
}

function showPattern(patternIndex, size) {
  const pattern = patternsToDemo[patternIndex - 1];
  console.log('\n' + '━'.repeat(50));
  console.log(`${patternIndex}. ${pattern.name} (size: ${size})`);
  console.log('━'.repeat(50));
  
  if (pattern.name === 'Zigzag Pattern') {
    console.log(pattern.fn(size, 3));
  } else {
    console.log(pattern.fn(size));
  }
  console.log('━'.repeat(50));
}

function askForSize(patternIndex) {
  return new Promise((resolve) => {
    rl.question(`Masukkan ukuran pola (default: ${patternsToDemo[patternIndex - 1].n}): `, (answer) => {
      const size = answer.trim() === '' ? patternsToDemo[patternIndex - 1].n : parseInt(answer);
      resolve(size);
    });
  });
}

function askForPattern() {
  return new Promise((resolve) => {
    rl.question('\nPilih nomor pola (0 untuk keluar): ', (answer) => {
      resolve(parseInt(answer));
    });
  });
}

function askToContinue() {
  return new Promise((resolve) => {
    rl.question('\nLihat pola lain? (y/n): ', (answer) => {
      resolve(answer.toLowerCase() === 'y');
    });
  });
}

async function runInteractiveDemo() {
  let running = true;
  
  while (running) {
    showMenu();
    const choice = await askForPattern();
    
    if (choice === 0) {
      console.log('\nTerima kasih telah menggunakan JS Star Patterns Library!');
      running = false;
    } else if (choice >= 1 && choice <= patternsToDemo.length) {
      const size = await askForSize(choice);
      showPattern(choice, size);
      const continueChoice = await askToContinue();
      if (!continueChoice) {
        console.log('\nTerima kasih telah menggunakan JS Star Patterns Library!');
        running = false;
      }
    } else {
      console.log('\nPilihan tidak valid. Silakan coba lagi.');
    }
  }
  
  rl.close();
}

runInteractiveDemo().catch(console.error);
