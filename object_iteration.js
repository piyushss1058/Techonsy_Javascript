let student = {
    name : "piyush",
    rollno : 82,
    marks : 98.9,
    grade : "A"
}

console.log(student);

console.log(student.name);
console.log(student.rollno);


// for iterationg an object we use for in loop

for(let key in student)
{
    // console.log(key);

    console.log(`${key} : ${student[key]}` );
    
    
}

