---
title: Constructors and destructors
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A constructor is a special function that runs automatically when an object is created, to set it up. A destructor is a special function that runs automatically when an object is destroyed, to tidy up.

## Think of moving in and moving out

When you move into a new flat, you set it up: furniture in, lights on. That is a constructor. When you move out, you switch things off and hand back the keys. That is a destructor. Neither is something you have to remember to do, because C++ does it for you at the right moment.

## Constructors

A constructor has the **same name as the class** and **no return type**, not even `void`:

```cpp
class Book {
public:
    string title;
    Book(string t) {          // the constructor
        title = t;
    }
};

Book b("C++ Basics");         // the constructor runs here
```

Without a constructor, a new object's data would hold junk. A constructor makes sure it starts in a sensible state.

A neater way to set the members is an **initializer list**, written after a colon:

```cpp
Book(string t) : title(t) { }
```

It does the same thing, and it is the preferred style.

### Several constructors

You can write more than one, with different parameters, as with overloaded functions. A constructor with **no parameters** is called the **default constructor**. If you write **no** constructors at all, C++ gives you a default one for free. But once you write any constructor yourself, the free default one disappears.

## Destructors

A destructor has the class name with a `~` in front, and takes no parameters:

```cpp
~Book() { /* cleanup goes here */ }
```

It runs when the object ends: when it goes out of its scope, or when you `delete` it. It is mainly used to release things the object owns, such as memory from `new`, or an open file.

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

class Book {
public:
    string title;
    Book(string t) : title(t) {
        cout << "Created " << title << endl;
    }
    ~Book() {
        cout << "Destroyed " << title << endl;
    }
};

int main() {
    Book a("A");
    {
        Book b("B");
        cout << "inside the inner block" << endl;
    }                                       // b ends here
    cout << "end of main" << endl;
    return 0;
}                                           // a ends here
```

It prints:

```
Created A
Created B
inside the inner block
Destroyed B
end of main
Destroyed A
```

`B` is destroyed as soon as its block ends. `A` is destroyed when `main` finishes. When several objects end together, they are destroyed in the **reverse order** of creation, like a stack of plates.

## Good to know

- You never call a constructor by name. It runs when you make the object.
- You rarely need a destructor if your class holds only simple values and strings. They look after themselves. You need one when the class owns something that must be given back.

## Common mistakes

- **Giving the constructor a return type.** It has none.
- **Forgetting the default constructor.** If you write `Book(string t)` only, then `Book x;` with no arguments is an error.
- **Writing a destructor with a parameter.** It cannot have any.

## Check yourself

What would the example print if the inner block did not exist, with `b` made right after `a` in `main`? In what order would they be destroyed?
