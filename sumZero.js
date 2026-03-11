function getSumPairZero(array) {
    for(let number of array){
        for(let j=1; j<array.length; j++){
            if(number + array[j] === 0){
                return[number,array[j]]
            }
        }
    }
    
}

const result = getSumPairZero([-5,-4.-3,-2,0,2,4,6,8])

console.log(result)












function sumZero(arr){
   for(let n of arr){
    for(let j = 1; j<arr.length;j++){
        if(n + arr[j] === 0){
            return[n,arr[j]]
        }
    }

   }
}

const result1 = sumZero([-9,-5,-2,0,2,4,8])
console.log(result1)


function sumPair(arr) {
    let left=0;
    let right=arr.length-1;

    while (left < right) {
        sum=arr[left]+arr[right]
        if(sum ===0){
            return [arr[left],arr[right]]
        }
        else if(sum>0){
            right--
        }else{
            left++
        }
    } 
}
const result2 = sumZero([-9,-5,-2,0,2,4,8])
console.log(result2)

function isAnagram(s1,s2) {
    if(s1.length != s2.length){
        return false
    }

    let counter={}
    for(let l of s1){
        counter[l] =(counter[l]||0)+1;
        console.log(counter[l])
    }

    for (let i of s2) {
        if(!counter[i]){
            return false
        }
        counter[i]-=1
        
    }
    return true
    
}

const check = isAnagram('hello', 'llheo')
console.log(check);
