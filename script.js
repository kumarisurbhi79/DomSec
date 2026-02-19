// <!-- ////3 Feb ///// -->



// let btn = document.getElementById('button');
// btn.addEventListener("click", function(){
//     alert("button clicked");
//     // console.log("button clicked");
// })


// let btn = document.getElementById('button');
// btn.addEventListener("dblclick", function(){
//     alert("button double clicked");
// })

// let inputbox = document.getElementById('box');
// inputbox.addEventListener("keydown", function(t){
//     alert("you press key")
// })

// let inputbox = document.getElementById('box');
// inputbox.addEventListener("keyup", function(){
//     alert("you release key")
// })

// let inputbox = document.getElementById('box');
// inputbox.addEventListener("keypress", function(){
//     alert("you press key")
// })


// let form = document.getElementById("myform");
// form.addEventListener("submit", function(e){
//     e.preventDefault();
//     alert("form submitted");
// })


// let box = document.getElementById("box");
// box.addEventListener("mouseover", function(){
//     box.style.backgroundColor = "red";
// })

// box.addEventListener("mouseout", function(){
//     box.style.backgroundColor = "green";
// })  

// box.addEventListener("mouseleave", function(){
//     box.style.backgroundColor = "green";
// })  

// box.addEventListener("mouseenter", function(){
//     box.style.backgroundColor = "green";
// })  


// document.body.style.height = "2000px";

// window.addEventListener("scroll", function(){
//     // alert("scrolling...");
// })



// let inputbox = document.getElementById('input');
// let btn = document.getElementById('button');
// btn.addEventListener("click", function(){
//     inputbox.focus();
// })

// let inputbox = document.getElementById('input');
// let btn = document.getElementById('button');
// btn.addEventListener("click", function(){
//     inputbox.desabled = true;
// })


// let textbox = document.getElementById('text');
// let btn = document.getElementById('hide')

// btn.addEventListener("click", function(){
//     textbox.style.display = "block";
// })


// const box = document.getElementById('box');

// box.addEventListener("keyup", function(e){
//     // console.log(e.target.value)
//     console.log("musu")
// })

// const from = document.getElementById('myform');

// from.addEventListener("submit", function(e){
//     e.preventDefault();
//     console.log("form submitted");
// })


// const box = document.getElementById('box');

// box.setAttribute("placeholder", "Enter your name");

// let type = box.getAttribute("placeholder");
// console.log(type);
// box.removeAttribute("placeholder");


// console.log(p.innerText);
// console.log(p.textContent);
// console.log(p.innerHTML);


// let box = document.getElementById("box");
// box.style.backgroundColor = "yellow";
// box.style.width = "200px";
// box.style.height = "200px";
// box.style.border = "2px solid black";   
// box.style.borderRadius = "10px";



// const list = document.getElementById("myList");
// const changeStyleBtn = document.getElementById("changeStyle");

// changeStyleBtn.addEventListener("click", () => {
//     list.style.listStyleType = "circle"; 
// });

// let box = document.getElementById("box");
// let btn = document.getElementById("btn");

// btn.addEventListener("click", function () {
//   box.classList.toggle("active");
// });


// function sayHello() {
//   alert("Hello Musu 👋");
// }


// let div = document.createElement("div");
// div.innerText="heloo world";
// document.body.append(div);



// document.getElementById("appendChildBtn").addEventListener("click", function () {
//   let li = document.createElement("li");
//   li.innerText = "Added by appendChild";

//   document.getElementById("list").appendChild(li);
// });

// document.getElementById("appendBtn").addEventListener("click", function () {
//   let li = document.createElement("li");
//   li.innerText = "Added by append";

//   document.getElementById("list").append(li, " (text)");
// });

// document.getElementById("prependBtn").addEventListener("click", function () {
//   let li = document.createElement("li");
//   li.innerText = "Added by prepend";

//   document.getElementById("list").prepend(li);
// });




// <!-- ////4 Feb ///// -->





// const car = document.getElementById('car');

// displaycaroption = function(){
//     const selectedcar = car.value;
//     alert("you have selected " + selectedcar);
// }
// car.addEventListener("change", displaycaroption);


// const box = document.getElementById('box');

// function printcoordinates(e){
// const x = e.clientX;
// const y = e.clientY;
// console.log("x: " + x + " y: " + y);
// }
// box.addEventListener("mousemove", printcoordinates);


// const name = document.getElementById('name');

// function handleInput(event){
//     console.log("event" , event);
//     event.preventDefault();
// }
// name.addEventListener("input", handleInput);


// const btn = document.getElementById('btn');

// function printelement(e){
//     console.log("elemant name" , e.target);
// }
// btn.addEventListener("click", printelement);


// const btn = document.getElementById('btn');

// function printelement(e){
//     console.log("elemant name" , e.currentTarget);
// }
// btn.addEventListener("click", printelement);


// const parent = document.getElementById('parent');
// const paraOne = document.getElementById('para-one');
// const paraTwo = document.getElementById('para-two');
// const paraThree = document.getElementById('para-three');
// const btn = document.getElementById('btn');

// function handleclick(){
    // console.log(paraTwo.parentElement);
    // console.log(paraTwo.parentElement.children);
    // console.log(paraTwo.nextElementSibling);
    // console.log(paraTwo.previousElementSibling);
// }
// btn.addEventListener("click", handleclick);


// const list = document.getElementById('list');
// const target = document.getElementById('target');
// const btn = document.getElementById('btn');

// function insertitem(){
//     const newitem = document.createElement('li');
//     newitem.innerHTML = "car 0";
//     list.insertBefore(newitem, target);
// }
// btn.addEventListener("click", insertitem);


// const container = document.getElementById('container');

