// Binary Search Example
// Real-life: Dictionary word search

let sortedArr = [1, 2, 3, 4, 5];

function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

console.log("Index of 4:", binarySearch(sortedArr, 4));
