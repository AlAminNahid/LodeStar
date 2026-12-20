---
title: Static member functions
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A static member function belongs to the **class**, not to an object. You can call it without creating any object, and it cannot touch an object's own data.

## Think of a school office

Each student has their own locker, which only they use. But the school office answers questions that are not about one student: "How many students are enrolled?" You do not need to find a particular student to ask. A static function is the office.

## How to write and call one

Put `static` in front of the function inside the class. Call it with the class name and `::`:

```cpp
class Player {
public:
    static int getCount() { return count; }
    // ...
};

Player::getCount();      // no object needed
```

## What a static function can and cannot do

- It **can** use `static` data members, because those belong to the class too.
- It **can** use its own parameters and local variables.
- It **cannot** use ordinary data members, such as `name`, because they belong to a particular object, and there is no object here.
- It **cannot** use `this`, for the same reason. (`this` is the hidden pointer to the current object.)

## An example

Here the counter is made **private**, so nobody can change it directly. A static getter gives read-only access:

```cpp
#include <iostream>
#include <string>
using namespace std;

class Player {
private:
    static int count;                    // hidden from outside
    string name;

public:
    Player(string n) : name(n) { count++; }
    ~Player() { count--; }

    static int getCount() {              // belongs to the class
        return count;
    }
    static bool isValidName(const string& n) {   // a helper, needs no object
        return !n.empty();
    }
};

int Player::count = 0;

int main() {
    cout << Player::getCount() << endl;           // 0  (no players yet)

    Player a("Ada"), b("Bob");
    cout << Player::getCount() << endl;           // 2

    cout << boolalpha;
    cout << Player::isValidName("") << endl;      // false
    return 0;
}
```

It prints `0`, `2` and `false`. We asked for the count before any object existed, and that is only possible because `getCount` is static.

## What they are used for

- **Reading private static data,** as above. This keeps the counter safe (encapsulation) while still allowing a peek.
- **Utility functions** that relate to the class but need no object, such as `isValidName`.
- **Helper "factory" functions** that create objects of the class.

You have already used this idea. A call like `Math::sqrt` in some languages, or a library's helper functions, work in the same spirit: tools you can use without making an object first.

## Good to know

- Write `static` only inside the class. Do not repeat it when you define the function outside the class.
- A static function cannot be `virtual` or `const`.

## Common mistakes

- **Using a normal member inside a static function.** For example, using `name` in `getCount` is an error.
- **Calling a static function through an object** and thinking it uses that object's data. It does not.
- **Making a function static** when it really needs the object's data.

## Check yourself

Why can `isValidName` be `static`, while a function `printName()` that prints `name` cannot?
