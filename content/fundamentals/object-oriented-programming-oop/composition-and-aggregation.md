---
title: Composition and aggregation
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Composition and aggregation are two ways of building a class out of other objects. Both describe a **"has a"** relationship. The difference is who **owns** the part, and how long it lives.

## Three relationships

You now know three ways classes relate:

| Relationship | Meaning | Example |
| ------------ | ------- | ------- |
| Inheritance | "is a" | a `Dog` **is an** `Animal` |
| Composition | "has a", and **owns** it | a `Car` **has an** `Engine` |
| Aggregation | "has a", but only **uses** it | a `Taxi` **has a** `Driver` |

If "is a" sounds wrong, but "has a" sounds right, you want one of the last two.

## Composition: the part belongs to the whole

In composition, the whole **creates and owns** the part. The part cannot exist without the whole. When the whole is destroyed, the part goes with it.

Think of a house and its rooms. If the house is demolished, the rooms are gone too.

In code, the part is simply a **member object** inside the class:

```cpp
class Car {
    Engine engine;      // a Car contains an Engine
};
```

## Aggregation: the part lives on its own

In aggregation, the whole **uses** a part that exists independently. The part was made elsewhere, and survives when the whole is gone.

Think of a taxi and its driver. The driver existed before this taxi, and goes home when the taxi is retired.

In code, the part is held by a **pointer or reference** to an object that lives somewhere else:

```cpp
class Taxi {
    Driver* driver;     // a Taxi points to a Driver who exists on their own
};
```

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

class Engine {
public:
    Engine()  { cout << "Engine created" << endl; }
    ~Engine() { cout << "Engine destroyed" << endl; }
    void start() { cout << "Engine started" << endl; }
};

class Car {                          // composition
    Engine engine;                   // the Car owns this Engine
public:
    Car()  { cout << "Car created" << endl; }
    ~Car() { cout << "Car destroyed" << endl; }
    void start() { engine.start(); }
};

class Driver {
public:
    string name;
    Driver(string n) : name(n) { cout << "Driver " << name << " hired" << endl; }
    ~Driver() { cout << "Driver " << name << " left" << endl; }
};

class Taxi {                         // aggregation
    Driver* driver;                  // only points to a Driver
public:
    Taxi(Driver* d) : driver(d) {}
    void show() { cout << "Taxi driven by " << driver->name << endl; }
};

int main() {
    {
        Car car;
        car.start();
    }                                // the car ends, and its engine with it

    Driver ada("Ada");
    {
        Taxi taxi(&ada);
        taxi.show();
    }                                // the taxi ends, but Ada does not
    cout << "Driver still here: " << ada.name << endl;
    return 0;
}
```

It prints:

```
Engine created
Car created
Engine started
Car destroyed
Engine destroyed
Driver Ada hired
Taxi driven by Ada
Driver still here: Ada
Driver Ada left
```

- **Composition:** the `Engine` is created **before** the `Car` finishes setting up, and destroyed **after** the car. They live and die together.
- **Aggregation:** when the `Taxi` ended, nothing happened to Ada. She was only destroyed at the very end of `main`, when her own variable went out of scope.

## How to tell them apart

Ask: "If I delete the whole, should the part disappear too?"

- **Yes:** composition. Make the part a member object.
- **No:** aggregation. Hold a pointer or reference to it.

## Prefer "has a" over "is a"

A common piece of advice is to **prefer composition over inheritance**. A `Car` that **has an** `Engine` is easy to change, since you can swap in a different engine. A class that **inherits** a lot becomes tightly tied to its parent. Use inheritance only when "is a" is truly right.

## A warning about aggregation

Because the whole only holds a pointer, it does not control how long the part lives. If the `Driver` were destroyed while the `Taxi` still existed, the pointer would point at nothing, and using it would be undefined behaviour. The part must outlive the whole.

## Common mistakes

- **Using inheritance for a "has a" relationship,** such as `class Car : public Engine`.
- **Having the whole `delete` a part it does not own** in aggregation.
- **Letting the part die first,** and leaving a dangling pointer.

## Check yourself

A `Library` has many `Book` objects, and the books are still around if the library closes. Is that composition or aggregation? And how about a `House` and its `Room` objects?
