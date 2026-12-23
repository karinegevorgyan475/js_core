 function add(a,b,c,d)
{
    return a+b+c+d;
};


const curry = (fn) => {
    return function foo (...args)
    {
        if (args.length >= fn.length)
            {
                return fn(...args);
            }
        return (...newArgs) => {
            return foo(...args,...newArgs);
        }
    }
}


let x = curry(add);
console.log(x((1)(2,3,4))); 


/*
let sum  = (a,b) => a + b;
*/