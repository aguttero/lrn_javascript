# JS Tutorial Udemy Complete Full Stack Web Dev Bootcamp
# FrontEnd JavaScript
## browser console tricks
- opt + cmd + i > open dev tools
- Sources > left nav bar '>>' Snippets (to write small scripts) > + New snippet > code lines
  - to run > bottom right corner or cmd + Enter

## documentation
https://developer.mozilla.org/en-US/docs/Web/JavaScript
https://www.w3schools.com/js/
https://github.com/rwaldron/idiomatic.js > style convention

## google search help tips
mdn > feature > looks for doc in mozilla dev network
ie: mdn parseInt
ie: javascript convert string to number

## Mozilla Tutorial
https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting

## JS Style convention
https://github.com/rwaldron/idiomatic.js
strings " (double quotes) 

## Data types
- string ""
- number
- boolean > true false
> to find type > typeof([element])

## comments
// single line comment
/* multi
line
comment */

## variables
var myName = "Alejo";
var yourName = "Guille";
keyword varName = value
type 'myName' in the console > returns the value
To modify exisiting var > varName = "new name"
> concatenate : alert ("My name is: " + myName + " and yours is: " + yourName);
- var name can't start with a number
- var name can only have letters, numbers, underscore and '$'
- var names in camelCase
> to output to console: console.log([element]);

### methods
varName.lenght;
varName.slice(start_postion, end_position (not included));
varName.toUpperCase(); .toLowerCase(); 

### Block Scope
let and const have block scope - the block level where they are declared (the {} is the scope)
var has either global scope or function scope

### Hoisting
a var declared with var can be used before the declaration line
Same as with functions

### strict mode
'use strict';

### Primitive and reference values
let & const that hold numbers or strings are primitives
Other objects store a reference (pointer to memomory address)

#### CONST reference can be changed by methods
because memory addess pointer remains unchanged
These two examples work ok
ie:
const hobbies = ['Sports'];
hobbies.push('Cooking');

ie:
const person = {age: 30};
person.age = 32;

#### spread operator
To force a copy of a var of array or object 
ie:
let person = {age: 30};
let anotherPerson = {...person };
let hobbies = ['sailing'];
let otherhobbies = [...hobies];

Extracts all keys and values from an object or array and adds it to the new object or array

#### Direct OBJECT or ARRAY == or === COMPARISON does not work.
Returns false of two identical objects are compared
Because the var stores a memory poiinter, so the logical operator compares memory pointers, not values,

## Garbage collection
https://v8.dev/blog/free-garbage-collection
Works automagically in the browser runtime
Heap memory management
ie: Set var values to = null when no longer needed
Beware of "memory leaks"
- ie: unused objects where yoo still hold references to
- ie: event listeners create duplicated anonymus functions


## Arithmetic operators
Modulo operator
var e = 9 % 6; > reminder of division = 3
x = x + 1 > x++; x--;
x = x +2 > x += 2 (+ - * /)
Math.floor(varName) > Rounds down to largest integer
Math.random(); > pseudo random 0 to 1 (not including 1)

### dice roll
var n = Math.random();
n = Math.floor(n*6) + 1;
console.log (n);

## logical operators
=== is equal to and data type match
!== is not equal to
== is equal to and don't care about data type match ( 1 == "1" > true)


## Falsy and truthy values
a variable with value = 0 is evaluated as false, otherwise as true (even negatives)
a string var with '' or null  is evaluated false, otherwise true
0 > false
"" > false
null > false
[], {}, all objects or arrays > always true (even empty)
null, undefined, NaN > false

## combiners
&& AND
|| OR
! NOT

## arrays
var myArray = ["a","b","c","d","e"];
myArray[0]; > a
myArray.length; > 5
myArray.includes("d"); > true (boolean)
myArray.push("f"); > add to the end of the array
myArray.pop(); > removes the last element of the array

## Operator precedence TABLE
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence
AND has precedence over OR
&& has precedence over ||

