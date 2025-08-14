//Một số kiểu generic hay dùng : 
//1. mảng
let numbers:number[] = [1,2,3,4,5];
let students:Array<string> = ["ngô" , "quang" , "anh"]; 

//2. record
const userInfo:Record<string,number|string> = {
    name : "anh",
    age : 23,
}

//3. Partial kiểu tùy chọn
interface User{
    name:string,
    age:number,
    address:string,
}
const std1:Partial<User> = {
    name:"Hoa",
}

//4. Readonly : chỉ đọc không được cập nhật dữ liệu
interface Score{
    math:number,
    physic:number,
}
const score:Readonly<Score> = {
    math : 9,
    physic : 8,
}

//5. Pick
interface Contact{
    phone:string,
    email:string,
    address:string,
}
let contact:Pick<Contact,"phone"|"email"> = {
    phone : "123",
    email : "123",
}

//6. Omit