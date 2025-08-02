// viet ham kiem tra chan le
function checkParity(a) {
  // kiem tra dieu kien xem co phai la so hay khong
  if (typeof a !== "number" || isNaN(a)) {
    console.log("${a} khong phai la so");
    return;
  }

  // neu la so , kiem tra chan hay le
  if (a % 2 === 0) {
    console.log("${a} day la so chan");
  } else {
    console.log("${a} day la so le ");
  }
}

// goi ham
checkParity("hello");
checkParity(10);
checkParity(7);
