// Student
class Student {
  constructor(id, name, age, scores) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.scores = scores;
  }
}

// Ham tinh diem trung binh
function getAverage(scores) {
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

// Lay thong tin sinh vien theo id
function getStudentById(studentList, id) {
  return studentList.find((st) => st.id === id) || null;
}

// Lay sinh vien co diem TB cao nhat
function getTopStudents(studentList) {
  let maxAvg = Math.max(...studentList.map((st) => getAverage(st.scores)));
  return studentList.filter((st) => getAverage(st.scores) === maxAvg);
}

// Tinh diem TB cua ca lop
function getClassAverage(studentList) {
  let total = studentList.reduce((sum, st) => sum + getAverage(st.scores), 0);
  return total / studentList.length;
}

// Loc sinh vien co diem TB trong khoang
function getStudentsByScoreRange(studentList, min, max) {
  return studentList.filter((st) => {
    let avg = getAverage(st.scores);
    return avg >= min && avg <= max;
  });
}

// Sap xep sinh vien theo ten A-Z
function sortStudentsByName(studentList) {
  return [...studentList].sort((a, b) => a.name.localeCompare(b.name));
}

// Tao 5 doi tuong sinh vien
const studentList = [
  new Student("S01", "An", 20, [8, 9, 7]),
  new Student("S02", "Binh", 21, [6, 7, 8]),
  new Student("S03", "Cuong", 19, [9, 9, 10]),
  new Student("S04", "Dung", 20, [5, 6, 5]),
  new Student("S05", "Hanh", 22, [8, 8, 8]),
];

// Goi thu cac ham
console.log("Tim sinh vien S03:", getStudentById(studentList, "S03"));
console.log("Sinh vien diem cao nhat:", getTopStudents(studentList));
console.log("Diem TB ca lop:", getClassAverage(studentList));
console.log(
  "Sinh vien diem TB tu 6 den 8:",
  getStudentsByScoreRange(studentList, 6, 8)
);
console.log("Sap xep theo ten A-Z:", sortStudentsByName(studentList));
