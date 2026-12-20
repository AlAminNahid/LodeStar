---
title: Static data members
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A static data member is a variable that belongs to the **class itself**, not to any single object. There is only **one copy**, and every object of the class shares it.

## Think of a scoreboard in a classroom

Every student has their own notebook (their own data). But there is only one scoreboard on the wall, and everyone looks at the same one. A normal data member is a notebook, and a static data member is the scoreboard.

## Normal versus static

With a normal data member, each object gets its own copy:

```cpp
class Player {
public:
    string name;        // every Player has their own name
};
```

With a `static` data member, there is a single copy for the whole class:

```cpp
class Player {
public:
    static int count;   // one count, shared by all players
};
```

## Two steps to set it up

1. **Declare** it inside the class with `static`.
2. **Define** it once, outside the class, giving it a starting value:

```cpp
int Player::count = 0;
```

The second step is the part beginners forget. Without it, the program fails to link. (Since C++17 you can write `inline static int count = 0;` inside the class instead, which does both steps in one.)

## An example: counting objects

```cpp
#include <iostream>
using namespace std;

class Player {
public:
    static int count;               // shared by every Player
    Player()  { count++; }          // one more player
    ~Player() { count--; }          // one fewer player
};

int Player::count = 0;              // defined once, outside the class

int main() {
    Player a, b;
    cout << Player::count << endl;      // 2

    {
        Player c;
        cout << Player::count << endl;  // 3
    }                                   // c is destroyed here

    cout << Player::count << endl;      // 2
    cout << a.count << endl;            // 2  (an object can see it too)
    return 0;
}
```

It prints `2`, `3`, `2` and `2`. Every constructor adds to the **same** `count`, and every destructor takes away from it. That is how a class can keep track of how many objects exist.

## How to reach it

The usual way is with the class name and `::`, like `Player::count`. That makes it clear that it belongs to the class. You can also reach it through an object, like `a.count`, but it is the same single variable.

## Good to know

- **It exists even with no objects.** `Player::count` is there from the start of the program.
- **It lasts for the whole program,** not just while an object is alive.
- **It can be private.** Then the class's own functions control it, and outsiders go through a function. The next topic shows that.

## What it is used for

- Counting how many objects exist.
- Handing out unique ids: each new object takes the next number.
- Constants and settings shared by the whole class, such as a tax rate.

## Common mistakes

- **Forgetting to define it outside the class.** This causes a "undefined reference" error.
- **Expecting each object to have its own copy.** Changing it through one object changes it for all.
- **Initializing it inside the class** without `inline`, in older C++.

## Check yourself

If you make three `Player` objects and then one is destroyed, what is `Player::count`? What if you forget the line `int Player::count = 0;`?
