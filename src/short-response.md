# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded. 

As a quick guide, check the following before submitting:
- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming? 

Provide a code snippet to illustrate _encapsulation_.

## Response 1

Encapsulation refers to the idea of hiding the internal details of an object and only allowing access through specific methods. In other words, the object controls how its own data is used. This is helpful because it keeps the data safe from being changed in ways that could break the program. It also makes your code easier to maintain because you know exactly where and how certain values can be updated.

For example, if a class stores someone’s age, you don’t want other parts of your code setting it to a negative number or a string by accident. With encapsulation, you hide the age inside the object and require any changes to go through a method you control. The following Person class demonstrates this:

```
class Person {
  #age = 0; // private property

  setAge(num) {
    if (num >= 0) {
      this.#age = num;
    }
  }

  getAge() {
    return this.#age;
  }
}

const p = new Person();
p.setAge(20);
console.log(p.getAge()); // 20
```

In this example, the #age property is private, which means no one can change it directly. Instead, the only way to update it is with the setAge method. This is the main benefit of encapsulation — protecting data and preventing mistakes.

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
	constructor() {
		this.count = 0;
	}
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2

The this keyword refers to the object that is currently using or calling a method. It’s extremely useful because it allows each object made from a class to keep track of its own data separately. Without this, every instance would get mixed up, and all objects would share the same values.

In the code above, each Counter object has its own count, and this.count makes sure the correct one is updated depending on which object calls the method. In this situation, this refers to the object before the dot. So when we call counterA.increment(), inside the method this is pointing to counterA. When we call counterB.increment(), this points to counterB. This allows each instance to keep its own behavior and data separate.

## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3

Polymorphism means “many forms,” and in object-oriented programming it refers to different classes being able to share the same method name while providing different versions of the behavior. This is helpful when you want to treat different objects in a similar way but still allow them to act differently.

One common example is having different shapes that all implement an .area() method. They all have the same method name, but each class calculates the area in a different way. This lets you write code that loops through shapes and calls .area() without caring about what kind of shape it actually is.

```
class Shape {
  area() {
    return 0;
  }
}

class Square extends Shape {
  area() {
    return "Square area";
  }
}

class Circle extends Shape {
  area() {
    return "Circle area";
  }
}

const shapes = [new Square(), new Circle()];
shapes.forEach(shape => console.log(shape.area()));
```

Here, the loop treats every object the same way by calling .area(), but each object responds differently. That’s what's great about polymorphism — the code is flexible and works with many object types at once.

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4

Inheritance is a way to organize classes so that shared features can be put into one main parent class, and the differences can be placed into subclasses. For the pet example, I would start with a main Pet class that has all the common properties: name, energy, happiness, and a method called sleep(). Then I would create three subclasses — Cat, Dog, and Bird — that extend the Pet class. Each of these would have its own unique ability like hunt(), chase(), or fly().

This structure keeps all the shared behavior in one place and only adds the unique behavior where it belongs instead of repeating code.

```
class Pet {
  constructor(name) {
    this.name = name;
  }

  sleep() {
    return `${this.name} sleeps.`;
  }
}

class Cat extends Pet {
  hunt() {
    return `${this.name} hunts.`;
  }
}

class Dog extends Pet {
  chase() {
    return `${this.name} chases.`;
  }
}

class Bird extends Pet {
  fly() {
    return `${this.name} flies.`;
  }
}
```

The main advantage of using inheritance in this situation is that it stops you from repeating the same code three times. All pets share the same basic things, so placing that code in one parent class makes the entire system easier to maintain. If you ever need to add or change something that applies to all pets — like adding a new property or improving the sleep behavior — you only have to update it in one place.