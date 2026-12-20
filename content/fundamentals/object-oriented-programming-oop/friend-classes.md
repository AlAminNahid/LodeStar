---
title: Friend classes
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A friend class is a whole class that has been given permission to use another class's **private** members. It is a friend function's bigger sibling: instead of one function being trusted, every function of a class is.

## Think of a mechanic and a car

You hand your car keys to your mechanic, who can open the bonnet and adjust anything inside. The mechanic is not part of the car, but the two work so closely that the mechanic needs full access. Meanwhile, you do not get to walk around the mechanic's workshop and use their tools. The trust goes one way.

## How to write it

Inside the class that is giving permission, write `friend class` and the other class's name:

```cpp
class Engine {
private:
    int horsepower = 100;
    friend class Mechanic;        // Mechanic may use Engine's private parts
};
```

Now every member function of `Mechanic` can see `Engine`'s private members.

## An example

```cpp
#include <iostream>
using namespace std;

class Engine {
private:
    int horsepower = 100;
    friend class Mechanic;            // the permission
};

class Mechanic {
public:
    void report(const Engine& e) {
        cout << "Horsepower: " << e.horsepower << endl;   // reads a private member
    }
    void tune(Engine& e) {
        e.horsepower += 50;                               // changes a private member
    }
};

int main() {
    Engine e;
    Mechanic m;

    m.report(e);        // Horsepower: 100
    m.tune(e);
    m.report(e);        // Horsepower: 150
    return 0;
}
```

It prints `Horsepower: 100`, then `Horsepower: 150`. Outside code could never touch `horsepower`, but `Mechanic` can.

## The rules

Friendship is deliberately limited:

- **It is one way.** `Engine` made `Mechanic` a friend. That does **not** let `Engine` see the private parts of `Mechanic`. If it should go both ways, each class must name the other.
- **It is not inherited.** A class that inherits from `Mechanic` does **not** become a friend of `Engine` automatically.
- **It is not passed on.** A friend of a friend is not a friend.

## When it makes sense

- **Two classes designed together,** like a container and its iterator, or a list and its nodes.
- **A "manager" class** that needs to set up or inspect another class's internals.

If you find yourself using friend classes often, stop and think. A good alternative is to give the class a clear public interface, so that others do not need to look inside.

## Good to know

- Naming the class is enough. The friend class's definition can come later, as long as the compiler has seen its name (`friend class Mechanic;` introduces the name).
- You can make just one function of another class a friend, instead of the whole class, if you want to give less access.

## Common mistakes

- **Assuming friendship goes both ways.**
- **Expecting child classes to inherit it.**
- **Using friends to avoid designing a proper interface.** It makes the code hard to change later.

## Check yourself

In the example, can `Engine` use the private members of `Mechanic`? What single line would you have to add, and where, to allow that?
