// Recursion Example
// Real-life: Matryoshka dolls

function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log("Factorial 5:", factorial(5));