## Functions
* definition / creation
function functionName() {[function instructions];}
function functionName(parameter) {[function instructions][parameter];}
function functionName(parameter) {[function instructions][parameter]; return [element];}

* call function
functionName();

### function inside an object is called method
ie:
const person = {
  // greet method:
  greet: function fnGreet() {
    console.log('fnGreet > Hello there!');
  }
};

person.greet();

### function declaration/statement vs function expression
ie declaraion:
function startGameHandler() {
  console.log("Game Starting...");
}
- function gets hoisted and initialized
- can be declared anywhere in the .js file

ie statement:
const start = function startGameHandler() {
  console.log("Game Starting...");
};
- Hoisted but not initialized
- has to be declared before use in the .js file

### functions are objects and can be assigned to variables
ie:
const start = function startGameHandler() {
  console.log("Game Starting...");
};

### anonymous function
useful for functions that are called only once in the script
ie:
const start = function () {
  console.log("Game Starting...");
};

ie:
startGameBtn.addEventListener("click", function () {
  console.log("Game Starting...")
});

NOTE: does not diplay function name in the error message (for debugging purposes)

option to solve this: add a name and declare it in the same  and unique line where it is used:

ie:
startGameBtn.addEventListener("click", function starGame () {
  console.log("Game Starting...")
});

#### Arrow function in anonymous functions

ie: const add1 = function (a,b) { return a+b; }
ie: const add2 = (a,b) => a+b; //single line fn > omit {} and return keyword
ie: const add3 =  () => {do something;} // no arguments > empty ()
ie: const add4 =  arg => {do something;} // one arg > omit ()

#### function that returns an object with shortened syntax:
ie: const loadPerson = pName => ({name: pName});
Extra () neede around the object, otherwise {} would be interpreted as the function body delimiters.

### Arguments > Default values
if missing argument JS will not generate an error as Python does
ie: 
const getWinner = (cChoice, pChoice = DEFAULT_VALUE) => { do something; return;}

### Arguments > REST OPERATOR
Calling a function with multiple parameters:
* Use a list as parameter, iterate thr list
ie: const sumUp = (numbers) => {
  let sum = 0;
  for (const num of numbers) {
    sum += sum;
  }
  return sum;
  };
  console.log (sumUp([1,5,10,-3,6,19,...,n]));

* RECOMMENDED FOR ES6 > use REST operator
* Use rest ... operator > merges parameters into an array:
* needs to be the last in the fn declaration argumet list
* only one rest paramenter in the fn declaration
ie: const sumUp = (...numbers) => {
  let sum = 0;
  for (const num of numbers) {
    sum += sum;
  }
  return sum;
  };
  console.log (sumUp(1,5,10,-3,6,19,...,n));

* This is how it was done before ES6, then replaced by REST operator
* Don't USE THIS SYNTAX. is OLD
* use 'arguments' keyword (requires function keyword in fn declaration instead of arrow fn)
ie: const sumUp = function () {
  let sum = 0;
  for (const num of arguments) {
    sum += sum;
  }
  return sum;
  };
  console.log (sumUp(1,5,10,-3,6,19,...,n));

### callback functions / functions in functions


### .bind()
functionName.bind(this, parameter1, .. ,n) prepares the function for execution. 
useful when functions are executed by an event listener or other trigger
  - parametr1 is always processed as first argument
  - See example in academind/calculator/app.js and academind/function_tut/app.js

### .call() .appy()
- similar to bind but immediately executes the function 

  
### Fat Arrow function
Arrow functions give you two massive benefits:
1. Shorter, Cleaner Syntax
if has only one line you omit {} and return. It implicity returns the value
```js
// Traditional
const add = function(a, b) { return a + b; };

// Arrow function (Ultra-short!)
const add = (a, b) => a + b; 
```
2. They inherit the 'this'
In traditional functions, the keyword this changes meaning depending on how the function was called, which causes notorious bugs in JavaScript.
• Arrow functions do not have their own this. They inherit this from the surrounding code (the lexical scope).
• In UI development (like your Adobe Express Add-on button), this makes it incredibly easy to reference your outer class or components without having to use .bind(this).

