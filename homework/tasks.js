//1
/*
const score = 75;
if (score >= 90) console.log("A");
else if (score >= 70) console.log("B");
else if (score >= 50) console.log("C");
else console.log("F");
*/
//Sa ktpi B , qani vor paymany bavararum e 
//erkrord else if - in hetevabar kkatarvi miayn ayd paymani hramany u cragiry kavartvi

//2
/*
if ("0") console.log("A");
if (0) console.log("B");
if ([]) console.log("C");
if (null) console.log("D");
*/
 //sa ktpi A ev C qani vor  "0" - n ev []-y chen handisanum false arjeq


//3
/*
const x = 2;
switch (x) {
  case 1: console.log("one");
  case 2: console.log("two");
  case 3: console.log("three");
    break;
  default: console.log("other");
}
  */
//ktpi "two" ev "three" qani or case 1: y bavararum e paymanin sakayn 
// break arvac che dra hamar ksharunaki kodi katarumy 

//4
/*
const v = "1";
switch (v) {
  case 1: console.log("number"); break;
  case "1": console.log("string"); break;
  default: console.log("none");
}
*/
// ktpi "string", qani vor switch - y hamematum e === -ov 

//5

/*
const score = 83;

function grade (a)
{
    if (90 <= a)
        {
            return "A";
        }
    else if(80 <= a)
        {
            return "B";
        }
    else if(70 <= a )
        {
            return "C";
        }
    else if (60 <= a)
        {
            return "D";
        }
    else 
        {
            return "F";
        }
    }
console.log(grade(95));
console.log(grade(83));
console.log(grade(70));
console.log(grade(61));
console.log(grade(12));
*/



//6
/*
const a = 12, b = 45 , c = 7;

function Max( a,b,c)
{
    let max;
    if ( a > b && a > c)
        {
            max = a;
        }
    else if(b > a && b > c ) 
    {
        max = b;
    }
    else if (c > a && c > b)
        {
            max  = c;
        }
    return max;
}

console.log(Max(a,b,c));
*/

//7
/* 
const a = 12, b = 45, c = 7;

function isTriangle(a,b,c)
{
    if ((a + b) > c)
        {
            return 'valid';
        }
    else if ((a + c) > b)
        {
            return 'valid';
        }
    else if ((b + c) > a)
        {
            return 'valid';
        }
    else 
        {
            return 'invalid';
        }
}

console.log(isTriangle(a,b,c));
console.log(isTriangle(3,4,5));
*/

//8
/*
function sum()
{
    let sum = 0;
    for (let i = 0; i <= 100; ++i)
        {
            sum += i;
        }
    return sum;
}
console.log(sum());
*/

//9
/*
function mul_7()
{
    for (let i = 1; i <= 10; ++i )
        {
            console.log('7','x', `${i}`,'=', 7 * i);
        }
} 

mul_7();
*/


//10 
/*
let a  = 1;
for ( ; a <= 15; ++a )
{ 
    if ((a % 3 === 0) && ((a % 5) === 0) ) 
    {
    console.log('FizzBuzz');
    }
    else if ((a % 3) === 0) 
        {
            console.log('Fizz');
        }
    else if ((a % 5) === 0)
        {
            console.log('Buzz');
        }
    else { console.log(a)}
}
*/

//11
/*
function fact (a)
{
    let res = 1;
    for (let i = 1; i<= a; ++i)
        {
            res *= i;
        }
    return res;
}

console.log(fact(5))
console.log(fact(6));
*/

//13
/*
function digit(num)
{
  let rev = 0;
  let rem = 0;
  while (num > 0)
    {
        rem = num % 10;
        rev = rev * 10 + rem ;  
        num = Math.floor(num / 10); 
    } 
    return rev;
    
}
console.log(digit(98876));
console.log(digit(90817));
*/

//12
/*
function howMAnyDigits(num)
{
    let count = 0;
    while (num !== 0)
        {
            ++count;
            num = Math.floor(num /= 10);
        }
        return count;
}
console.log(howMAnyDigits(123));
console.log(howMAnyDigits(128));
console.log(howMAnyDigits(123456));
*/

//14
/*
function isPrime(num)
{   
    let count = 0;
    for (let i = 2; i < num; ++i )
        {
            if((num % i ) === 0)
                {
                    ++count;
                }
        }
        if (count === 0) 
        {
            console.log("Is prime");
        }
        else
            {
               console.log( 'is not prime');
            }
}
isPrime(4);
isPrime(1);
*/

//15
//Task 15   What will be printed? 
/*
for (let i = 0; i < 5; i++) {
  if (i === 3) break;
  console.log(i);
}
//ktpi 0,1,2 -u break kani qani vor i = 3 i depqum paymany bavararvum e,
//u katarvum e break hramany*/

//16
/*
for (let i = 0; i < 5; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}
*/
//ktpi 2 i vra tvery, qani vor paymani bavararman depqum 
// inchy aystex (i % 2 === 0)- n e , hramany handisanum e continue-n , 
// hetevabar cikly ksharunakvi 



//17
/*
let i = 0;
while (i < 3) {
  i++;
}
console.log(i);
//ktpi 3
*/

//18
/*
let n = 10;
do {
  console.log(n);
  n++;
} while (n < 5);
//ktpi 10, u durs kga ciklic vorovhetev while mej grvac paymany 
//stugeluc heto durs kga ciklic qani vor 11 < che 5 ic
*/

//19
/*
for (var j = 0; j < 3; j++) {}
console.log(j);
//ktpi 3 , qani vor amen angam j++ klini minchev el chi bavarari paymanin
*/

//20
/*
let count = 0;
for (let i = 0; i < 3; i++) {
  for (let k = 0; k < 4; k++) {
    count++;
  }
}
console.log(count);
//ktpi 12, qani vor 3 angam kkrknvi cikly vori mej cikly pptvum e 4 angam 
*/

//21
const s = "JavaScript";
console.log(s.slice(4)); //sa ktpi "script" qani vor ktrelu e 0-3 rd indexnerin hamapatasxan nishery 
console.log(s.slice(-6, -3));//J
//console.log(s.indexOf("a"));
//console.log(s.lastIndexOf("a"));


