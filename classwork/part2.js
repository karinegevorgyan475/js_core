//8
/*
function  repeat (n,fn) 
{   
    const res = [];
    for(let i = 0; i < n-1 ; ++i)
        {
            res.push(fn(i));
        }
        return res;
}
console.log(repeat(4,(x) => x * 2));
console.log(repeat(5, () => "hi"));

*/


//9
/*
function multiplier (m) 
{
    return (n) => n * m ;
};
const double  = multiplier(2);
console.log(double (5));
console.log([1,2,3].map(multiplier(3)));   // [3, 6, 9]
*/

/*
// 10
function between (arr,max,min){
    const res = [];
    for (let i = 0; i < arr.length; ++i){
    if (min <= arr[i] <= min ){
        res.push(arr[i]);
    }
}
    return res;
}

console.log(between([5, 10, 15, 20, 25],(10, 20))); 
*/

