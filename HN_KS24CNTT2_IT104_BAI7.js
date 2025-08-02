// Ham tinh tong cac mang va tra ve mang moi
function sumArrays(...arrays) {
    // Dung map de duyet qua tung mang
    const result = arrays.map(arr => {
        // Dung reduce de tinh tong phan tu trong moi mang
        return arr.reduce((sum, num) => sum + num, 0);
    });
    // Tra ve mang chua tong cua tung mang
    return result;
}

// Goi thu ham
console.log(sumArrays([1, 2], [6, 7, 8], [12, 8])); 
// Ket qua: [3, 21, 20]
