/* chapter-1(The Dom)
is a structured representation of a web page that allows developers to access, modify, and control its content and structure using JavaScript.
html se element select krna
text badalna
html badalna
css badalna
attribute
event listeners

-> Selecting Elements : document.
1.getElementById = select the element by id only / select only id only/ id must be unique
2.getElementsByClassName = select the element by Class name/ return a array like element
3.querySelector = select any valid css selector 
select the only first query/multipurpose if we select the id we need to initialize #
4.querySelectorAll = select the all queries from any css element.

-> Text content access:
1.innerText = change the text// ignore hidden text
let h1 = document.querySelector("h1");
h1.innerText = "prem is fine"
console.dir(h1)
2.textContent = also change the text// include hidden text
let h1 = document.querySelector("h1");
h1.textContent = "prem is fine"
3.innerHTML = changes the html 
let h1 = document.querySelector("h1");
h1.innerHTML = "<i>hey pp</i>"  // it returns the i tag in the document

-> Attribute manipulation :
1.getAttribute = return the inner attribute value of any tag
let h1 = document.querySelector("h1");
console.log(h1.getAttribute("href"));
2.setAttribute = set the value of attribute 
let a = document.querySelector("a");
a.setSttribute("attributename","value");
3.removeAttribute = for deleting the attribute
let a = document.querySelector("a");
a.removeAttribute("href");

-> Dynamic DOM Manipulation :
1.createElement = we can create any element/tag
let h1 = document.createElement("h1");
h1.textContent = "hello prem";
document.querySelector("body").append(h1)
document.querySelector("body").prepend(h1) or
document.body.append(h1)
2.appendChild = added as a last element
3.removeChild = remove the element
let prem = document.querySelector("div");
prem.removeChild(elementNode);
4.prepend = added as a first element

-> Styling updtes :
.style = change the styles of an element
let h1 = document.querySelector("h1");
h1.style.color = "red";
console.dir(h1);
classList(.add(), .remove(), .toggle()) add and remove the class of any tag
add remove the value of attributes / classlist
h1.classList.add()

Qn.1) What id DOM? How does represent the html structure
The DOM stands for Document Object Model.
It is a programming interface that allowa developers to access modify and control its content and structure using javascript.
it is a tree like structure.

Qn.2) Name the type of nodes in dom tree?
element, text, comment.

Qn.3) What the differnce bw element node and a text node
element node->actual html tag it can have child node
text node->content inner the tag,it can't have child node

Qn.4) What is the difference bw getelementbyid & queryselector?
getElementbyId-> only take id name note class, tag/ the id must be unique.
querySelector-> Multipurpose/ select id,class,attrubute also.

Qn.5) What does getElementbyClassName return? is it an array?
it will return HTML collection this is look like an array not exactly an array.


Qn.6) Use querySelectorAll to select all buttons with class "buy-now".
<button class="buy-now"> Buy now </button>
<button> add to cart </button>
<button class="buy-now"> Buy now </button>
ans) let buynow = document.querySelectorAll(".buy-now");
console.log(buynow);

Task-1: Select the heading of a page by ID and change its text to "Welcome to Sheriyans!".
let headingid = document.querySelector("#headingid");
headingid.textContent = "Welcome to sheriyans";
console.log(headingid);

Task-2: Select all <li> elements and print their text using a loop.
let lis = document.querySelectorAll("li");
lis.forEach(funtion(val){
console.log(val.textContent);
});

Qn)  What is the difference bw innerText, textContent, and innerHTML?

Qn) When should u use textContent instead of innerText?
textcontent is a new and faster method and put all hidden content

Task-3: Select a paragraph and replace its content with: <b> Udate </b> by javascript
let p = document.querySelector("p");
p.innerHTML = "<b> Udate </b> by javascript";

Qn) How do u get the src of an image using js?
let img= document.querySelector("img");
console.log(img.src); ya fir 
console.log(img.getAttribute("src"));

Qn) What does setAttribute() do?
Change the attribute of an element.
let img = document.querSelector("img").setAttribute ("src", "paste new src"); 

Task-4: Select a link and update its href to point to https://sheriyans.com.
let a = document.querySelector("a").
a.href = "https://sheriyans.com"; ya fir 
a.setAttribute("href", "https://sheriyans.com");

Task-5: Add a title attribute to a div dynamically:
let div = document.querySelector("div");
div.setAttribute("title", "some info");

Task-6: Remove the disabled attribute from a button
let btn = document.querSelector("button");
btn.removeAttribute("disabled attribute")

Qn) What does create element do?
document.createElement("h1");
console.log(h1);

Qn) Difference bw appendchild() & prepend().
appendChild() - add element at the last
prepend() - add element at beginning

Qn) Can u remove an element using removeChild()
yes
document.querySelector("div").removeChild(elementNode)

Qn)Task-7: Create a new list item <li> New Task </li> and add to the end of a <ul>.
let ul = document.querSelector("ul");
let li = document.createElement("li");
li.textContent = "New Task";
ul.appendChild(li);

Task-8: Create a img element with a placeholder source and add it at the top of a div:
let img = document.createElement("img")
img.setAttribute("src", src link);
document.querySelector("div").prepend(img);

Task-9: Select the first item in a list and delete it from the DOM.
let ul = document.querySelector("ul");
let li = document.querSelector("li");
ul.removeChild(li);

Qn) How do u change the bg color of an element?
element.style.backgroundColor = "red";

Qn) What is the difference bw classList.add() and classlist.toggle()?

Task-10: Add a highlight class to every even item in a list.
let li = document.querySelectorAll("ul li:nth-child(2n");
console.log(li);

Task-11: Toggle a class active on a button when clicked (Hint: Use classlist.toggle()).


Task-12: Set the font size of all <p> elements to 18px using .style
let p = document.querySelectorAll("p");
p.forEach(funtion (elem) {
elem.style.fontSize = "18px";
})
*/

