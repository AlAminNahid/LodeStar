---
title: What is an algorithm?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An **algorithm** is a clear, step-by-step set of instructions that solves a problem. You give it some input, it follows its steps, and it produces an output.

## Think of a recipe

A recipe for tea says: boil water, put the tea in a cup, pour the water, wait three minutes, remove the tea. Anyone who follows these steps in order gets tea. There is no guessing involved, and the steps end.

An algorithm is a recipe for a computer. The ingredients are the **input**, the dish is the **output**, and the steps are the algorithm.

## What makes a set of steps an algorithm

A proper algorithm has these properties:

1. **Input.** It takes zero or more values to work on.
2. **Output.** It produces at least one result.
3. **Definiteness.** Every step is clear and has only one meaning. "Add a bit of salt" is not a valid step. "Add 2 grams of salt" is.
4. **Finiteness.** It must stop after a limited number of steps. A process that runs forever is not an algorithm.
5. **Effectiveness.** Each step is simple enough to be carried out, in principle, with pen and paper.

## An example: find the largest number

**Problem:** given a list of numbers, find the largest.

Written in plain steps (this is called *pseudocode*):

```text
1. Assume the first number is the largest so far.
2. Look at each remaining number, one at a time.
3. If it is bigger than the largest so far, make it the new largest.
4. When no numbers are left, the largest so far is the answer.
```

The same algorithm in C++:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {4, 9, 2, 7, 5};
    int n = 5;

    int largest = a[0];                 // step 1
    for (int i = 1; i < n; i++) {       // step 2
        if (a[i] > largest) {           // step 3
            largest = a[i];
        }
    }
    cout << largest << endl;            // 9
    return 0;
}
```

Notice that the steps are the same in any language. The algorithm is the *idea*, and the code is only one way of writing it down.

## Algorithm, program or code?

- An **algorithm** is the idea: the method of solving a problem.
- A **program** is that idea written in a programming language, so a computer can run it.

You can write down one algorithm in C++, Python or plain English, and it is still the same algorithm.

## One problem, many algorithms

For most problems there is more than one way to reach the answer. Take this task: add all the numbers from 1 to *n*.

```cpp
#include <iostream>
using namespace std;

int main() {
    long long n = 1000000;

    // Algorithm A: add them one by one
    long long sumA = 0;
    long long additions = 0;
    for (long long i = 1; i <= n; i++) {
        sumA += i;
        additions++;
    }

    // Algorithm B: use the formula n * (n + 1) / 2
    long long sumB = n * (n + 1) / 2;

    cout << sumA << endl;        // 500000500000
    cout << sumB << endl;        // 500000500000
    cout << additions << endl;   // 1000000
    return 0;
}
```

Both give the same, correct answer. But A needs a million additions, while B needs three operations, however large *n* gets. Both are valid algorithms. One is far better, and the rest of this roadmap is about telling them apart.

## Algorithms and data structures work together

Data structures hold the data, and algorithms act on it. An algorithm for finding a name needs the names stored somewhere. The way they are stored decides how clever the algorithm can be. In the previous note, *binary search* only worked because the data was sorted. This is why the two topics are always taught together: **a data structure without algorithms just sits there, and an algorithm without a good data structure is slow**.

## Common mistakes

- **Starting to code before you have a plan.** Work out the steps on paper first.
- **Forgetting that it must end.** A loop whose condition never becomes false breaks the finiteness rule.
- **Stopping at the first solution.** The first idea usually works, but it is rarely the fastest. Ask whether there is a better way.

## Check yourself

Is "make the best sandwich you can" an algorithm? Which of the five properties does it break?
