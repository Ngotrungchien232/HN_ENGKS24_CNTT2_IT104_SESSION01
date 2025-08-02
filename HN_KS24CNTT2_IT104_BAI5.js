// viet lai du lieu cho san
const response = {
  data: {
    id: 1,
    title: "destructuring in javascript",
    author: {
      name: "dev",
      email: "dev@gmail.com",
    },
  },
};

// dung destructuring de trich xuat du lieu
const { title, author } = response.data;
const { name: authorName, email: authorEmail } = author;

// in ra
console.log("title: ", title);
console.log("author name: ", authorName);
console.log("author email :", authorEmail);
