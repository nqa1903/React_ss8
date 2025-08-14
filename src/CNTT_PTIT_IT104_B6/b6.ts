function findElement<T>(arr: T[], value: T): T | undefined {
    return arr.find(item => item === value);
}

console.log(findElement<number>([1, 2, 3, 4], 3));     
console.log(findElement<string>(["a", "b", "c"], "b")); 
console.log(findElement<boolean>([true, false], false));
