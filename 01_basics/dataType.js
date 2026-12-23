let score = "nikhil";
// this is how we can check the datatyoe of any varible 
console.log(typeof score);

// type conversion 

let valuenumber = Number(score);
console.log(valuenumber);
console.log(typeof valuenumber);


// "33"=>33
// "33abc"=>NaN




// ""=> false and "djnasjfnj"=> true
// number to string is allowed in this


//-------------------------------------------------


// operations 

let value = 3;
let negval = -value
console.log(negval)

// arthematic operation

let str1 = "nik"
let str2 = " panthi"
let str3 = str1+str2
console.log(str3) // there is no problem in this 

console.log("1"+2);
console.log(1 +"2")
console.log("1"+"2")

console.log("1"+ 2 + 2) // => 122
console.log(1+ 2 + "2") // => 32 

// so to avoid these kind of problem use parethesis 

//-------------------------------------------
//#comaparion operators 

// we cannot compare same datatype 
/*console.log("2">1)//=> 
console.log("2">1)*/

console.log(null>0)
console.log(null == 0)
console.log(null>=0)
//-
console.log(undefined<0)
console.log(undefined==0)
console.log(undefined>=0)

// strict compariosn 

// ===  =>  data type and value dono ko check krta hai 
// ==   => only checks the value 


// --------------------------------------

   // summary of datatype 

// # peimitive

   // string , number , boolean , null, undefined , symbol, bigint

    // agar hamare pass do symbol variables hai and unki value bhi same hi hai toh wo bhi alag alag hoge 
  const id = Symbol('123');
  const anid = Symbol('123');
  console.log(id===anid)
 const bignumber = 23453274632476n
// # refernce and  non-primitive



    // arry, object, function => inka datatype object hota hai

    








