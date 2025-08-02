// Ham chen mang arr2 vao arr1 tai vi tri position
function insertArray(arr1, arr2, position) {
  // Kiem tra vi tri hop le
  if (position < 0 || position > arr1.length) {
    console.log("Vi tri khong hop le");
    return arr1;
  }
  // Dung slice de cat va ghep lai
  const result = [...arr1.slice(0, position), ...arr2, ...arr1.slice(position)];
  return result;
}

// Goi thu ham
console.log(insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3));

console.log(insertArray(["a", "b", "e", "f"], ["c", "d"], 2));
