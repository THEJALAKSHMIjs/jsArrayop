//Add a new student (validate marks between 0 and 100)
const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 }
];
function addStudent(name, marks) {
  if (marks < 0 || marks > 100) {
    console.error("Invalid marks! Marks must be between 0 and 100.");
    return;
  }

  students.push({ name, marks });
  console.log(`Added Student: ${name} (${marks})`);
   console.log("All Students:");
  students.forEach(student => {
    console.log(student.name);
  });
}

addStudent("theja", 99);
console.table(students);

