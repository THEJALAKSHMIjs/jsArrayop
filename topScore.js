//Identify the top-scoring student (using reduce())
const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

const topStudent = students.reduce((top, student) => {
  return student.marks > top.marks ? student : top;
});

console.log(" Top Scorer:", topStudent.name, "-", topStudent.marks);
