class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    login() {
        console.log(this.name + " logged in");
    }
}

class Creator extends User {
    uploadVideo() {
        console.log(this.name + " uploaded a video");
    }
}

const creator1 = new Creator("Manvesh", "manvesh@gmail.com");

creator1.login();
creator1.uploadVideo();