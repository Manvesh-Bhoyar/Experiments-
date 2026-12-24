class creva {
    constructor (username, email, age){
        this.username = username;
        this.email = email;
        this.age = age;
    }

    login() {
        console.log(this.username + " logged in");
        console.log(this.email + " is verified");
        console.log(this.age + " eligible");
    }
       
}

const creator1 = new creva("manvesh_1234","manveshbhoyar@creva.com", 20 );


creator1.login();