/* Chapter-2(Event & Event Listeners)

Browser me page parr koi bhi harkat karo event raise ho jayega.
Event listner ka mtlv hai apne koi action ka reaction diya
element.addEventListener("eventname", function(){
   ////
})

*Event Binding: addEventListener, removeEventListener

1. addEventListener :
// function prem() {
//   p.style.color = "blue";
// } 
let h1 = document.querySelector("h1");

h1.addEventListener("click", function() {
  h1.style.color = "blue";
});

let p = document.querySelector("p");
p.addEventListener("dblclick", prem);

2. removeEventListener :
p.removeEventListener("dblclick", prem);

*Common events: click, dblclick, change, input, mouseover,mouseout,mousemove, submit, keyup, Keydown

input -> for taking input 
let inp = document.querySelector("input");
inp.addEventListener("input", function(data){
  if (data.data !== null){
  console.log(data.data);
  }
})

change -> 
let sel = document.querySelector("select");
let device = document.querySelector("#device");
sel.addEventListener("change", function(dets){
  device.textContent = `${dets.target.value} device selectded`;
});

submit -> don`t want to refresh the page
let form = document.querySelector("form");
form.addEventListener("sumbit", function(dets){
  dets.preventDefault();
})

mouseover -> 
let prem = document.querySelector("#prem");

prem.addEventListener("mouseover", function (){
  prem.style.background = "yellow";
});
prem.addEventListener("mouseout", function (){
  prem.style.background = "red";
})

mousemove -> 
let prem = document.querySelector("#prem");

window.addEventListener("mousemove", function (dets){
  prem.style.top = dets.clientY + "px";
  prem.style.left = dets.clientX + "px";
});

*Event object: target, type, preventDefault.

*Event bubbling - jispe event aayega agr uspr listener nhi hua to hmara event uske parent par listener dhundega aur aisa krte krte par ki trf move krega. 
document.querySelector(".nav")
.addEventListener("click", function(){
  alert("clicked");
})

let ul = document.querySelector("ul");
ul.addEventListener("click", function(dets){
  dets.target.style.textDecoration="line-through"
})

*Event Capturing - 

// Task :
// Live character counter : 
let inp = document.querySelector("input");
let span = document.querySelector("span");
inp.addEventListener("input", function(){
  // span.textContent = inp.value.length;
  // span.textContent = 20-inp.value.length;
  let left = 20 - inp.value.length;
      span.textContent = left;
  if(left < 0){
    span.style.color = "red";
  }
  else{
    span.style.color = "black";
  }
})
*/

/* Chapter-3(Form & Form Validation)

*Reading values from input:
*Prevent default submission:
*Showing error msg conditionally:
*JS based validtion:

let nm = document.querySelector("#name");
let form = document.querySelector("form");

form.addEventListener("submit", function (dets){
  dets.preventDefault();

  if(nm.value.length <= 2) {
     document.querySelector("#hide").style.display = "initial";
  }
  else{
     document.querySelector("#hide").style.display = "none";
  }
});

*Inline validation:
use in html tag like
<input requred minlength="3" maxlength = "10"  id="name" type="text" placeholder="name">

*Pattern attribute:
<input pattern = "[a-z]{3,8}">
    
*Custom Regex:
checks the given is valid or not returns true/false 
const regex = regex code;
let ans = regex.test("jo test krna ho");
console.log(ans);

Task: Email and password validator:
*/

/* Chapter-4(Timers And Intervals)

// setTimeout = sirf 1 bar chlta h
setTimeout(function(){
  console.log("Hello")
}, 5000) // = 5 seconds

// setInterval = baar baar chlta h
setInterval(function(){
  console.log("Hello")
}, 5000)

// clearInterval = rokne ke liye 
let count = 10;
let interval = setInterval(function (){
  if (count >= 0) {
    console.log(count);
    count--;
  } else clearInterval(interval);
}, 1000);

// clearTimeout
*/

/* Chapter-5 (LocalStorage, sessionStorage, cookies)
// localStorage -> aapke browser ke andar data store karna jo ki browser band hone par bhi delete nahi hoga.

// sessionStorage -> ye apke data ko temporarirly store karta hai matlb ki tab band hua aur data gaya.

// cookies -> ye bhi data store krta hai and apka data browser ke cookies name ki property me save hota h and ye coookie concept kam data ya light data ke liye hota h 

localStorage API 
-> store kaise kre
let val = localStorage.setitem("name", "value");
-> data fetch kaise kare
let val = localStorage.getitem("name");
-> remove kaise kre
let val = localStorage.removeitem("name");
-> update kaise kre
let val = loclStorage.setitem("name", "value");
-> clear
localStorage.clear;

sessionStorage API
for temporary use only

cookies -> Browser me chhota data store krne ke liye cookie ka istemal hota hai nearly 4kb
document.cookie = "age=26"
*/



