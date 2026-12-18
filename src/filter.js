function filterArr(arr) {
  return arr.filter((item) => item !== null)
}

filterArr([1, null, 2, null, 3]); // returns [1, 2, 3]