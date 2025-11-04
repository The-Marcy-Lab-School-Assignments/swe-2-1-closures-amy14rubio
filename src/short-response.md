# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

The core principles of encapsulation are that instead of separating data into different functions, the data is **bundled together into one object**. This allows for a **separation of concerns**, allows us to create a **consistent and predictable algorithm**, and allows us to **use the `this` keyword**. Most importantly though, encapsulation allows us to restrict access to data inside an object in a way that they can only be accessed through public methods, or in other words encapsulation allows for **data hiding**.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1, 2, 3, 4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

Closure is when an inner function uses data from an outer function. The above example includes a closure when the callback function inside `.map()` (which is the inner function) uses the `multiplier` parameter from `multiplyNumsBy()` (which is the outer function).

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`);
    },
  };
  return animal;
};

const betty = makeAnimal("betty", "cat", "meow");
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal("bugs", "bunny", "whatsup doc");
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `this` keyword refers to the **object** that invokes the **method where the `this` keyword lives in**. However, when the `this` keyword is found in an arrow function, `this` will always inherit the value of its **parent scope**. In the example above, `makeNoise` is not working because it is being invoked as an **arrow function** instead of a **method**. `this.name` and `this.species` are inheriting the **parent scope** of `makeAnimal`, which in this case the parent scope would be the **global scope**. To fix this we would update the code to the following:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise() {
      console.log(`${this.name} the ${this.species} says ${sound}`);
    },
  };
  return animal;
};

const betty = makeAnimal("betty", "cat", "meow");
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal("bugs", "bunny", "whatsup doc");
bugs.makeNoise(); // bugs the bunny says whatsup doc
```
