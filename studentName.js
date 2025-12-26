//Display all students’ names and marks (readable format)
const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];

console.log("📘 Student Marks:");
students.forEach(student => {
  console.log(`${student.name} scored ${student.marks}`);
});
