function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const person = { name: "Quang Anh", age: 25 };
const job = { title: "Developer", salary: 2000 };
const merged = mergeObjects(person, job);
console.log(merged);
