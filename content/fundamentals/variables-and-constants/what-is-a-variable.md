---
title: What is a variable?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A variable is a named place in the computer's memory where your program keeps a value. You give it a name, and later you use that name to read the value or change it.

## Think of a labelled box

Imagine a box with a label on the front that says `score`. Inside the box you can put a number. When you want to know the score, you look at the box with that label. When the score changes, you take out the old number and put in a new one. The box and its label stay the same. Only what is inside changes.

That is exactly what a variable is. The word *variable* comes from *vary*, meaning "it can change".

## Why we need them

A program has to remember things: a player's score, a user's name, the total of a bill. Without variables, the computer would calculate something and immediately forget it. A variable is how a program remembers.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 10;                // make a variable called score, put 10 in it
    cout << score << endl;         // prints 10

    score = 25;                    // replace the value with 25
    cout << score << endl;         // prints 25
    return 0;
}
```

The program prints `10`, then `25`. The variable `score` is the same box the whole time. We only changed what was inside.

## Three things every variable has

- **A name.** This is the label, like `score`. You use it to find the box.
- **A type.** This says what kind of value can go inside, like a whole number (`int`). We will cover types in their own topic.
- **A value.** This is what is stored right now, like `10`.

## Good to know

- **The `=` sign means "store".** In `score = 25`, it does not say "score equals 25" like in maths. It means "put 25 into score".
- **The old value is gone.** When you store a new value, the previous one is replaced.
- **You can use a variable in a calculation.** For example, `score + 5` gives the current score plus five, and does not change the variable.

## Common mistakes

- **Reading a variable before giving it a value.** The box is not empty. It holds leftover junk, so the result is unpredictable. The next topic explains this.
- **Mixing up the name.** `score` and `Score` are different variables in C++.

## Check yourself

If you write `int lives = 3;` and then `lives = lives - 1;`, what is stored in `lives` afterwards? (Hint: work out the right side first, then store it.)
