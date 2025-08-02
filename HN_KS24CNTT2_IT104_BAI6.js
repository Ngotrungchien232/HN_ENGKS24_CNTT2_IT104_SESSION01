// ham tao doi tương nguoi dung
function User(name, age = 18, role = "ueser") {
  return {
    name: name,
    age: age,
    role: role,
  };
}

// goi ham
console.log(User("Dev"));
console.log(User("ngo trung chien", 20, "admin"));