## Control flow structure
Control Structures (MDN): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling

JavaScript Loops (MDN): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration
### if 
if ( var === value){
doThis();
} else {
doThat();
}

if ( var === value){
doThis();
} else if (condition) {
doThat();
}

### if ternary operator
const userName = isLogin ? 'Max':null
  condition: isLogin
  value if true: 'Max'
  value if false: null

### Boolean tricks - See session 96

Boolean coercion via double bang operator: !!
- !!"" or !!1 to convert falsy or thruty into false or true

Default value assignment via OR operator:
it returns the second value if the first is false or falsy
if returns the first if is truthy
- const name = someInput || 'Max';

Return the last value via AND operator (if both true, otherwise returns the first)
- const name = isLoggedIn && 'Max'

### Switch case 
internaly performs a === operation (value and type)

switch (ev) {
  case  LOG_EVENT_PLAYER_ATTACK:
    do somthing a;
    break; // if you don't put break, it will evaluate other cases too
  case OTHER_VALUE_B:
    do otherthing b;...
    break;
  default:
    do this if no case is matched;
}

### while loops
while (condition) {
  //do something
}
use 'break' to exit the loop

### do while
executes body first and then checks the condition:
let counter = 0;
do {
  something;
  counter++;
} while (counter < 5);
use break to exit the loop

### for loops
1. for loop - Counter
for (start; end; change)
for (i=0; i<2; i++) {
  //do something 
} // i++ runs just before the closing bracket '}'

2. for-of loop
for every element in the array
for (const arrayElement of arrayName) {
console.log(arrayElement);
}

3. for-in loop
for every key in an object
for (const key in obj) {
console.log(key);
console.log(obj[key]);
}

### break and continue
- break: exits for or while loops in the current iteration
- continue: skips current loop iteration and moves to the next iteration

### labeled statement
to break or continue an outer loop (for or while) from an inner or outer loop. 
ie:
let j =0;
outerWhile: do {
  console.log('Outer', j);
  innferFor: for (let k = 0; k < 5; k++) {
  if (k ===3 ){
    break outerWhile;
  }
  console.log('Inner', k);
  }
  j++M
} while (j<3);


### Error Handling - Try / catch - Finally
Generate and error
throw error;

try {} catch (error) {error handling fall back logic} finally { always executes no matter if there whas error or not}

If you re throw the error, then only the code in finally executes and not the rest of the remaining code in the scrpit

## DOM
### JS script position in html page
#### defer and async (for external scripts > .js files)
* js code always has to load after the html elements that it has to interact with
Otherwise it tries to modify an element that does not exist
* place just before </body> as general best practice
  * this will start .js download and then execution once html parsing reaches the <script> tag
* further control:
* defer:
  * place just before </head> add defer or async
  * defer downloads .js without blocking html parsing, but waits until index.html parsing ends to execute the .js code
  * defer also guarantees the .js execution order
* async:
  *  waits until .js is downloaded and runs (independently of what is going on with html parsing) blocks html parsing once .js starts execution
  * async does not guarantee .js execution order the .js file that finishes loading first executes first, mind dependencies between .js files
  * ie: <script src="assets/app.js" async></script>
  * ie: <script src="assets/app.js" defer></script>

#### JS healt-check
add just before </body>
<script src="index.js" charset="utf-8"></script>
in index.js > alert("health-check ok");

### console commands // DOM navigation and reference
document; > shows the doc tree
console.dir(document); > shows detaild JS object with all properties
  - body
  - documentElement
  - head
window; > topmost object that browser exposes (tab in browser)
  - window.alert() = to alert()... browser automatically adds 'window.' to everything
  - window.outerHeight // outerWidth
