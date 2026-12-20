const person = {
    firstName: "Ani",
    lastName: "Petrosyan",

    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    set fullName(value) {
        const [first_name, last_name] = value.split(" ");
        this.firstName = first_name;
        this.lastName = last_name;
    },
};

console.log(person.fullName);



