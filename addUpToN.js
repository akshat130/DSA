// function addUpTo(n) {
// let total = 0
// for(let i = 1; i<=n; i++){
//     total += i
// }
// return total
    
// }


// function addUpTon(n) {
// return n*(n+1) / 2
    
// }

// const result1 = addUpTo(6)
// const result2 = addUpTon(6)

// console.log(result1, result2);
// let t1 = performance.now();
// addUpTon(1000000000);
// let t2 = performance.now();
// console.log(`Time Elapsed: ${(t2 - t1) / 1000} seconds.`)


let a = 10

function fn() {
    let a = 11
    console.log('INSIDE', a)
    return a
}

const outer = fn()
console.log('OUTSIDE', outer)
console.log('MAIN', a)


// | Feature         | var               | let       | const     |
// | --------------- | ----------------- | --------- | --------- |
// | Scope           | Function          | Block     | Block     |
// | Redeclare       | ✅ Yes             | ❌ No      | ❌ No      |


// | Reassign        | ✅ Yes             | ✅ Yes     | ❌ No      |
// | Hoisting        | Yes (`undefined`) | Yes (TDZ) | Yes (TDZ) |
// | Must initialize | ❌ No              | ❌ No      | ✅ Yes     |




function star(n) {
    for(let i=0; i<n;i++){
        let row =''
        for(let j=0; j<=i; j++){ //j<i+1
            row= row+(i+1)
        }
        console.log(row)
    } 
}

star(5)

function reverseStar(n) {
    for(let i = 0; i<n; i++){
        let row = ''
        for(let j = 0; j < n-i; j++){
            row = row +(j+1)
        }
        console.log(row)
    }
    
}

reverseStar(5)



