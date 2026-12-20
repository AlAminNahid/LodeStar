---
title: Inheritance
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Inheritance lets one class (the **child**) take over the data and functions of another class (the **parent**), and then add its own. It is how OOP reuses code.

## Think of a family of animals

All animals eat and have a name. A dog is an animal, so it eats and has a name too. But a dog also barks. You do not describe eating all over again for dogs. You say "a dog is an animal", and then add the barking.

The test for inheritance is the words **"is a"**. A dog **is an** animal. A car **is a** vehicle. If "is a" sounds wrong, such as "a car is an engine", then inheritance is the wrong tool.

## Terms

- **Base class** (or parent, or superclass): the class being built upon, like `Animal`.
- **Derived class** (or child, or subclass): the new class, like `Dog`.

## How to write it

You put a colon and the base class after the new class's name:

```cpp
class Dog : public Animal {
    // Dog gets everything from Animal, plus whatever is added here
};
```

The `public` keyword means the base class's public parts stay public in the child. That is the form you will use nearly always.

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

class Animal {
public:
    string name;
    Animal(string n) : name(n) {
        cout << "Animal created" << endl;
    }
    void eat() {
        cout << name << " is eating" << endl;
    }
};

class Dog : public Animal {
public:
    Dog(string n) : Animal(n) {            // set up the Animal part first
        cout << "Dog created" << endl;
    }
    void bark() {
        cout << name << " says Woof" << endl;
    }
};

int main() {
    Dog d("Rex");
    d.eat();           // inherited from Animal
    d.bark();          // belongs to Dog
    return 0;
}
```

It prints:

```
Animal created
Dog created
Rex is eating
Rex says Woof
```

`Dog` never wrote `eat()` or `name`, but it has both. Also notice the order. The **base part is built first**, so `Animal created` comes before `Dog created`. A dog cannot exist before the animal part of it. Destruction goes the other way round.

## Passing arguments to the base: `Dog(string n) : Animal(n)`

The base class needs its own setup. The child hands it the values in its initializer list, as in `: Animal(n)`.

## A third access level: protected

You already know `public` and `private`. There is a middle one:

| Level | Same class | Child classes | Everyone else |
| ----- | ---------- | ------------- | ------------- |
| `public` | yes | yes | yes |
| `protected` | yes | yes | no |
| `private` | yes | no | no |

Use `protected` for things that children may need, but outsiders should not touch. A child **cannot** see its parent's `private` members.

## Kinds of inheritance

- **Single:** one parent. This is the most common.
- **Multilevel:** a chain, such as `Animal`, then `Dog`, then `Puppy`.
- **Multiple:** a class with several parents. C++ allows it, but it needs care, so beginners usually avoid it.

## Good to know

- A child can **override** a parent's function by writing its own version. The next topic uses that.
- Do not use inheritance just to share code. Use it when "is a" is really true. For "has a", use composition, which is the last topic.

## Common mistakes

- **Inheriting when the relationship is "has a".**
- **Trying to use the parent's private members** in the child.
- **Forgetting to call the base constructor** when it needs arguments.

## Check yourself

In the example, which line prints first when `Dog d("Rex");` runs, `Animal created` or `Dog created`? Why?