document.firstElementChild;
document.lastChild.firstElementChild; // and so on, multiple options
- in browser dev tool > 'Elements' > right click > copy JS path
i.e: document.querySelector("body > ul > li:nth-child(2)");

In dev tools > elements $0 is the element you clicked on
console.dir($0); will detail the selected element
if h1 is selected is equivalent to: console.dir(h1);

* selector.click(); > performs click action
i.e: document.querySelector("body > input[type=checkbox]").click();

### query DOM elements
Most used query functions
single element:
- querySelector(); > uses CSS selector. First match element
- getElementById(); > uses htm id selector
multiple element:
- querySelectorAll(); > CSS selector
- getElementsByTagName(); or by class name etc > shows properties like innerHTML, innerText, etc

### document selectors
document.body
document.head
document.documentElement > selects the <html> element node

### documentation
https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/learn/lecture/16013424#overview

https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById
https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll
https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName
https://developer.mozilla.org/en-US/docs/Web/API/Element/getElementsByTagName
https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByName

#### examples
* id
document.getElementById('main-title'); (has to be an element id)
console.dir (document.getElementById('main-title'));

* save in a const and search for child elements only in that node
const h1 = document.getElementById('main-title');
h1.querySelector() // ZAG Can't user getElementbyID in here, but all others yes

* querySelector
searches element tags or #ids or .class-name
const ul = document.queruSelector('ul');
ul.querySelector('li'); > first matching 'li' in ul

document.querySelector('.list-item') > returns first matching element 
  .list-item  > CSS class 
  #list-item > CSS id

document.querySelector('ul li:first-of-type') > returns first matching element 
document.querySelector('ul li:lastt-of-type') > returns first matching element 


* querySelectorAll > returns all matching items
document.querySelectorAll('.list-item') > returns array of matching elements 



* class Name (not often used) (CSS class name)
document.getElementsByClassName('list-item'); > array


### nodes and elements
- nodes > objects that make up the domn
- elements >HTML tags > element nodes or 'elements'
  - have special properties and methods to interact with
- text > text nodes
- attributes > attribute nodes

### evaluating and manipulating elements
To see what propoerties are available: > list properties:
- console.dir(p)
- search mdn 'html element name' properties and see 

* get:
ie: 
<p id ="welcome-text" class="text-default">Welcome!</p>
const p = document.getElementById('welcome-text');
p.textContent > "Welcome!"
p,id > "welcome-text"
p.className > "text-default"


* set:
p.className > "new-class" 
p.setAttribute ()

### Attributes and Properties
attributes are what is listed in the html element codelne
properties are those of the JS object

#### setAttribute() and getAttribute
- get and set the values in the html codeline (ie: class or id)
- special attention with 'input' element .value behaviour


### Property getter and setter & Methods
To see what propoerties are available:
console.dir(p)
* get:
car.color; > returns the value of the color property

* set:
document.querySelector("body > ul > li:nth-child(3)").innerHTML = "Tercero";
car.color = "blue"; > sets the value of the property
car.nunberOfDoors = "0";

* method:
* car.drive(); > calls a method

#### get selectors
document.getElements (plural > returns an array, not a single element)
- getElementsByTagName("li")[n];
- getElementsByClassName("[class name]");

- document.getElementById("id") (singular > 'id' are unique)
- ie: document.getElementById("title").innerHTML = "Good Bye"; (si hay html tags dentro del h1, las trae)
- ie: document.getElementById("title").textContent = "Good Bye";

