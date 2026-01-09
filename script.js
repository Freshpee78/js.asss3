 //QUESTION 1: Create Student Objects (20 points)
//Create an array called 'students' with at least 5 student objects. Each student should have:

//id (number)
//name (string)
//age (number)
//grades (array of at least 3 numbers)
//Example: const students = [ { id: 1, name: 'Alice Johnson', age: 20, grades: [85, 92, 78] }, // Add 4 more students... ];

const students = [
  { id: 1,
    name: "Abiodun Sunday",
    age: 27,
    grades: [85,92,78] },

    { id: 2,
    name: "Abolade doyin",
    age: 30,
    grades: [60,65,78] },

    { id: 3,
    name: "Oladosu Tobiloba",
    age: 26,
    grades: [45,50,55] },

    { id: 4,
    name: "Salami Toheeb",
    age: 30,
    grades: [90,88,94] },

    { id: 5,
    name: "Ibitola Precious",
    age: 29,
    grades: [72,69,75]} ];

    console.log("students",students);


   // QUESTION 2: Calculate Averages (20 points)
//Write a function called 'calculateAverage' that:

//Takes an array of grades as parameter
//Returns the average of those grades
//Rounds to 2 decimal places
//Then use map() to add an 'average' property to each student.

//Example: function calculateAverage(grades) { // Your code here }

//const studentsWithAverage = students.map(student => { // Your code here });

//Expected output: [ { id: 1, name: 'Alice', age: 20, grades: [85, 92, 78], average: 85.00 }, ... ]

function calculateAverage(grades) {
  const total = grades.reduce((sum, grade) => sum + grade, 0);
  const average = total / grades.length;
  return Number(average.toFixed(2));
}

const studentsWithAverage = students.map(student => {
  return {
    ...student,
    average: calculateAverage(student.grades)
  };
});

console.log("Students with Average:", studentsWithAverage);

//QUESTION 3: Filter Passing Students (20 points)
//Write a function called 'getPassingStudents' that:

//Takes the students array as parameter
//Returns only students with average >= 60
//Uses the filter() method
//Example: function getPassingStudents(students) { // Your code here }

//const passing = getPassingStudents(studentsWithAverage); console.log(passing); // Should show only students with average >= 60

function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passingStudents = getPassingStudents(studentsWithAverage);
console.log("Passing Students (average >= 60):", passingStudents);


//QUESTION 4: Calculate Class Average (20 points)
//Write a function called 'calculateClassAverage' that:

//Takes the students array as parameter
//Returns the average of ALL student averages
//Uses the reduce() method
//Rounds to 2 decimal places
//Example: function calculateClassAverage(students) { // Your code here }

//const classAvg = calculateClassAverage(studentsWithAverage); console.log(classAvg); // Should show class average

function calculateClassAverage(students) {
  const totalAverage = students.reduce((sum, student) => {
    return sum + student.average;
  }, 0);

  const classAverage = totalAverage / students.length;
  return Number(classAverage.toFixed(2));
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log("Class Average:", classAvg);

//QUESTION 5: Find Student by ID (20 points)
//Write a function called 'findStudentById' that:

//Takes students array and an id as parameters
//Returns the student object with that id
//Uses the find() method
//Returns null if not found
//Example: function findStudentById(students, id) { // Your code here }

//const student = findStudentById(students, 3); console.log(student); // Should show student with id 3

function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null;
}

const foundStudent = findStudentById(students, 3);
console.log("Student with ID 3:", foundStudent);

const notFoundStudent = findStudentById(students, 99);
console.log("Student with ID 99:", notFoundStudent);



    








