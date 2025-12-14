
//settimeout eg:
// setTimeout(()=>{
//     console.log("this is timing function")
// },6000)

// let data=function(){
//     console.log("timing function")
// }
// setTimeout(data,4000);

//setintervaleg:
// setInterval(()=>{
//     console.log("hello")
// },1000);

// let data=function(){
//     console.log("timing fun")
// }
// setInterval(data,1000);

//clearinterval eg:
// let i=1;
// let time = setInterval(() => {
//     console.log(i);
//     i++
//     if(i>7){
//         clearInterval(time)
//     }
// }, 1000);

// clearTimeout eg:
// let data =setTimeout(() => {
//     console.log("timings......")
// }, 5000);
// clearTimeout(data)





//task2
// let i=10;
// let timer=setInterval(() => {
//     console.log(i--)
//     if(i < 5){
//         clearInterval(timer)
//     }
    
// }, 1000);


//task1
// let btn = document.createElement('button')
// btn.innerText = "click me";
// document.body.append(btn)
// let i = 1;
// let time = setInterval(() => {
//     console.log(i++);
// }, 1000);
// btn.addEventListener('click',()=>{
//     clearTimeout(time)
// })


//task3 - to local timestring(hms)  use set interval

// let d = document.createElement('h2');
// document.body.append(d)

// let time = setInterval(() => {
//     let date = new Date()
//     d.innerText = "Current time:"+ date.toLocaleTimeString()
// },1000);

//task 4 - traffic signal
let red=document.getElementById('one');
let yellow=document.getElementById('two');
let green=document.getElementById('three');
function signal() {
    red.style.backgroundColor = 'red';
    yellow.style.backgroundColor = 'white';
    green.style.backgroundColor = 'white';

    setTimeout(() => {
        red.style.backgroundColor = 'white';
        yellow.style.backgroundColor = 'yellow';
    }, 1000);

    setTimeout(() => {
        yellow.style.backgroundColor = 'white';
        green.style.backgroundColor = "green";
    }, 2000);

    setTimeout(() => {
        green.style.backgroundColor = 'white';
        red.style.backgroundColor = 'red';
    }, 3000);
}
setInterval(signal, 3000);