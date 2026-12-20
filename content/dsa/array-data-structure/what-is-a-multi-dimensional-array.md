---
title: What is a multi-dimensional array?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A **multi-dimensional array** is an array that needs **more than one index** to reach an item. The most common one is the **2D array**, which stores data in rows and columns, like a table or a grid.

## Think of a chessboard or a spreadsheet

A chessboard has 8 rows and 8 columns. To name a square you need two numbers: the row and the column. A spreadsheet works the same way. A 2D array is that table inside your program.

A 1D array is a single row. A 2D array is a stack of rows. A 3D array is a stack of those tables, like the pages of a notebook where each page is a table.

## Creating and using a 2D array

```cpp
#include <iostream>
using namespace std;

int main() {
    int grid[3][4] = {
        { 1,  2,  3,  4},
        { 5,  6,  7,  8},
        { 9, 10, 11, 12}
    };

    cout << grid[0][0] << endl;       // 1   (row 0, column 0: top left)
    cout << grid[1][2] << endl;       // 7   (row 1, column 2)
    cout << grid[2][3] << endl;       // 12  (bottom right)

    int sum = 0;
    for (int r = 0; r < 3; r++) {          // go through every row...
        for (int c = 0; c < 4; c++) {      // ...and every column in that row
            sum += grid[r][c];
        }
    }
    cout << sum << endl;              // 78
    return 0;
}
```

`grid[3][4]` means 3 rows and 4 columns, so 12 items in total. Use the row first, then the column: `grid[row][column]`.

## How it is really stored

Memory is a long, one-dimensional line. So how does a computer store a grid? It stores the rows **one after another**, a layout called **row-major order**.

```text
the grid:                      in memory:
  1   2   3   4                1 2 3 4 | 5 6 7 8 | 9 10 11 12
  5   6   7   8                 row 0     row 1      row 2
  9  10  11  12
```

So a 2D array is really a 1D array, with the rows laid end to end. To reach `grid[r][c]`, the computer uses this formula:

```text
position  =  r × (number of columns)  +  c
```

For `grid[1][2]`: 1 × 4 + 2 = 6, and the item at position 6 (counting from 0) is `7`. You can prove it:

```cpp
#include <iostream>
using namespace std;

int main() {
    int grid[3][4] = {
        { 1,  2,  3,  4},
        { 5,  6,  7,  8},
        { 9, 10, 11, 12}
    };
    int* flat = &grid[0][0];              // treat the whole thing as one long row

    int r = 1, c = 2;
    cout << grid[r][c] << endl;           // 7
    cout << flat[r * 4 + c] << endl;      // 7  (the same item, found with the formula)

    bool allMatch = true;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 4; j++)
            if (&grid[i][j] != &flat[i * 4 + j]) allMatch = false;
    cout << allMatch << endl;             // 1  (every item sits exactly where the formula says)
    return 0;
}
```

This pointer trick is only for *seeing* the layout. Strictly, the C++ standard does not guarantee it, so do not write real code this way. Because the position is just a multiplication and an addition, reading `grid[r][c]` is **O(1)**, just like a 1D array.

## Costs

| Operation | Time |
| --- | --- |
| Access or update `grid[r][c]` | O(1) |
| Go through every item | O(rows × columns) |
| Search an unsorted grid | O(rows × columns) |
| Insert or delete a row in the middle | O(rows × columns), because the items after it shift |

For an *n* × *n* grid, going through everything is O(n²), which is a common source of quadratic time.

## Order matters when you loop

Since rows sit one after another in memory, going **across a row** reads neighbouring memory. Going **down a column** jumps a whole row's worth each time. Computers are much faster with the first, because of the cache. So write the **row loop on the outside** and the **column loop on the inside**, as in the example above.

## Higher dimensions

A 3D array adds one more index, for example `int cube[2][3][4]` (2 layers, 3 rows, 4 columns). You use it for things such as a stack of images, a video (frames × height × width), or a 3D game world. The position formula grows in the same way:

```text
position  =  layer × (rows × columns)  +  row × columns  +  column
```

Beyond 3D is possible, but it gets hard to picture. Most problems need only 1D or 2D.

## Rows that differ in length: jagged arrays

A plain 2D array is a perfect rectangle. If each row needs a different length, use a `vector` of `vector`s. It is not stored as one solid block, but it is flexible.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> triangle(4);          // 4 rows
    for (int r = 0; r < 4; r++) {
        triangle[r].assign(r + 1, r + 1);     // row r holds (r + 1) copies of (r + 1)
    }

    for (int r = 0; r < 4; r++) {
        for (int x : triangle[r]) cout << x << " ";
        cout << endl;
    }
    return 0;
}
```

It prints:

```text
1 
2 2 
3 3 3 
4 4 4 4 
```

A `vector<vector<int>>` is also the usual way to make a grid whose size is known only at run time.

## Where you meet them

- Game boards: chess, tic-tac-toe, Sudoku, a maze.
- Matrices in mathematics and graphics.
- Images, where each pixel is an item in a grid.
- Tables of data: students × subjects.
- Many practice problems, which treat a grid as a map or graph.

## Common mistakes

- **Mixing up rows and columns.** The first index is the row.
- **Going out of bounds on one dimension.** `grid[3][0]` in a 3-row grid is out of range, even though `grid[0][3]` is fine.
- **Looping column-first** over a big grid, which wastes cache speed.
- **Forgetting that each row of a `vector<vector<int>>` is a separate array,** so their memory is not one single block.

## Check yourself

In `int g[5][6]`, how many items are there? Using the formula, what is the position of `g[2][3]` in the flat row-major layout?
