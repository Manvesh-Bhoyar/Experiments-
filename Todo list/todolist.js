class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

// Creating an object
const student1 = new Student("Manvesh", 20);

student1.display();