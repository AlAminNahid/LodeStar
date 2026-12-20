---
title: Linearithmic, O(n log n)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **linearithmic**, written **O(n log n)**, when it does about *log n* rounds of work and each round touches all *n* items. It is slightly slower than linear, and far faster than quadratic. It is the cost of the best general-purpose sorting methods.

## Think of sorting a pile of exam papers

Suppose you have 1,024 exam papers to sort by roll number, and you use this plan:

1. Split the pile in half, again and again, until every pile has a single paper. Halving 1,024 takes 10 rounds (1,024 → 512 → ... → 1).
2. Now **merge** neighbouring piles back together, keeping them in order. Each merge round handles every paper once.

There are about 10 (*log n*) rounds of merging, and each round touches all 1,024 (*n*) papers. Total work: about **n × log n**.

## The two ingredients

The name tells you the recipe: an **n** (one pass over everything) multiplied by a **log n** (the number of times you can halve the problem). Whenever an algorithm *splits the problem in half* and does *linear work* to combine the halves, you get O(n log n).

## Merge sort: the classic example

**Merge sort** splits the array in half, sorts each half the same way, then merges the two sorted halves. Here it is, counting every item it copies while merging.

```cpp
#include <iostream>
#include <vector>
using namespace std;

long long copies = 0;

void mergeSort(vector<int>& a, int left, int right) {
    if (right - left < 1) return;               // one item is already sorted
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);                    // sort the left half
    mergeSort(a, mid + 1, right);               // sort the right half

    vector<int> temp;                           // merge the two sorted halves
    int i = left, j = mid + 1;
    while (i <= mid && j <= right) {
        if (a[i] <= a[j]) temp.push_back(a[i++]);
        else temp.push_back(a[j++]);
    }
    while (i <= mid) temp.push_back(a[i++]);
    while (j <= right) temp.push_back(a[j++]);

    for (int k = 0; k < (int)temp.size(); k++) {
        a[left + k] = temp[k];
        copies++;
    }
}

int main() {
    vector<int> small = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(small, 0, (int)small.size() - 1);
    for (int x : small) cout << x << " ";       // 3 9 10 27 38 43 82
    cout << endl;

    int sizes[] = {1024, 1048576};
    for (int n : sizes) {
        vector<int> v(n);
        for (int i = 0; i < n; i++) v[i] = (int)((i * 7919LL) % n);   // a jumbled order
        copies = 0;
        mergeSort(v, 0, n - 1);
        cout << n << " items -> " << copies << " copies" << endl;
    }
    return 0;
}
```

It prints:

```text
3 9 10 27 38 43 82
1024 items -> 10240 copies
1048576 items -> 20971520 copies
```

Look at the numbers. For 1,024 items, *n* × log₂ *n* = 1,024 × 10 = **10,240**, exactly what we counted. For about a million items, 1,048,576 × 20 = **20,971,520**, again exact. A quadratic algorithm would need over a *trillion* steps for the same job.

## Where it sits on the ladder

| n | O(n) | O(n log n) | O(n²) |
| --- | --- | --- | --- |
| 1,000 | 1,000 | about 10,000 | 1,000,000 |
| 1,000,000 | 1,000,000 | about 20,000,000 | 1,000,000,000,000 |

O(n log n) is only about 20 times more than linear for a million items, but about 50,000 times *less* than quadratic. In practice it behaves almost like linear.

## Where you meet O(n log n)

- **Merge sort**, **heap sort**, and **quick sort** (on average). C++'s `std::sort` is a method in this family.
- Sorting first, then doing a linear pass. For example, to find duplicates, sort the list and check neighbours: O(n log n) for the sort plus O(n) for the pass, which is O(n log n) overall.
- Many "divide and conquer" algorithms.

## A useful fact

Any sorting method that works only by **comparing two items at a time** needs at least about *n log n* comparisons in the worst case. So O(n log n) is the best you can hope for with comparison sorting. (Special methods like counting sort use the *values* themselves and can be faster for some data, but they are not general-purpose.)

## Common mistakes

- **Mixing it up with quadratic.** A sort that uses two nested loops (like bubble sort) is O(n²), not O(n log n).
- **Forgetting the extra memory.** Merge sort is O(n log n) in time, but it needs O(n) extra space for merging.
- **Sorting when you don't have to.** If a single linear pass or a hash set solves the problem, sorting only adds cost.

## Check yourself

Sorting 1,000 items takes about 10,000 steps with an O(n log n) method. About how many steps will 2,000 items take?
