// dau tien tao mang sinh vien voi cac doi tuong sau
const students = [
  { id: 1, name: "nguyen van a" },
  { id: 2, name: "ngo trung chien" },
  { id: 3, name: "nguyen van b" },
];

// duyet qua tung phan tu bang for each va in loi chao
students.forEach((student) => {
  console.log("xin chao ${Student.name}! ma so: ${student.id}.");
});
