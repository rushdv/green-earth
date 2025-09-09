# JavaScript ES6 Concepts

This README covers key JavaScript ES6 concepts including variables, array methods, arrow functions, destructuring, and template literals.

---

## 1) Difference between `var`, `let`, and `const`

| Keyword | Scope         | Re-declaration | Re-assignment | Hoisting Behavior               |
|---------|---------------|----------------|---------------|--------------------------------|
| `var`   | Function       | Allowed        | Allowed       | Hoisted with `undefined`       |
| `let`   | Block          | Not allowed    | Allowed       | Hoisted but not initialized    |
| `const` | Block          | Not allowed    | Not allowed   | Hoisted but not initialized    |

**Example:**
```javascript
var x = 10;
let y = 20;
const z = 30;

y = 25; // ✅ Allowed
z = 35; // ❌ Error


## 2) Difference between `map()`, `forEach()`, and `filter()`

| Method      | Returns     | Mutates original array? | Purpose                             |
| ----------- | ----------- | ----------------------- | ----------------------------------- |
| `map()`     | New array   | No                      | Transform each element              |
| `forEach()` | `undefined` | No                      | Iterate elements, side-effects only |
| `filter()`  | New array   | No                      | Filter elements based on condition  |

**Example:**

```javascript
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2); // [2, 4, 6, 8, 10]

numbers.forEach(n => console.log(n)); // Logs 1, 2, 3, 4, 5

const evenNumbers = numbers.filter(n => n % 2 === 0); // [2, 4]
```

---

## 3) Arrow Functions in ES6

Arrow functions provide a concise syntax for writing functions. They also do not have their own `this` context.

**Example:**

```javascript
// Regular function
function sum(a, b) {
    return a + b;
}

// Arrow function
const sumArrow = (a, b) => a + b;

console.log(sumArrow(5, 3)); // 8
```

---

## 4) Destructuring Assignment in ES6

Destructuring allows unpacking values from arrays or objects into variables.

**Array Destructuring:**

```javascript
const arr = [10, 20, 30];
const [x, y, z] = arr;

console.log(x, y, z); // 10 20 30
```

**Object Destructuring:**

```javascript
const person = { name: "John", age: 25 };
const { name, age } = person;

console.log(name, age); // John 25
```

---

## 5) Template Literals in ES6

Template literals allow embedding expressions inside strings using backticks (\``\`) and `${}` syntax.

**Advantages over string concatenation:**

* Multi-line strings
* Variable interpolation
* Cleaner and more readable

**Example:**

```javascript
const name = "Alice";
const age = 30;

// Using concatenation
const str1 = "My name is " + name + " and I am " + age + " years old.";

// Using template literal
const str2 = `My name is ${name} and I am ${age} years old.`;

console.log(str2); // My name is Alice and I am 30 years old.
 
 