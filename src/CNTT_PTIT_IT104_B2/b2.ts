function greet<T extends boolean>(flag: T): void {
    if (flag) {
        console.log("Xin chào");
    } else {
        console.log("Tạm biệt");
    }
}

let isGreeting: boolean = true;
greet(isGreeting);
