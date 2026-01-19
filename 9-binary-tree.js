// Binary Tree Example
// Real-life: File system

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let root = new Node(10);
root.left = new Node(5);
root.right = new Node(20);

console.log("Root:", root.value, "Left:", root.left.value, "Right:", root.right.value);
