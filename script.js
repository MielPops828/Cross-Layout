let student = {
  name: 'John',
  age: 30,
  isAdmin: false,
  courses: ['html', 'css', 'js'],
  wife: null
};

let js = JSON.stringify(student);
console.log(js)
console.log(typeof js)