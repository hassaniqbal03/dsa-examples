// Linked List Example - Non-continuous memory
// Real-life: Playlist (next pointer required)

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Add node at end
  append(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = node;
      return;
    }
    let temp = this.head;
    while (temp.next) temp = temp.next;
    temp.next = node;
  }

  // DELETE node by value
  delete(value) {
    if (!this.head) return;

    // Case 1: Delete head node
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }

    // Case 2: Delete middle or last node
    let temp = this.head;

    while (temp.next && temp.next.value !== value) {
      temp = temp.next;
    }

    if (temp.next) {
      temp.next = temp.next.next;
    }
  }

  // Print list
  print() {
    let temp = this.head;
    let result = [];
    while (temp) {
      result.push(temp.value);
      temp = temp.next;
    }
    console.log("LinkedList:", result.join(" -> "));
  }
}

// Testing
let list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.print();        // 10 -> 20 -> 30

list.delete(20);
list.print();        // 10 -> 30
