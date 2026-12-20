---
title: Breaking down a problem into smaller steps
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Breaking down a problem means splitting a big task into small steps that are each easy to do. Programmers do this all the time, because a big problem is hard to solve in one go, but a small step is not.

## Think of planning a trip

"Go on a holiday" is too big to act on. But "pick a place", "book tickets", "pack a bag" and "get to the airport" are all small and clear. You finish the trip by finishing the small steps, one at a time.

A good small step has three qualities:

- **It does one thing.** "Add the prices" is a good step. "Handle the order" is too big and unclear.
- **You can tell when it is done.** There is a result you can check.
- **It is in the right order.** You cannot pour the tea before you boil the water.

## An example

> A shop adds up the prices of the items in an order. If the total is more than 100, the customer gets 10% off. Print the final price.

That sounds like one task, but it is really a few small ones:

1. Get the prices.
2. Add them to get the subtotal.
3. If the subtotal is more than 100, work out 10% of it as a discount.
4. Subtract the discount.
5. Print the final price.

Each step is small and clear. Now writing the code is just turning each step into a line or two:

```cpp
#include <iostream>
using namespace std;

int main() {
    double a = 60, b = 70;               // step 1: the prices
    double subtotal = a + b;             // step 2: add them (130)
    double discount = 0;
    if (subtotal > 100) {                // step 3: big order? give 10% off
        discount = subtotal * 0.10;      //         the discount is 13
    }
    double total = subtotal - discount;  // step 4: subtract the discount
    cout << total << endl;               // step 5: show the final price, 117
    return 0;
}
```

Notice that the code is almost a copy of the list. That is the goal. When your steps are clear, the code follows easily.

## How to do it

- **Write the steps in plain sentences first.** Do this before any code. We will learn a neat way to do it later, called pseudocode.
- **If a step still feels big, split it again.** Keep going until each step is obvious.
- **Test with an example.** Walk through your steps with real numbers, as we did with `60` and `70`.

## Common mistakes

- **Steps that are too big.** "Calculate everything" tells you nothing about what to do.
- **Forgetting a case.** What if the order is 100 or less? Our program handles it, because the discount stays `0`.
- **Wrong order.** Check that each step has what it needs from the steps before it.

## Check yourself

Write the small steps for this task: "Find the larger of two numbers and print it." Aim for three or four steps, each one clear and simple.
