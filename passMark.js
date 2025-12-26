//Find students who passed (pass mark = 50) using filter()

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

const passedStudents = students.filter(student => student.marks >= 50);

console.log("Passed Students:");
passedStudents.forEach(student => {
  console.log(student.name);
});
