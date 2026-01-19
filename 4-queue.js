// Queue Example - FIFO
// Real-life: Bank line

let queue = [];
queue.push(10);
queue.push(20);
queue.push(30);
console.log("Queue:", queue);

console.log("Dequeue:", queue.shift());
console.log("After dequeue:", queue);