- document.querySelector > returns single item
- allows to mix Tag + id + class +  positional
- also uses the CSS type of selection (#list a) anchor tag, inside a #list id

- document.querySelectorAll > array this is more used than getElementsByTagName
ZAG: 
  - querySelecytorAll produces a snapshot array
  - getElementsByTagName produces a modifiable array

##### example
const allLis = document.querySelectorAll('li');
allLis;
allLis[0];


#### css style manipulation example
- document.querySelector("button").classList.add("invisible");
- document.querySelector("button").classList.remove("invisible");
- document.querySelector("button").classList.toggle("invisible");


#### element content manipulation example:
- document.getElementById("title").innerHTML = "Good Bye"; (si hay html tags dentro del h1, las trae)
- document.getElementById("title").textContent = "Good Bye";

#### element attribute manipulation example:
- document.querySelector("a");
- document.querySelector("a").attributes;
- document.querySelector("a").getattribute("href");
- document.querySelector("a").setattribute("href","https://new.url.example");

### Childs, parents, descendants, ancestors
ie:
* up
p.parentNode > selects any node
p.parentElement > selects only html element node
* down
p.childNodes, children, querySelector...
p.firstChile, firstElementChild, lastChild, lastElementChild
*siblings (in the same hierarchy in the DOM tree, don't need to be the same element > header can be a sibling of ul )
previousSibling, previousElementSibling
nextSibling, nextElementSibling

### closest()

ie:
const liFirst = document.querySelector('li')
liFirst.closest('body') // lets me select an ancester that is up in the tree that indirectly wraps the current selected element

### Style in DOM elements
- via style property (ie backgroundColor)
- via className
- via classList

ie:
const sty = document.querySelector('section');
sty.style.backgroundColor = 'green';

sty.classList. methods > contains, add, replace, reomove, toggle 
.toggle checks if class is set, and toggles it

ie: toggle:
checks if a class is present or not in the element and then toggles it. It does not modify other classes in the element
button.addEventListener ('click', () => {
  section.classList.toggle('visible');
  section.classList.toggle('invisible'); // irrelevant, visible does all the work
});

### creating and inserting elements

* .innerHTML > good when need to change the whole html content (if adding, browser re renders whole thing > bad performance) to add is better insertAdjacentHTML ()
* insertAdjacentHTML() > for simple not complex insertions, or insertions that don't need later changes or js access. better for performance
* createElement()
  appendChild() / append()
  prepend(), before(), after(), insertBefore()

* ie insertAdjacent
const div = document.querySeletor('div');
div.insertAdjacentHTML('beforeend', '<p>Something</p>');

- issue, if adding complex html and need to get direct js access to manage, it is very difficult
- best approach: 

* **ie createElement()**
- always called from document. DOM object > document.createElement()
- syntax: document.crateElement('tag-name');
- ie: const list = document.querySelector('ul'); // to assing the list
  - const newLi = document.createElement('li'); // creates a li element
  - list.appendChild(newLi);
  - newLi.textContent = 'item 4 of list';
  - list.append(new-node1,new-noden,'some text-content-at-end')
  - also list.prepend - add at the beginning
  - also list.lastElementChild.before/after(newLi); (issues with safari)
  - alos list.firstElementChild.replaceWith(newLi);

* insertAdjacentElement('beforebegin', 'afterbegin','before/afterend',new node element ) - no issues with safari

To COPY elements instead of recreate them;
* cloneNode (boolean >deep clone default=false) - true: clones all nested/descendents nodes
ie: const newLi2 = newLi.cloneNode(true);

### Static and Live Node List
ie: If i add an item to a list after assigning it will be static (keep the original snapshot of the element, or dynamic, reflect actual element status)
* static collection: querySelectorAll
* Live Collection: getElementsByTagName/ all getElementsBy* 

### remove elements
check mdn for browser compatibility

replace
list.remove(); // explorer does not support /6 years ago)
list.parentElement.removeChild(list);

### browser support of methods
check mdn for browser support

* broad support:
- appendChild()
- insertAdjacentElement()
- replaceChild()
- removeChild()

* not widely supported by browsers (safari, explorer)
- append(), prepend(), before/after(), replaceWith(), remove()

## Movie database with Modal - l160
### CSS BEM Naming convention
BEM means Block, Element, Modifier
BEM breaks class names down into three parts:
• Block (btn): The standalone component itself (a standard button).
• Element (btn__icon): A child part that belongs inside the block, separated by two underscores (__).
• Modifier (btn--passive): A different style, state, or size of that block, separated by two hyphens (--).

Many multi-word CSS classes already use single hyphens (like btn-primary or nav-bar). Using a double hyphen makes it immediately obvious where the base component's name ends and where its variation begins (for example, primary-btn--large).

#### ie:
<!-- A standard button -->
<button class="btn">Confirm</button>

<!-- A standard button + a modified look -->
<button class="btn btn--passive">Cancel</button>
<button class="btn btn--danger">Delete</button>

## Arrays
### create methods
const numbers = [1,2,3]; > normal way
const numbers2 = new Array ();
  - const numbers2 = new Array (1,2); > normal array > [1,2] > 'new' is optional
  - const numbers2 = Array (1,2); same as above
  - const specialCase = new Array (5); > creates an empty array with a length of 5
const numbers3 = Array.of(1,2);
const numbers3 = Array.from(<iterable>); 
  - separates a string into array of chars
  - create array of 'li' list items
      const listItems = document.querySelectorAll('li');
      const moreNumbers = Array.from(listItems);
 
### data types
 can store, numbers, strings, objects
 can be nested arrays (multidimensional arrays)

### index based - idex starts in 0
console.log(numbers[1]); > outputs 2nd element

### methods
* add data > push and unshift return the length of the resulting array
  - push addd element at the end of the array
  const hobbies = ['fishing','ski']
  hobbies.push ('cooking') > ['fishing','ski','cooking']
  - unshifts adds element at the beginning
  hobbies.unshift('coding') > ['coding','fishing','ski','cooking']
  const arrayLenght = hobbies.unshift ('hiking') > retunrs 5
* remove last element: pop();
const poppedValue = hobbies.pop(); > if you need to store the popped item

* remove first element: shift(); > also returns the element removed
' shifts to the left ' that is the origin of the name

* edit or add an element with index number
hobbies[5] = 'new hobbie';
if there is no element in [4] or [3] JS creates empty spots

#### splice
* only works in real arrays (not in array like or iterables)
  need to convert to array with Array.from()

* insert an element in the middle > SPLICE
* syntax splice(start index number, deleteCount, items:string)
- ie: to insert: hobbies.splice (2,0,'Good Food', 'coding')

* delete:
* syntax splice(start index number, deleteCount)
* returns removed elements const removedElements = hobbies.splice(0,1)
* if index is negative it starts from the end > (-1,1) deletes the last item, (-2, 1) deletes the second last element 
* if delete count is not specified it deletes everythong to the right
- ie: to delete: hobbies.splice (2,1) > deletes 1 item in index 2
- ie: hobblies.splice(0) deletes all items in the array
- ie: hobblies.splice(2) deletes all items starting in index 2

#### slice
* select ranges of an array
* can create a copy(brand new object) of the array instead of an index reference
- ie: const testResults = [1, 5.3, -5, 10, 4] 
  - const storedResults = testResults.slice()

* range syntax: slice(start index, end index) does not include end
- ie: const storedResults = testResults.slice(0,2) > array with items index 0,1
- ie slice(-3,-1) > two elements from the end: index -3 and -2
- ie slice (2) > all elements from index 2 to the end

#### concat
Allows to concatenate elements at the end of an array
Extracts elements from the given arrays
Creates a new array (new object instance)
- ie: const storedResults = testResults.cocat([3.99,2])

#### find and replace
* .indexOf(searched value, from:search-start index-number)
* finds the first matching value
* returns -1 if not found
* does not search inside an array with objects (dictionaries)
ie: foundIndex = testResults.indexOf(5.3)

* search from the end (right)
* returns -1 if not found
* .lastIndexOf();

#### find in objects .find() and .findIndex()
* syntax: .find((up to 3 args) => {return true or false})
* syntax: .find((single element of array, index of single element, full array ))
* it returns the first match
* it is a reference not a copy to the object
ie: const personData = [{name: 'Max'}, {name: 'Manuel'}]
   const manuel = personData.find((person, idx, persons) => {
      return person.name === 'Manuel';
});
  returns > {name: 'Manuel'}

* findIndex() > returns the index number
ie: const maxIndex = personData.findIndex((person, idx, persons) => {
  return person.name === 'Max';
});

#### includes > works on primitive values (not objects)
Check if a primitive value exist in the array
returns true or false
- ie: console.log(testResults.includes (-10));
  equivalent code, use indexOf and validate is not equal to -1
  ie: console.log(testResults.indexOf (-10) !== -1);

#### perfomance. shift and unshift are slower than pop and push
because they have to re-assign all the indexes in the array

#### for each 



## event listener
addEventListener (event, function);
* example: click inspect over an element in a browser (gets selected as $0)
$0.addEventListener("click", function () { // ZAG: this is anonymus function
  console.log("I got clicked");
});
// ZAG is the same as this with a named function:
$0.addEventListener("click",  respondToClick);
function respondToClick() {
  console.log("I got clicked");
}

### this and switch selectors
this > see code drums_01.js
switch (variable){
  case "input1":
    do something;
   break;
  case "imput2":
    do another thing;
   break;
   default:
    do the default thing;
}

## passing a function as parameter. Calculator example:
```js
function add (num1, num2) {
 return num1 + num2; 
}

function multiply (num1, num2) {
 return num1 * num2; 
}

function calculator (num1, num2, operator) {
 return operator(num1,num2); 
}
// call the function:
calculator(3,2,add);
```

## debugger - Chrome debugging tools
https://developers.google.com/web/tools/chrome-devtools/

Simple debugger mode:
in console:
debugger; (shift + Enter)
input function call; (enter)
click on icons in the debugger panel to step forward

## play a sound
```js
var audio = new Audio('audio_file.mp3');
audio.play();
```
### debugger breaks in code:
chrome dev tools > sources > page
> your_code.js > add breakpoints
> execute in browser, will auto pause, debbuger controls and panels show up in dev tools

#### tricks var Scope and Watches
under Scope / Local you can change values in hot to see how it excutes
unser scope / Watch enter an expression or a var name to see the value it has or produces

#### tricks conditional break point
right click while inserting a break point

#### tricks Event listener breakpoints
> mouse > click => this adds a breakpoint to whenever the event happens

#### tricks hot code change in debugger
you can change the code or var values and see what happens
> see or google 'local overrides'


## Objects
### declare:
var bellboy1 = {
name: "Timmy",
age: 19,
languages: ["French", "English"]
}
* access:
alert("Hello, my name is: "+ bellboy1.name);

### constructor function (starts with Capital Letter) 
* constructor declaration (name needs to be capitalized )
function BellBoy (name, age, languages){
this.name = name;
this.age = age;
this.languages = languages;
}

* constructor use:
var bellBoy1 = new BellBoy ("Timmy", 19, ["French", "English"]);


### methods
* declare in object:
var bellboy1 = {
name: "Timmy",
age: 19,
languages: ["French", "English"]
moveSuitecase: function () {
  alert("May I take your suitecase?");
  pickUpSuitcase();
  move();
  }
}
* invoke: bellBoy1.moveSuitcase();

* declare in constructor:
function BellBoy (name, age, languages){
  this.name = name;
  this.age = age;
  this.languages = languages;
  this.moveSuitecase = function () {
    alert("May I take your suitecase?");
    pickUpSuitcase();
    move();
  }
}

## Call back in the jkeypress example
https://www.udemy.com/course/the-complete-web-development-bootcamp/learn/lecture/12384168#overview
```js
document.addEventListener("keydown", respondToKey(event));

// This is the call back function
// will know data related to the event once the event happens
// event paramenter can have the name of your choice
// usually called event, evt, evnt, e..
function respondToKey(event){
  console.log("key pressed");
  console.log(event);
}
```

## jQuery
https://api.jquery.com/
https://jquery.com/download/
https://releases.jquery.com/
Google CDN
https://developers.google.com/speed/libraries#jquery
download or use a CDN
* Allows to shorten the selectors:
- ie: document.querySelector("h1") > jQuery("h1") > $("h1");
- Selectors work similar to CSS selector 
**Place before call to local index.js script**
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>

### safeguard function to wait for the cdn library to load:
* use when <script jQuery CDN> is loaded in the <head> section of the HTML
* if jQuery CDN script is called at </body> don't need the .ready callback
/// callback function... once the document is ready it calls the anonymus function
```js
$(document).ready(function() {
  $("h1").css("color", "red");
});
```

### consulta get current values con .css method
ie: $("h1").css("color"); consoloe.log($("h1").css("color"));
ie: 

### set value con .css method
ie: $("h1).css("color", "new-color"); 
Best Practice: separate concenrs. Create class in CSS
ie:
```css
.big-title{
    font-size: 10rem;
    color: yellow;
    font-family: cursive;
}
```
ie: $("h1").addClass("big-title");
ie: $("h1").removeClass("big-title");

* to include/remove several classes:
ie: $("h1").addClass("big-title class-2 class-3");

* to aks if it has a class:
ie: $("h1").hasClass("big-title"); > boolean

### set value in html content
ie: $("h1").text("Bye");
innerHTML becomes .html("new content");
ie: $("button").text("Don't Click"); (selects all buttons)

### get and set attributes (href, src)
get:
ie: $("img").attr("src");console.log($("img").attr("src"));
ie: $("h1").attr("class");
set:
ie: $("a").attr("href", "https://new.href");

### event listeners
ie: $("h1").click(function(){call back function});
ie: $("h1").click(function(){$("h1").css("color", "purple");});
ie: $("input").keydown(function(event){console.log(event.key);});
ie: $("input").keydown(function(event){$("h1").text(event.key);});

#### adding event listeners to a group of items
ie: $("button").click(function(){$("h1").css("color", "purple");});
 * keyboards like in drums example: (add event listener to whole html)
ie: $("body").keydown(function(event){console.log(event.key);});
ie: $(document).keydown(function(event){console.log(event.key);});

 #### using on
 ie: $("h1").on("mouseover",function(){$("h1").css("color", "purple");} );
 ie: $("h1").on("any-event",function(){$("h1").css("color", "purple");} );
  
### adding or removing elements
* adding:
ie: $("h1").before("<button>New</button>"); adds before <h1>
ie: $("h1").after("<button>New</button>"); adds after </h1>
$("h1").prepend() > adds just after the opening <h1>
$("h1").append() ; adds just before the closing </h1>

### animations
https://api.jquery.com/category/effects/
$("button").on("click", function () {$("h1").hide();});
$("h1").show();
$("h1").toggle();
$("h1").fadeout();
$("h1").fadein();
$("h1").fadeToggle();
$("h1").slideUp();
$("h1").slideDown();
$("h1").slideToggle();

#### more grain control
$("h1").animate({new css rule})
$("h1").animate({opacity: 0.5}) // ZAG: inside {} only css props that have a number value (can't change a color by name) if a margin goes in "" > "20%"
* chain animations
$("h1").slideUp().slideDown().animate({opacity: 0.5})

*removing:
ie: $("button").remove()

## Minify js or css files
www.minify.org

## command line commands doc
https://www.learnenough.com/command-line-tutorial

# Best Practices - WebSite Concern separation
* Css -> Styling
* HTML -> Content / Structure
* JS -> Behaviour

# Backend - Node JS

## npm packages
documentation:
https://www.npmjs.com/



# Useful links
## UI inspiration 2026 08
https://www.uidesigndaily.com/
Free open source UI Resources
