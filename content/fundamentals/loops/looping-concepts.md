---
title: Looping concepts
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Once you know how to write loops, a few ideas come up again and again: running totals, loops inside loops, endless loops, and being one off by mistake. Knowing these makes loops much easier to get right.

## 1. Keeping a running total

A very common job is to add up values as you loop. You make a variable **before** the loop, start it at `0`, and add to it in every round. It is like a till that collects money through the day.

```cpp
int sum = 0;                       // the total starts at zero
for (int i = 1; i <= 10; i++) {
    sum += i;                      // add each number to the total
}
cout << sum << endl;               // 55
```

The same idea works for counting things: `count++` adds one each time something matches.

## 2. Loops inside loops

You can put one loop inside another. This is called **nesting**. The inner loop runs completely for every single round of the outer loop. Think of a clock: for every 1 hour, the minute hand goes around fully.

```cpp
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= row; col++) {
        cout << "*";
    }
    cout << endl;
}
```

This draws a small triangle:

```
*
**
***
```

The outer loop picks the row. The inner loop prints as many stars as the row number. Nested loops are the key to grids, tables and patterns.

## 3. Infinite loops

A loop whose condition never becomes false runs forever, and the program appears to freeze. It usually happens by accident: the step is missing, or the condition cannot ever be false.

Sometimes it is done on purpose, with a `while (true)` loop that you leave using `break` when a particular event happens. That is how many menus and games keep going until the player chooses to quit.

If your program hangs, suspect an infinite loop. You can stop a program that is stuck in the terminal with `Ctrl + C`.

## 4. Off-by-one errors

The most common loop bug is running **one time too many or too few**. It comes from mixing up `<` and `<=`, or starting at 0 instead of 1.

```cpp
for (int i = 0; i < 5; i++)    // runs 5 times: i is 0, 1, 2, 3, 4
for (int i = 0; i <= 5; i++)   // runs 6 times: i is 0, 1, 2, 3, 4, 5
for (int i = 1; i <= 5; i++)   // runs 5 times: i is 1, 2, 3, 4, 5
```

Programmers often count from `0`, and you will see `i < n` a lot. A quick check is to test the loop with a tiny number, like 1 or 2, and count the rounds by hand.

## 5. Where the loop variable lives

A variable declared in the brackets of a `for` exists only inside that loop. After the loop ends, it is gone. If you need the value afterwards, declare the variable **before** the loop.

## Choosing a loop, in one line

Counting a known number of times: `for`. Repeating until something changes: `while`. Must run at least once: `do-while`.

## Common mistakes

- **Starting the total at the wrong place.** If `sum = 0;` is inside the loop, it resets every round.
- **Mixing up `<` and `<=`.**
- **Forgetting the step,** so the loop runs forever.
- **Using the loop variable after the loop,** when it was declared inside the `for`.

## Check yourself

What does `for (int i = 2; i <= 10; i += 2) { sum += i; }` add up, if `sum` starts at 0? How many rounds does it run?
