---
title: What is a data structure?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A **data structure** is a way of organising data in memory so that the things you want to do with it, such as finding, adding or removing items, are easy and fast.

The data itself does not change. What changes is how it is *arranged*, and the arrangement decides how fast your program can work with it.

## Think of a library

Imagine a library with a million books.

- **Books in one big pile.** To find one book, you check them one by one. Adding a book is instant: drop it on the pile. Finding a book is painfully slow.
- **Books sorted by title on shelves.** Finding a book is quick, because you can jump to the right shelf. But adding a book means finding its place and making room.
- **Books on shelves plus a catalogue.** Now finding is fast, but you must keep the catalogue up to date, and it takes extra space.

It is the same million books each time. Only the arrangement is different, and each arrangement is good at some jobs and bad at others. That is the heart of data structures.

## The operations that matter

Almost every data structure is judged by how well it does a few basic jobs:

| Operation | Meaning |
| --- | --- |
| **Access** | Get an item (for example, "the third one"). |
| **Search** | Find out whether an item exists, and where. |
| **Insert** | Add a new item. |
| **Delete** | Remove an item. |
| **Traverse** | Visit every item once. |

No structure is the best at all five. A structure that makes searching fast usually makes inserting more work, or uses more memory. So choosing a data structure is always a **trade-off**, and the real skill is picking the one that fits the jobs your program does most.

## A data structure has two parts

1. **How the data is stored.** For example, in one unbroken row of memory (an array), or in separate pieces that point to each other (a linked list).
2. **What you can do with it.** The set of operations, such as "add to the end" or "remove the newest".

You will also hear the term **abstract data type (ADT)**. An ADT describes only *what* a structure can do, without saying how it is built. A *stack*, for example, is defined as "add on top, remove from the top". You can build a stack with an array or with a linked list. The ADT is the promise, and the data structure is the way you keep it.

## Data type or data structure?

A **data type** describes a single value: an `int`, a `char`, a `bool`. A **data structure** holds many values together and decides how they are organised. An `int` is a data type. A list of a thousand `int` values is a data structure.

## Same data, different arrangement

Here is the idea in code. We have one million numbers. We search for the last one, in two ways.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int n = 1000000;
    vector<int> v(n);
    for (int i = 0; i < n; i++) v[i] = i * 2;   // sorted: 0, 2, 4, 6, ...

    int target = v[n - 1];                      // the very last value

    // Way 1: look at every item, starting from the front
    int steps1 = 0;
    for (int i = 0; i < n; i++) {
        steps1++;
        if (v[i] == target) break;
    }

    // Way 2: the data is sorted, so keep cutting the search area in half
    int steps2 = 0;
    int low = 0, high = n - 1;
    while (low <= high) {
        steps2++;
        int mid = low + (high - low) / 2;
        if (v[mid] == target) break;
        if (v[mid] < target) low = mid + 1;
        else high = mid - 1;
    }

    cout << steps1 << endl;   // 1000000
    cout << steps2 << endl;   // 20
    return 0;
}
```

One way takes a million steps and the other takes twenty. The data is identical. The difference is that the second way takes advantage of the fact that the data is *sorted*. A sorted arrangement lets us throw away half of the possibilities with every look.

## Why this matters

- **Speed.** The right structure can turn a program that takes minutes into one that takes milliseconds.
- **Memory.** Some structures store data compactly, and others spend extra space to be faster.
- **Clear thinking.** A lot of hard problems become easy once you pick the right structure. A line of people is a *queue*. A browser's back button is a *stack*. A map of roads is a *graph*.

## Common mistakes

- **Looking for "the best" data structure.** There isn't one. Ask which operations you do most, then choose.
- **Mixing up the idea and the code.** A stack is an idea about *order* (last in, first out). `std::stack` is just one way to get it.
- **Choosing by habit.** Using an array for everything works for small inputs, but it can become very slow when the input grows.

## Check yourself

You keep a phone contact list. You mostly *look up a person by name*, and you rarely add contacts. Would you keep the contacts in a random pile or sorted by name? Why?
