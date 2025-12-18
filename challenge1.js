//create variables using const(since the value won't change)
const fullName = "Adeoluwa Adesina";
const age = 28;
const gender = "Male";
const favoriteProgrammingLanguage = "javaScript";
const isStudent = true;
const currentYear = 2025;

//using a template literal to create a frontend introduction string
const introduction = `
Hello! My name is ${fullName}, I am a ${gender}. I am ${age} years old
and my favorite programming language is ${favoriteProgrammingLanguage}.
Am i a student? ${isStudent? "Yes" : "No"}
The current year is ${currentYear}.`;

console.log(introduction)