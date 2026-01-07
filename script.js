console.log("Hello World") 
      a=10
      let b=20 
console.log(a+b); 
{
    let b="Mechanical" 
    console.log(b)
}  
const c=100
{
    const c=19 
    console.log(c)
}

var a="Bharath" 

console.log(a) 
console.log(b)   

function visitagain(cal){
    console.log("Visite again") 
    cal();
}

function f(name,callback){
callback(visitagain);
} 

function Thanks(call){
    console.log("Thanks for visit") 
    call(hi);
}  

function hi(){

    console.log("hi ever")
}

f("BIT",Thanks) 

setTimeout(()=>{
    console.log("welcome to Bit")
},5000)

setInterval(()=>{
    console.log("hi")
},1000) 
 
let count=1;
let timer=setInterval(()=>{
    console.log("Welcome BIT") 
    count++; 
    if(count==5){
        clearInterval(timer)
    }
})  


/* ARRAY */

let array =[1,2,3,"BOY",true,'a','b']
console.log(array)
console.log(array[3])
array[3] = "VANAKKAM"
console.log(array[3])
console.log(array.length)
let len = array.length
console.log(array[len-1])
console.log(array)
array.push('c')
console.log(array[len])
console.log(array.pop())
array.shift()
console.log(array)
array.unshift('a')
console.log(array)
array.forEach((val)=>
console.log(val)
)


let arr2 = [6,7,8,9,10]
let arr1 = [5,4,3,2,1]
console.log(arr1.sort())
console.log(arr1.reverse())
console.log(arr1.includes(5))
console.log(arr1.indexOf(2))
console.log(arr1.slice(1,3))
arr3 = arr1.concat(arr2)

newarray = [...arr1]
arr4 = [...arr2]
arr5 = [...arr1,...arr2]
console.log(newarray)
console.log(arr4)
console.log(arr5)
newarray=[...arr1]
arr4=[...arr2] 
arr5=[...arr1,...arr2] 
console.log(newarray)
console.log(arr4)
console.log(arr5)

/* higher order function */

let arr = [1,2,3,4]
let ans = arr.map((val)=>val*2)
console.log(ans)
let evennum=arr.filter((val)=>val%2==0)
console.log(evennum)
let totalsum=arr.reduce((acc,val)=>acc+val,0)
console.log(totalsum)

array = [100,20,50,35,90] 

let final=array.map((val)=>(val+5)*10) 
console.log(final[0]) 


// Objects 
User={
    username:"BHARATH",
    Age:21, 
    city:"chennai", 

    Login(){
        console.log("Your are login ",User.username);
    }, 
    logout : function(){
        console.log("Logout")
    } ,
    User2:{
 username:"Ajith Kumar",
    Age:29, 
    city:"chennai", 

    Login(){
        console.log("Your are login ",User.username);
    }, 
    logout : function(){
        console.log("Logout")
    }
    }}
console.log(User) 
console.log(User.username) 
User.city="Thajavur"
console.log(User.city)
User.Login() 
User.logout()