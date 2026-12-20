---
title: Implicit type conversion
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Implicit type conversion is when C++ changes a value from one type to another by itself, without you asking. It happens when you mix different types in the same line of code.

## Think of a translator

Imagine you ask a question in English, but the person you are asking only speaks French. A friendly translator steps in without being asked and converts it for you. Usually this works well. But sometimes something gets lost in translation. C++ does this with types: it quietly "translates" one type into another so the two can work together.

## The main rule: the bigger type wins

When you mix two types in a calculation, C++ converts the smaller one to match the bigger one, so nothing is lost. An `int` mixed with a `double` becomes a `double`:

```cpp
#include <iostream>
using namespace std;

int main() {
    int apples = 3;
    double price = 1.5;
    double total = apples * price;     // apples quietly becomes 3.0
    cout << total << endl;             // 4.5

    char letter = 'A';
    cout << letter + 1 << endl;        // 66: the char becomes an int first

    bool yes = true;
    cout << yes + 1 << endl;           // 2: true becomes 1
    return 0;
}
```

It prints `4.5`, then `66`, then `2`. In each line, the smaller type was converted to a bigger one, so the maths worked.

## The big gotcha: the order matters

The conversion only happens **after** the calculation is done. Look at this:

```cpp
double result = 7 / 2;     // result is 3, not 3.5
```

Both `7` and `2` are `int`, so C++ does whole-number division first and gets `3`. Only then is the `3` converted to `3.0` to be stored. The decimal part was already lost before the conversion even started.

To get `3.5`, make one side a decimal: `7 / 2.0`. The next topic shows a cleaner way.

## When it goes the other way

You can also store a bigger type in a smaller one, like a `double` into an `int`. C++ allows it and silently cuts off the decimals: `int x = 3.9;` stores `3`. This kind of conversion can lose information. The topic after next explains it.

## Good to know

- You do not write anything to make it happen. That is what "implicit" means.
- It is convenient, but it can hide mistakes, because nothing tells you it happened.

## Common mistakes

- **Expecting a decimal from two whole numbers.** `7 / 2` is `3` even if you store it in a `double`.
- **Not noticing a conversion.** If the output looks wrong, check whether the types were mixed.

## Check yourself

What are the values of `int a = 5; double b = a / 2;` and `double c = a / 2.0;`?
