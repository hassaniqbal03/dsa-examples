// Sorting Example - Bubble Sort
// Real-life: Arrange books/cards

let arrSort = [5, 2, 4, 1, 3];

for (let i = 0; i < arrSort.length - 1; i++) {
  for (let j = 0; j < arrSort.length - i - 1; j++) {
    if (arrSort[j] > arrSort[j + 1]) {
      [arrSort[j], arrSort[j + 1]] = [arrSort[j + 1], arrSort[j]];
    }
  }
}

console.log("Sorted Array:", arrSort);
