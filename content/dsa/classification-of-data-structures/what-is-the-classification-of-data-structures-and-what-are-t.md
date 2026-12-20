---
title: What is the classification of data structures, and what are they?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

There are many data structures, so we sort them into families. This helps you remember them and choose the right one. The most common way is to split them into **primitive** and **non-primitive**, and then split the non-primitive ones into **linear** and **non-linear**.

## The big picture

```text
Data structures
├── Primitive           int, float, char, bool, pointer
└── Non-primitive
    ├── Linear          array, linked list, stack, queue
    └── Non-linear      tree, graph
```

A hash table is usually taught alongside these. It is built on top of an array, and it organises data by *key* instead of by order.

## Primitive data structures

These are the basic building blocks the language gives you. Each one stores a **single value**.

| Type | Example |
| --- | --- |
| Integer | `int age = 20;` |
| Floating point | `double price = 9.99;` |
| Character | `char grade = 'A';` |
| Boolean | `bool done = true;` |
| Pointer | an address in memory |

Everything else is built out of these.

## Non-primitive data structures

These store **many values** and are built from the primitives. They are the ones this roadmap spends most of its time on. They are split into two families.

### Linear data structures

In a linear structure, the items sit in a **sequence**: each item has one item before it and one after it (except the first and the last). You can walk through them in one line.

**Array.** A row of items of the same type, stored side by side in memory. Think of a row of numbered lockers. Excellent at reaching an item by its position.

**Linked list.** Items stored anywhere in memory, with each item holding a link to the next. Think of a treasure hunt where each clue tells you where the next one is. Good for adding and removing in the middle, but you cannot jump straight to the tenth item.

**Stack.** Items added and removed only at **one end**: *last in, first out*. Think of a pile of plates. The undo button and the browser's back button work like this.

**Queue.** Items added at the back and removed from the front: *first in, first out*. Think of a line at a ticket counter. Print jobs and customer requests work like this.

### Non-linear data structures

In a non-linear structure, an item can connect to **several** others, so the items are not arranged in one line.

**Tree.** A structure with a root and branches, where each item has *children*. Think of a family tree, or the folders on your computer. Used for fast searching, hierarchies and more.

**Graph.** A set of points (*nodes*) joined by links (*edges*), with no strict hierarchy. Think of a road map, or friends on a social network. Used for routes, networks and relationships.

### Hash table

A hash table stores **key and value pairs**, and uses a *hash function* to turn a key into a position, so it can jump to the value directly. Think of a dictionary where you can open the page for a word immediately. It gives very fast lookups on average.

## Another way to sort them: static and dynamic

- **Static** structures have a fixed size, decided in advance. A plain array is the classic example.
- **Dynamic** structures can grow and shrink while the program runs. A linked list, or `vector` in C++, is an example.

You may also see **homogeneous** structures (all items the same type, such as an array) against **heterogeneous** ones (mixed types, such as a `struct`).

## How they compare

This table gives typical costs, with *n* items. Details come in later notes.

| Structure | Reach an item | Search | Insert | Order |
| --- | --- | --- | --- | --- |
| Array | O(1) by index | O(n) | O(n) in the middle | by position |
| Linked list | O(n) | O(n) | O(1) once you are at the spot | by position |
| Stack | top only | O(n) | O(1) at the top | last in, first out |
| Queue | front only | O(n) | O(1) at the back | first in, first out |
| Hash table | average O(1) by key | average O(1) | average O(1) | none |
| Balanced tree | O(log n) | O(log n) | O(log n) | sorted |

No row wins everywhere, which is the reason we have more than one structure.

## All of them in C++

You rarely build these from scratch in real code. C++ ships ready-made versions in its Standard Library.

```cpp
#include <iostream>
#include <vector>
#include <list>
#include <stack>
#include <queue>
#include <set>
#include <unordered_map>
#include <string>
using namespace std;

int main() {
    vector<int> arr = {10, 20, 30};              // dynamic array
    cout << arr[1] << endl;                      // 20

    list<int> chain = {1, 2, 3};                 // linked list
    chain.push_front(0);
    cout << chain.front() << endl;               // 0

    stack<int> plates;                           // stack: last in, first out
    plates.push(1); plates.push(2); plates.push(3);
    cout << plates.top() << endl;                // 3

    queue<int> line;                             // queue: first in, first out
    line.push(1); line.push(2); line.push(3);
    cout << line.front() << endl;                // 1

    set<int> sorted = {5, 1, 3};                 // usually a balanced tree inside
    cout << *sorted.begin() << endl;             // 1  (always kept in order)

    unordered_map<string, int> ages;             // hash table
    ages["Asha"] = 21;
    cout << ages["Asha"] << endl;                // 21
    return 0;
}
```

There is no graph in the list, because a graph is usually built from the others (for example, a `vector` of lists that records each node's neighbours).

## How to choose

Ask what you will do most often:

- Need to reach items **by position**, fast? Use an **array**.
- **Adding and removing a lot** in the middle? Consider a **linked list**.
- Need the **most recent** thing first? Use a **stack**.
- Need to handle things **in the order they arrived**? Use a **queue**.
- Need to look something up **by name or key**? Use a **hash table**.
- Need data **kept sorted** and searchable? Use a **balanced tree** (like `set` or `map`).
- Do things **connect to each other** in a network? Use a **graph**.

## Common mistakes

- **Treating the classification as a rule you must memorise.** It is a map. Understand what each family is good at.
- **Calling a hash table or tree "linear".** They are not arranged in a single line.
- **Forgetting that one structure can be built from another.** A stack can be built on an array, and a hash table is built on an array too.

## Check yourself

Which structure would you use for an "undo" feature in a text editor? And which for a list of friends and who knows whom?
