// Ham hop nhat hai mang da sap xep tang dan
function mergeSortedArrays(arr1, arr2) {
  // Ghep hai mang lai voi nhau
  const merged = [...arr1, ...arr2];
  // Sap xep tang dan
  merged.sort((a, b) => a - b);
  return merged;
}

// Goi thu ham
console.log(mergeSortedArrays([1, 2, 3, 5, 9], [4, 6, 7, 8]));