// const student = [
//     {name: "surbhi", age: 22},
//     {name: "aarti", age: 23},
//     {name: "bharti", age: 12}
// ];
// student.forEach(function (student){
//     container.innerHTML +=
//     `<div class="student-card">
//         <h2>${student.name}</h2>
//         <p>Age: ${student.age}</p>
//     </div>`
// });




// <!-- ////5 Feb ///// -->




// const box = document.getElementById('box');

// const btn = document.createElement('button');
// btn.innerText = "Click me";
// box.insertAdjacentElement("beforebegin", btn);
// box.insertAdjacentElement("afterbegin", btn);
// box.insertAdjacentElement("beforeend", btn);
// box.insertAdjacentElement("afterend", btn);


// const box = document.getElementById('box');
// const heading = document.getElementById('heading');
// const removeBtn = document.getElementById('removeBtn');
// const headingone = document.getElementById('headingone');
// const headingtwo = document.getElementById('headingtwo');


// function removeElement(){
//     heading.remove();
// }
// removeBtn.addEventListener("click", removeElement);


// function removeElement(){
//     box.removeChild(headingone);
// }
// removeBtn.addEventListener("click", removeElement);


// function removeElement(){
   
//     const para = document.createElement('p');
//     para.innerText = "This is a new paragraph";
    
//  heading.replaceWith(para);
// }
// removeBtn.addEventListener("click", removeElement);

// function removeElement(){
   
//     const para = document.createElement('p');
//     para.innerText = "This is a new paragraph";
    
//  box.replaceChild(para, headingone);
// }
// removeBtn.addEventListener("click", removeElement);




// const one = document.getElementById('one');
// const two = document.getElementById('two');
// const three = document.getElementById('three');
// const four = document.getElementById('four');

// one.addEventListener("click", ()=>{
//     console.log("one");
// })

// two.addEventListener("click", ()=>{
//     console.log("two");
// })

// three.addEventListener("click", ()=>{
//     console.log("three");
// })

// four.addEventListener("click", ()=>{
//     console.log("four");
// })




// const one = document.getElementById('one');
// const two = document.getElementById('two');
// const three = document.getElementById('three');
// const four = document.getElementById('four');

// one.addEventListener("click", ()=>{
//     console.log("one");
// }, true)

// two.addEventListener("click", ()=>{
//     console.log("two");
// }, true)

// three.addEventListener("click", ()=>{
//     console.log("three");
// }, true)

// four.addEventListener("click", ()=>{
//     console.log("four");
// }, true)



// const one = document.getElementById('one');
// const two = document.getElementById('two');
// const three = document.getElementById('three');
// const four = document.getElementById('four');

// one.addEventListener("click", ()=>{
//     console.log("one");
// })

// two.addEventListener("click", ()=>{
//     console.log("two");
// })

// three.addEventListener("click", (e)=>{
//     console.log("three");
//     e.stopPropagation();
// })

// four.addEventListener("click", ()=>{
//     console.log("four");
// })



// const one = document.getElementById('one');
// const two = document.getElementById('two');
// const three = document.getElementById('three');
// const four = document.getElementById('four');

// one.addEventListener("click", ()=>{
//     console.log("one");
// })

// two.addEventListener("click", ()=>{
//     console.log("two");
// })

// three.addEventListener("click", (e)=>{
//    three.style.backgroundColor = "black";
//    e.stopImmediatePropagation();
// })

// three.addEventListener("click", (e)=>{
//     console.log("three");
// })

// four.addEventListener("click", ()=>{
//     console.log("four");
// })





// <!-- ////6 Feb ///// -->


















// <!-- ////9 Feb ///// -->

    // const taskInput = document.getElementById("taskInput");
    // const addBtn = document.getElementById("addBtn");
    // const taskContainer = document.getElementById("taskContainer");
    // const taskCount = document.getElementById("taskCount");

    // let count = 0;

    // addBtn.addEventListener("click", () => {
    //   const taskText = taskInput.value.trim();
    //   if (taskText === "") {
    //     alert("Task empty");
    //     return;
    //   }
    //   const taskDiv = document.createElement("div");
    //   taskDiv.className = "task";

    //   const taskName = document.createElement("span");
    //   taskName.innerText = taskText;

    //   const deleteBtn = document.createElement("button");
    //   deleteBtn.innerText = "Delete";

    //   deleteBtn.addEventListener("click", () => {
    //     taskDiv.remove();
    //     count--;
    //     taskCount.innerText = count;
    //   });

    //   taskDiv.appendChild(taskName);
    //   taskDiv.appendChild(deleteBtn);
    //   taskContainer.appendChild(taskDiv);

    //   count++;
    //   taskCount.innerText = count;

    //   taskInput.value = "";
    // });





//     const input = document.getElementById("input");
// const btn = document.getElementById("btn");
// const div = document.getElementById("div");
// const secbtn = document.getElementById("secbtn");

// btn.addEventListener("click", function () {
//     const text = input.value;
//     const p = document.createElement("p");
//     p.innerText = text;

//     const openBtn = document.createElement("button");
//     openBtn.innerText = "Open Modal";
//     div.appendChild(p);
//     div.appendChild(openBtn);

// const checkbox = document.createElement("input");
// checkbox.type = "checkbox";
// div.appendChild(checkbox);



//     openBtn.addEventListener("click", function () {
//         const para = document.createElement("p");
//         para.innerText = "hiiiiiiiii";
//         div.appendChild(para);
//     });

//     secbtn.addEventListener("click", function () {
//     const allCheckbox = document.querySelectorAll("input[type='checkbox']");
//     allCheckbox.forEach(function (cb) {
//         cb.checked = true;
//     });
// });


// });







