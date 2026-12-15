// Topic: data-combinatorics.js
window.SECTIONS_combinatorics = [
  {
    "id": "comb",
    "title": "Combinatorics",
    "sub": "All Combinatorics practice sets",
    "type": "hub",
    "group": "Comb Hub",
    "hub": [
      "comb1-practice",
      "comb2-practice",
      "comb3-practice",
      "comb4-practice",
      "comb5-practice",
      "comb6-practice",
      "counting-and-probability-level-1",
      "counting-and-probability-level-2",
      "counting-and-probability-level-3",
      "counting-and-probability-level-4",
      "counting-and-probability-level-5"
    ]
  },
  {
    "id": "comb1-lesson",
    "title": "Counting Techniques — Lesson",
    "sub": "Stars and bars, inclusion-exclusion, casework",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. Basic Counting Principles",
        "c": [
          {
            "t": "p",
            "v": "<b>Multiplication principle</b>: if a task has \\(a\\) outcomes then \\(b\\) independent choices each, the total is \\(a \\cdot b\\). <b>Addition principle</b>: disjoint cases add. Always decide between counting ordered arrangements (permutations) and unordered selections (combinations)."
          },
          {
            "t": "d",
            "v": "\\binom{n}{k} = \\frac{n!}{k!(n-k)!}"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "How many 3-digit numbers use distinct digits?<br><br>Hundreds digit: 9 choices (no 0), tens: 9, units: 8. Total \\(9 \\cdot 9 \\cdot 8 = 648\\)."
          }
        ]
      },
      {
        "h": "2. Stars and Bars",
        "c": [
          {
            "t": "p",
            "v": "The number of nonnegative integer solutions to \\(x_1 + x_2 + \\cdots + x_k = n\\) is \\(\\binom{n+k-1}{k-1}\\). For <b>positive</b> solutions (each \\(\\ge 1\\)), subtract 1 from each variable first: \\(\\binom{n-1}{k-1}\\)."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "How many ways to distribute 10 identical candies to 4 children (any child may get none)?<br><br>Nonnegative solutions: \\(\\binom{10+4-1}{4-1} = \\binom{13}{3} = 286\\)."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "How many positive integer solutions to \\(a + b + c = 20\\)?<br><br>Set \\(a' = a - 1\\), etc.: \\(\\binom{19}{2} = 171\\)."
          }
        ]
      },
      {
        "h": "3. Inclusion–Exclusion",
        "c": [
          {
            "t": "p",
            "v": "To count elements in a union, add the individual sets, subtract pairwise intersections, add triple intersections, and so on:"
          },
          {
            "t": "d",
            "v": "|A \\cup B \\cup C| = |A|+|B|+|C| - |A\\cap B| - |A\\cap C| - |B\\cap C| + |A\\cap B\\cap C|"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "How many integers from 1 to 100 are divisible by 2 or 3?<br><br>\\(50 + 33 - 16 = 67\\)."
          }
        ]
      },
      {
        "h": "4. Casework and Complementary Counting",
        "c": [
          {
            "t": "p",
            "v": "When a direct count is complicated, count the <b>complement</b> and subtract from the total: <b>complementary counting</b>. Otherwise split the problem into disjoint cases that cover everything exactly once. Always check the cases are disjoint and exhaustive."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "How many three-digit numbers contain at least one \\(7\\)?<br><br>Total \\(9 \\cdot 10 \\cdot 10 = 900\\). None contain 7: \\(8 \\cdot 9 \\cdot 9 = 648\\). Answer \\(900 - 648 = 252\\)."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "A committee of 3 from 10 people must include at least one of two specified members. Count by cases.<br><br>Both in: \\(\\binom82 = 28\\). Exactly one of the two in: \\(2 \\cdot \\binom82 = 56\\). Total \\(84\\)."
          }
        ]
      },
      {
        "h": "5. Circular Arrangements and Derangements",
        "c": [
          {
            "t": "p",
            "v": "Arranging \\(n\\) distinct objects on a circle gives \\((n-1)!\\) arrangements (fix one object as a reference). A <b>derangement</b> is a permutation with no fixed point; the number is \\(D_n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}\\), computed by inclusion–exclusion."
          },
          {
            "t": "d",
            "v": "D_n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}"
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "In how many ways can 5 people sit at a round table?<br><br>\\((5-1)! = 24\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Find the number of derangements of 4 objects.<br><br>\\(D_4 = 24 - 24 + 12 - 4 + 1 = 9\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "comb1-practice",
    "title": "Counting Techniques — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "How many 2-digit numbers have an even tens digit?",
            "Tens: 4 choices (2,4,6,8), units: 10. Total 40.",
            "40",
            [],
            "comb1-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "How many ways to assign 3 distinct books to 4 shelves (any shelf may hold all)?",
            "Each book has 4 choices: \\(4^3 = 64\\).",
            "64",
            [],
            "comb1-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "How many nonnegative integer solutions to \\(x + y + z = 8\\)?",
            "\\(\\binom{8+3-1}{2} = \\binom{10}{2} = 45\\).",
            "45",
            [],
            "comb1-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "How many positive integer solutions to \\(x + y + z = 8\\)?",
            "\\(\\binom{7}{2} = 21\\).",
            "21",
            [],
            "comb1-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "How many ways to give 12 identical apples to 3 children so each gets at least 2?",
            "Give 2 each first (6 used), distribute 6 nonnegatively: \\(\\binom{6+2}{2} = 28\\).",
            "28",
            [],
            "comb1-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "How many integers 1–100 are divisible by 2 or 5?",
            "\\(50 + 20 - 10 = 60\\).",
            "60",
            [],
            "comb1-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "How many 3-letter words from A,B,C (repetition allowed) contain at least one A?",
            "Total \\(3^3 = 27\\), minus words with no A: \\(2^3 = 8\\). Answer 19.",
            "19",
            [],
            "comb1-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "How many ways to seat 5 people around a circular table?",
            "Linear: 5!, circular rotations identical: \\(5!/5 = 24\\).",
            "24",
            [],
            "comb1-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "How many ways to arrange the letters of MISSISSIPPI?",
            "\\(\\frac{11!}{4!4!2!} = 34650\\).",
            "34650",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "How many integers from 1 to 1000 are divisible by none of 2, 3, 5?",
            "\\(1000 - (500+333+200) + (166+100+66) - 33 = 266\\).",
            "266",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            21,
            "How many distinct arrangements of the letters of \\texttt{SUCCESS}?",
            "7 letters: 3 S, 2 C, 1 U, 1 E: \\(\\frac{7!}{3!2!} = 420\\).",
            "420",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "How many 4-digit positive integers have distinct digits and are even?",
            "Last digit 0: \\(9\\cdot8\\cdot7 = 504\\). Last digit \\(\\in\\{2,4,6,8\\}\\): \\(4\\cdot8\\cdot8\\cdot7 = 1792\\). Total \\(2296\\).",
            "2296",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "How many positive integer solutions does \\(x + y + z = 10\\) have?",
            "\\(\\binom{9}{2} = 36\\).",
            "36",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "In how many ways can 6 people be divided into 3 unordered pairs?",
            "Pair the first person with one of 5, etc.: \\(5\\cdot3\\cdot1 = 15\\).",
            "15",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "How many 3-element subsets of \\(\\{1,\\ldots,8\\}\\) have an odd sum?",
            "Odd sum needs 1 or 3 odd numbers. \\(4\\cdot\\binom42 + \\binom43 = 24 + 4 = 28\\).",
            "28",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            26,
            "How many ways to color 4 distinct flags with 3 colors, using at least two colors?",
            "Total \\(3^4 = 81\\); all same: 3. Answer \\(81 - 3 = 78\\).",
            "78",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            27,
            "How many onto functions \\(\\{1,2,3,4,5\\} \\to \\{1,2,3\\}\\)?",
            "Inclusion-exclusion: \\(3^5 - 3\\cdot2^5 + 3 = 243 - 96 + 3 = 150\\).",
            "150",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            28,
            "How many binary strings of length 10 have no two adjacent 1s?",
            "Fibonacci: \\(F_{12} = 144\\).",
            "144",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            29,
            "How many distinct arrangements of the letters A, A, A, B, B, C?",
            "\\frac{6!}{3!\\,2!} = 60.",
            "60",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            30,
            "How many onto functions \\(f: \\{1,2,3,4\\} \\to \\{1,2,3\\}\\) are there?",
            "Inclusion-exclusion: \\(3^4 - 3\\cdot2^4 + 3\\cdot1^4 = 81 - 48 + 3 = 36\\).",
            "36",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            31,
            "In how many ways can 10 students be split into two teams of 5 (teams unlabeled)?",
            "\\frac{\\binom{10}{5}}{2} = 126.",
            "126",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            32,
            "How many 4-letter strings over \\{A,B,C\\} contain at least two A's?",
            "\\binom42\\cdot2^2 + \\binom43\\cdot2 + \\binom44 = 24 + 8 + 1 = 33.",
            "33",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ],
          [
            33,
            "In how many ways can 7 distinct books be arranged on a shelf so two specific books are adjacent?",
            "Treat the pair as one block: \\(6!\\cdot2! = 1440\\).",
            "1440",
            [],
            "comb1-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  },
  {
    "id": "comb2-lesson",
    "title": "Pigeonhole Principle — Lesson",
    "sub": "Direct, generalized, and extremal forms",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. The Basic Principle",
        "c": [
          {
            "t": "p",
            "v": "If \\(n+1\\) pigeons are placed in \\(n\\) holes, some hole has at least 2 pigeons. More generally, with \\(kn+1\\) pigeons in \\(n\\) holes, some hole has at least \\(k+1\\) pigeons."
          },
          {
            "t": "d",
            "v": "n+1 \\text{ items into } n \\text{ boxes} \\Rightarrow \\text{some box has } \\ge 2"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Among any 13 people, two share a birth month.<br><br>12 months, 13 people: pigeonhole gives two in the same month."
          }
        ]
      },
      {
        "h": "2. Choosing the Pigeonholes",
        "c": [
          {
            "t": "p",
            "v": "The art is picking the right boxes. For numbers, residues modulo \\(m\\) are common boxes. For points, partition into regions of a controlled size. For sums, consider prefix sums."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Among 11 integers, two have a difference divisible by 10.<br><br>10 residue classes mod 10, 11 numbers: two share a residue, so their difference is divisible by 10."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Five points in a unit square guarantee two within distance \\(\\le \\sqrt2/2\\).<br><br>Split the square into 4 smaller squares of side \\(1/2\\). Two points fall in the same small square, whose diagonal is \\(\\sqrt2/2\\)."
          }
        ]
      },
      {
        "h": "3. Generalized and Weighted Pigeonhole",
        "c": [
          {
            "t": "p",
            "v": "Weighted form: if total weight exceeds the sum of capacities, some box is overloaded. Extremal form: if each box holds at most \\(k\\), the maximum number of items is \\(nk\\); exceeding it forces a full box."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "How many integers from 1 to 100 must you pick to guarantee two with a difference of exactly 9?<br><br>Pair the numbers \\((1,10),(2,11),\\ldots,(91,100)\\) — there are 91 pairs… smaller pigeonhole: among 10 consecutive integers, groups of 10 contain pairs at distance 9 in 9 pairs plus leftovers. Actually pick 51: among 51 numbers from 1–100, two differ by \\(\\le 1\\)? Standard result: 51 numbers guarantee two differ by 1.—this is a known exercise; the answer 51 works."
          }
        ]
      },
      {
        "h": "4. Pigeonhole with Numbers",
        "c": [
          {
            "t": "p",
            "v": "Residue classes and parity create pigeonholes. Write each number as \\(2^k \\cdot m\\) with \\(m\\) odd; among \\(n+1\\) integers \\(\\le 2n\\), two share an odd part, so one divides the other. Prefix sums give sum-difference results."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Among any \\(n+1\\) integers from \\(1, \\ldots, 2n\\), one divides another.<br><br>Each number is \\(2^k \\cdot m\\) with \\(m\\) odd \\(\\le 2n\\); only \\(n\\) odd parts exist, so two share \\(m\\), and the smaller divides the larger."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Among any 5 integers, two have a difference divisible by 4.<br><br>Four residue classes mod 4, five numbers: pigeonhole."
          }
        ]
      },
      {
        "h": "5. Geometric Pigeonhole",
        "c": [
          {
            "t": "p",
            "v": "Partition a region into pieces smaller than the desired bound, then pigeonhole points into pieces. For example, dividing a \\(2 \\times 2\\) square into 4 unit squares forces two points within \\(\\sqrt2\\); sectors of a circle force two points within the chord length."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "Five points in a unit square: two are within \\(\\sqrt2/2\\).<br><br>Divide into four \\(1/2\\) squares; two points share one, whose diagonal is \\(\\sqrt2/2\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Seven points in a circle of radius 1: two within distance 1.<br><br>Six sectors of angle \\(60^\\circ\\); each sector fits inside an equilateral triangle of side 1, so two points land within distance \\(\\le 1\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "comb2-practice",
    "title": "Pigeonhole — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Among how many people must two share a birthday month?",
            "13 (12 months).",
            "13",
            [],
            "comb2-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "How many socks must you grab from 10 pairs of distinct colors to guarantee a matching pair?",
            "11 (10 colors + 1).",
            "11",
            [],
            "comb2-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "In a group of 5 students, prove two were born in the same month or justify the minimum.",
            "4 months—wait: with 5 students and 12 months no guarantee. With 13 students it is forced.",
            "13",
            [],
            "comb2-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Show that among 6 integers, two differ by a multiple of 5.",
            "6 numbers, 5 residues mod 5: pigeonhole.",
            "5",
            [],
            "comb2-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "Prove that in any 7 integers, three have an even sum or justify via parity pigeonhole.",
            "Consider 7 numbers, 2 parity classes: one class has at least 4. Three of them have sum even? Not always—actually any 4 same parity sum to even in pairs. Choose 3 of the 4 (all same parity) → sum even.",
            "even",
            [],
            "comb2-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "Given 51 integers from 1 to 100, show two differ by 1.",
            "Partition 1–100 into 50 pairs (1,2),(3,4),...,(99,100). 51 numbers force two in one pair.",
            "1",
            [],
            "comb2-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "Show that among any 10 distinct integers, two have the same remainder mod 9.",
            "10 numbers, 9 residues: pigeonhole.",
            "9",
            [],
            "comb2-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "Seven points inside a circle of radius 1 guarantee two within distance at most 1.",
            "Divide the circle into 6 sectors of 60°; by pigeonhole two points in one sector, distance \\(\\le 1\\).",
            "1",
            [],
            "comb2-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Prove that among \\(n+1\\) integers chosen from \\(1, 2, \\ldots, 2n\\), one divides another.",
            "Write each number as \\(2^k \\cdot m\\) with \\(m\\) odd. There are only \\(n\\) odd numbers \\(\\le 2n\\), so two share the same \\(m\\); the smaller divides the larger.",
            "n",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "In a room of 10 people, prove two know the same number of people (knowledge is mutual).",
            "Each knows between 0 and 9 people, but 0 and 9 can't both occur. So only 9 possible values for 10 people: pigeonhole.",
            "9",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "What is the minimum number of people needed to guarantee that two share a birthday?",
            "366 possible birthdays; by pigeonhole, 367 people suffice.",
            "367",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            12,
            "What is the minimum number of integers from \\(0,\\ldots,9\\) one must pick to guarantee two share a last digit?",
            "10 possible last digits, so 11 integers suffice.",
            "11",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            13,
            "At least how many integers chosen from \\(\\{1,2,\\ldots,200\\}\\) guarantee two consecutive integers?",
            "Partition into the 100 pairs \\((1,2),(3,4),\\ldots,(199,200)\\). Choosing 101 forces a whole pair.",
            "101",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            14,
            "At least how many integers guarantee that two differ by a multiple of 5?",
            "5 residue classes mod 5, so 6 integers suffice.",
            "6",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            15,
            "At least how many integers guarantee that two have a difference divisible by 1000?",
            "1000 residue classes, so 1001 integers suffice.",
            "1001",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            16,
            "At least how many integers from \\(1,\\ldots,100\\) guarantee that one divides another?",
            "Write each \\(n = 2^k m\\) with \\(m\\) odd; there are 50 odd parts, so 51 numbers force a division.",
            "51",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            17,
            "How many points inside an equilateral triangle of side 1 guarantee two within distance \\(\\tfrac12\\)?",
            "Divide into 4 triangles of side \\(\\tfrac12\\); 5 points force two in one small triangle.",
            "5",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            18,
            "What is the minimum number of people needed to guarantee that two were born in the same month?",
            "12 months, so 13 people suffice.",
            "13",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            19,
            "At least how many numbers from \\(\\{1,\\ldots,99\\}\\) guarantee a pair summing to 100?",
            "The boxes \\((1,99),(2,98),\\ldots,(49,51)\\) plus singleton \\(\\{50\\}\\): 50 boxes, so 51 numbers.",
            "51",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            20,
            "At least how many integers guarantee that two have the same parity?",
            "2 parity classes, so 3 integers suffice.",
            "3",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            21,
            "How many people must be in a room to guarantee two share a birthday month?",
            "13 people: 12 months.",
            "13",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "Five points are placed in a square of side 1. Show two are within \\(\\frac{\\sqrt2}{2}\\). What is the minimum guaranteed by pigeonhole (4 subsquares)?",
            "Divide into 4 subsquares of side 1/2: two points in one, distance \\le \\frac{\\sqrt2}{2}.",
            "sqrt2/2|√2/2",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "How many socks must you pull from a drawer with 3 colors to guarantee a matching pair?",
            "4 socks (3 colors).",
            "4",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "From 1 to 20, how many integers must be chosen to guarantee one divides another?",
            "11: pigeonhole on odd parts (10 odd parts).",
            "11",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "How many integers from 1 to 9 must be chosen to guarantee two sum to 10?",
            "6: boxes (1,9),(2,8),(3,7),(4,6),(5).",
            "6",
            [],
            "comb2-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  },
  {
    "id": "comb3-lesson",
    "title": "Invariants & Monovariants — Lesson",
    "sub": "Coloring arguments, parity, and progress measures",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. Invariants",
        "c": [
          {
            "t": "p",
            "v": "An <b>invariant</b> is a quantity that never changes under the allowed operations. If the initial configuration has value \\(v\\) and the target has a different value, the target is unreachable."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "A checkerboard has two opposite corners removed. Can you tile it with dominoes?<br><br>No: each domino covers one black and one white square, but the two removed corners are the same color, leaving unequal counts."
          }
        ]
      },
      {
        "h": "2. Coloring Arguments",
        "c": [
          {
            "t": "p",
            "v": "Coloring is a way to construct invariants: assign \\(+1/-1\\) (or weights) so every move preserves the total sum or its parity. The standard checkerboard coloring is the classic example."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "A knight moves on a chessboard. Show it changes the color of its square every move.<br><br>A knight always moves to a square of the opposite color, so parity of color is an invariant of a single move."
          }
        ]
      },
      {
        "h": "3. Monovariants",
        "c": [
          {
            "t": "p",
            "v": "A <b>monovariant</b> is a quantity that only increases (or only decreases) with each move. Bounded monovariants force termination; this is the engine of many 'eventually stops' proofs."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "A pile has \\(n\\) stones. A move splits a pile into two unequal parts (or halves it exactly). Show that any legal sequence terminates.<br><br>Define the monovariant as the number of piles: it strictly increases each move and is bounded by \\(n\\), so the process stops."
          }
        ]
      },
      {
        "h": "4. Invariants in Games and Processes",
        "c": [
          {
            "t": "p",
            "v": "Many problems ask whether a configuration is reachable. Find a quantity that every move leaves unchanged (an <b>invariant</b>) and show the target changes it. Common invariants: parity, alternating sums, sums of signs, and values modulo 2 or 3."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "A token moves among four corners of a square, each move going to an adjacent corner. Can it return to start in an odd number of moves?<br><br>The checkerboard color alternates each move, so after an odd number of moves it is on the opposite color: impossible."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Numbers \\((a,b,c)\\) are replaced by \\((a+b, b+c, c+a)\\). The sum doubles each time, and \\((a+b+c)\\) never becomes \\((0,0,0)\\) unless it already was \\((0,0,0)\\).<br><br>Sum is a monovariant-like invariant scale: nonzero triples never reach zero."
          }
        ]
      },
      {
        "h": "5. Termination via Monovariants",
        "c": [
          {
            "t": "p",
            "v": "A <b>monovariant</b> is a quantity that always increases (or always decreases). If it is bounded, the process must terminate. Pick a natural measure — sum, product, weighted sum, or number of inversions — that moves monotonically with each step."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "A process replaces \\((a, b)\\) with \\((a - b, 2b)\\) when \\(a > b\\). The sum \\(a + b\\) increases by \\(b > 0\\) but need not terminate; instead track a bounded monovariant like the ratio to prove termination conditions.<br><br>This is why bounds matter: monotonic alone is not enough."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "In a toppling game where each move moves one chip rightward among finitely many boxes, the weighted sum \\(\\sum \\text{box}\\, \\cdot \\text{chips}\\) strictly increases but is bounded above, so the game stops.<br><br>Bounded + monotone integer \\(\\Rightarrow\\) only finitely many values."
          }
        ]
      }
    ]
  },
  {
    "id": "comb3-practice",
    "title": "Invariants & Monovariants — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "A checkerboard with two opposite corners removed: can dominoes tile it?",
            "No. The two removed corners are the same color.",
            "no",
            [],
            "comb3-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "Sum of numbers on a board changes by adding 1 to one entry and subtracting 1 from another. What is invariant?",
            "The total sum of all entries.",
            "sum",
            [],
            "comb3-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "In a row of 0s and 1s, you may flip any adjacent pair. What invariant involves parity?",
            "Parity of the total number of 1s: flipping a pair changes it by 0 or 2, preserving parity.",
            "parity",
            [],
            "comb3-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Three numbers are \\((1, 1, 1)\\). Replace two equal numbers \\(a, a\\) with \\((a+1, a+1)\\). Can you reach \\((3, 3, 3)\\)?",
            "Sum goes 3, 4, 5, 6, 7: reachable. Check: (1,1,1)→(2,2,1)→(3,3,1)→(3,3,2)? Sum 8 > 7, so not. Actually (1,1,1)→(2,2,1)→(2,2,2)? No. Try: (2,2,1)→(3,3,1)→? Sum becomes 7 after (3,3,1); from (3,3,1) we can only raise the two equal 3s: (4,4,1) sum 9. So (3,3,3) unreachable since we can never raise a lone 1 without a matching 1.",
            "no",
            [],
            "comb3-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "A bug moves on a grid from corner to corner one step at a time (up/right). After 7 steps, what is the parity invariant of its coordinate sum?",
            "Each step increases \\(x+y\\) by exactly 1, so \\(x+y\\) equals the number of steps taken.",
            "parity of steps",
            [],
            "comb3-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "Swap any two numbers in a permutation of 1..n. What parity is invariant under a single swap?",
            "Swap changes the sign of the permutation (parity flips), so parity is NOT invariant—the sign flips each time.",
            "flips",
            [],
            "comb3-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "You may replace two numbers \\(a, b\\) with \\(a+b, |a-b|\\). Show \\(\\gcd\\) of all numbers is invariant.",
            "\\(\\gcd(a+b, |a-b|) = \\gcd(a,b)\\) up to factors of 2—actually \\(\\gcd(a+b, a-b)\\) divides \\(2\\gcd(a,b)\\). For a rigorous invariant use the gcd of all entries and track it.",
            "gcd",
            [],
            "comb3-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "A process increments a counter that starts at 0 by +2 or −1 each step. If it must stay nonnegative, what is the invariant bound on the step count?",
            "Let \\(s\\) be the count of +2 moves and \\(t\\) the count of −1 moves; the value is \\(2s - t \\ge 0\\), so the process can run at most… unbounded unless bounded externally. Use the sum as monovariant: \\(2s - t\\).",
            "2s - t",
            [],
            "comb3-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Numbers 1..25 on a wheel. Each move replaces a triple by (b+c, c+a, a+b) (wrapped). Show the sum is invariant up to doubling, and determine the reachable parity.",
            "New sum \\(2(a+b+c)\\): parity of the sum is preserved.",
            "parity",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "Prove that it is impossible to cover a 6×6 board with 18 dominoes such that each domino covers one white and one black cell of a 3-color pattern.",
            "Construct a coloring with unequal counts under any tile—standard: color like a chessboard plus stripes so the required count is odd for one color.",
            "impossible",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "An 8×8 checkerboard has two opposite corner squares removed. In how many ways can the rest be tiled by 1×2 dominoes?",
            "Removed corners have the same color, leaving unequal color counts; a domino covers one of each. Impossible: 0 ways.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            12,
            "The numbers \\(1,\\ldots,10\\) are written around a circle. Prove two adjacent numbers sum to at least 11; give that minimum bound.",
            "The 10 adjacent sums add to \\(2(1+\\cdots+10) = 110\\), so the largest is at least 11.",
            "11",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            13,
            "A token starts at \\((0,0)\\) and each move changes exactly one coordinate by \\(\\pm 1\\). Can it ever reach \\((1,1)\\)?",
            "The parity of \\(x+y\\) is invariant and \\((0,0)\\) has even parity while \\((1,1)\\) is odd. Impossible: 0 ways.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            14,
            "On a \\(4\\times4\\) board a move flips every square in one row or column. Starting all white, can a board with exactly 3 black squares arise?",
            "Each move flips 4 squares, changing the number of black squares by an even amount, so the parity of black squares is invariant; 3 is odd. Impossible.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            15,
            "Starting from \\((2,2)\\), each step replaces \\((x,y)\\) by \\((x+y, x-y)\\). Can the pair \\((3,5)\\) be reached?",
            "\\(\\gcd(x,y)\\) is invariant (the step preserves the gcd), and \\(\\gcd(2,2)=2 \\ne \\gcd(3,5)\\). Impossible.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            16,
            "Start with 2024. While the number is even, replace it by half. How many halvings until an odd number results?",
            "Each halving removes one factor of 2; \\(2024 = 2^3 \\cdot 253\\), so 3 halvings.",
            "3",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            17,
            "Can a \\(5\\times5\\) checkerboard be tiled by \\(2\\times2\\) squares?",
            "A \\(2\\times2\\) square covers 4 squares, so any tiling covers an even number; 25 is odd. Impossible: 0 tilings.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            18,
            "Each move changes three numbers by adding 1 to two and subtracting 2 from the third. Starting at \\((0,0,0)\\), can \\((1,1,1)\\) be reached?",
            "The sum is invariant and stays 0, but \\((1,1,1)\\) has sum 3. Impossible.",
            "0",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            19,
            "A process adds 1 to two of the numbers \\((a,b,c)\\) and subtracts 1 from the other two. Show \\((a-b)(b-c)(c-a)\\) is invariant; can \\((1,1,1)\\) be reached from \\((0,0,0)\\)?",
            "Each move flips the sign of all three differences, preserving the product. From \\((0,0,0)\\) the product is 0, but for \\((1,1,1)\\) it is also 0—reachable. The invariant does not block it, and \\((1,1,1)\\) can indeed be reached. Reachable: 1 way (up to symmetry).",
            "1",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            20,
            "Starting from \\((2024,0)\\), each move replaces \\((x,y)\\) with \\((x-1,y+1)\\) or \\((x,y-1)\\) if \\(y>0\\). How many moves until the process must stop?",
            "The total \\(x+y\\) strictly decreases by 1 each move and starts at 2024, so the process lasts exactly 2024 moves.",
            "2024",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            21,
            "Can you tile a checkerboard with two opposite corners removed using dominoes?",
            "No: the two removed corners are the same color, so colors are unbalanced.",
            "no",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "On a board, each move adds 1 to one entry and subtracts 1 from another. What is invariant?",
            "The total sum of all entries.",
            "sum",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "Three numbers \\((1,1,1)\\): replace two equal \\(a,a\\) with \\((a+1,a+1)\\). Can you reach \\((3,3,3)\\)?",
            "Yes: \\((1,1,1)\\to(2,2,1)\\to(3,2,2)\\to(3,3,3)\\).",
            "yes",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "Six switches are off; each move flips any three. Can all six end on?",
            "Each move changes the parity of the number of on-switches by an odd amount; impossible to reach 6 (even) from 0.",
            "no",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "Starting from \\((2024,0)\\), each move replaces \\((x,y)\\) with \\((x-1,y+1)\\) or \\((x,y-1)\\) if \\(y>0\\). How many moves until it must stop?",
            "The total \\(x+y\\) strictly decreases by 1 each move, so at most 2024 moves.",
            "2024",
            [],
            "comb3-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  },
  {
    "id": "comb4-lesson",
    "title": "Double Counting & Bijections — Lesson",
    "sub": "Counting the same thing two ways, combinatorial proofs",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. Double Counting",
        "c": [
          {
            "t": "p",
            "v": "Count the same set in two ways and equate the results. This proves identities and structural facts. Classic: counting incidences between points and lines in two orders."
          },
          {
            "t": "d",
            "v": "\\sum_{P} \\deg(P) = 2|E|"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Handshake lemma: in any graph, the number of vertex-edge incidences counted by vertices equals twice the number of edges. Hence the number of odd-degree vertices is even."
          }
        ]
      },
      {
        "h": "2. Bijections",
        "c": [
          {
            "t": "p",
            "v": "Two sets have equal size if there is a bijection between them. Find an explicit reversible rule and the count transfers to the easier set."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "The number of subsets of an \\(n\\)-set is \\(2^n\\): each element is independently in or out, giving \\(2^n\\) binary choices — a bijection with binary strings."
          }
        ]
      },
      {
        "h": "3. Hockey Stick and Pascal Identities",
        "c": [
          {
            "t": "p",
            "v": "The <b>hockey stick identity</b>: \\(\\sum_{i=k}^{n} \\binom{i}{k} = \\binom{n+1}{k+1}\\). Proven by double counting: \\(\\binom{n+1}{k+1}\\) counts \\((k+1)\\)-subsets of \\(\\{1..n+1\\}\\) by their largest element."
          },
          {
            "t": "d",
            "v": "\\sum_{i=k}^{n} \\binom{i}{k} = \\binom{n+1}{k+1}"
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Prove \\(\\binom{n}{0} + \\binom{n}{1} + \\cdots + \\binom{n}{n} = 2^n\\) by double counting subsets by size. Summing over all \\(k\\) counts each subset once."
          }
        ]
      },
      {
        "h": "4. Binomial Identities by Counting",
        "c": [
          {
            "t": "p",
            "v": "The binomial theorem \\((1+x)^n = \\sum \\binom{n}{k} x^k\\) yields identities by specialization: \\(\\sum_k \\binom{n}{k} = 2^n\\) (set \\(x = 1\\)), \\(\\sum_k (-1)^k \\binom{n}{k} = 0\\) (set \\(x = -1\\), \\(n > 0\\)), and \\(\\sum_k k\\binom{n}{k} = n 2^{n-1}\\) (differentiate)."
          },
          {
            "t": "d",
            "v": "\\sum_{k} \\binom{n}{k} = 2^n, \\qquad \\sum_k k\\binom{n}{k} = n 2^{n-1}"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Count subsets of an \\(n\\)-set two ways to prove \\(\\sum_k \\binom{n}{k} = 2^n\\).<br><br>Left: total subsets. Right: \\(\\binom{n}{k}\\) subsets of each size \\(k\\), summed."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Prove \\(\\sum_k k\\binom{n}{k} = n 2^{n-1}\\) combinatorially.<br><br>Left: choose a subset and a distinguished element. Right: choose the distinguished element (\\(n\\) ways) then any subset of the rest (\\(2^{n-1}\\))."
          }
        ]
      },
      {
        "h": "5. Vandermonde and Related Identities",
        "c": [
          {
            "t": "p",
            "v": "<b>Vandermonde's identity:</b> \\(\\sum_k \\binom{m}{k}\\binom{n}{r-k} = \\binom{m+n}{r}\\), proven by choosing \\(r\\) elements from a set split into parts of sizes \\(m\\) and \\(n\\). The hockey stick \\(\\sum_{k=r}^{n} \\binom{k}{r} = \\binom{n+1}{r+1}\\) sums along a column."
          },
          {
            "t": "d",
            "v": "\\sum_k \\binom{m}{k}\\binom{n}{r-k} = \\binom{m+n}{r}"
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "Evaluate \\(\\sum_k \\binom{n}{k}^2\\).<br><br>By Vandermonde with \\(m = n = r\\), it equals \\(\\binom{2n}{n}\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Prove \\(\\sum_{k=0}^{n} \\binom{k}{2} = \\binom{n+1}{3}\\).<br><br>Hockey stick: summing \\(\\binom{k}{2}\\) for \\(k = 2, \\ldots, n\\) gives \\(\\binom{n+1}{3}\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "comb4-practice",
    "title": "Double Counting — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "In a graph with 10 vertices each of degree 3, how many edges?",
            "\\(10 \\cdot 3 / 2 = 15\\).",
            "15",
            [],
            "comb4-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "Compute \\(\\sum_{k=0}^{4} \\binom{4}{k}\\).",
            "\\(2^4 = 16\\).",
            "16",
            [],
            "comb4-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "The number of binary strings of length 5 with exactly two 1s.",
            "\\(\\binom{5}{2} = 10\\).",
            "10",
            [],
            "comb4-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Using the hockey stick identity, compute \\(\\binom{2}{2} + \\binom{3}{2} + \\binom{4}{2} + \\binom{5}{2}\\).",
            "\\(\\binom{6}{3} = 20\\).",
            "20",
            [],
            "comb4-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "A graph has 8 vertices and 14 edges. If it has no isolated vertices, what can you say about the degree sum?",
            "Sum of degrees \\(= 2 \\cdot 14 = 28\\).",
            "28",
            [],
            "comb4-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "Show \\(n \\binom{n-1}{k-1} = k \\binom{n}{k}\\) counts ordered selections in two ways.",
            "Left: pick a distinguished element then \\(k-1\\) more; right: pick \\(k\\) then choose which is distinguished.",
            "1",
            [],
            "comb4-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "Prove \\(\\binom{n}{k} = \\binom{n}{n-k}\\) by bijection.",
            "A \\(k\\)-subset corresponds to its complement, an \\((n-k)\\)-subset.",
            "complement",
            [],
            "comb4-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "How many pairs \\((A, B)\\) with \\(A \\subseteq B \\subseteq \\{1,\\ldots,n\\}\\)? Use a bijection with ternary strings.",
            "Each element is in one of 3 states (neither, B only, both): \\(3^n\\) pairs.",
            "3^n",
            [],
            "comb4-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Prove \\(\\sum_{k=1}^{n} k \\binom{n}{k} = n 2^{n-1}\\) by double counting committee-with-chair.",
            "Count pairs (committee, chair) two ways: by committee size (\\(k \\binom{n}{k}\\)) or by choosing the chair first (\\(n \\cdot 2^{n-1}\\)).",
            "n2^(n-1)",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "Given a 5×5 grid, prove that the number of ways to place nonattacking rooks is invariant under transposing the board.",
            "A placement is a permutation of columns for the chosen rows: row/column symmetry gives a bijection.",
            "1",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "How many subsets of \\(\\{1,\\ldots,10\\}\\) have an odd number of elements?",
            "Exactly half of the \\(2^{10}\\) subsets, by pairing each subset with its complement: \\(512\\).",
            "512",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            12,
            "Evaluate \\(\\sum_{k=0}^{10} \\binom{10}{k}\\).",
            "By the binomial theorem with \\(x = 1\\): \\(2^{10} = 1024\\).",
            "1024",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            13,
            "Evaluate \\(\\sum_{k=0}^{10} k\\binom{10}{k}\\).",
            "Each of the 10 elements lies in half of the subsets: \\(10 \\cdot 2^9 = 5120\\).",
            "5120",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            14,
            "Evaluate \\(\\sum_{k=0}^{10} \\binom{10}{k}\\binom{10}{10-k}\\).",
            "Vandermonde: \\(\\binom{20}{10} = 184756\\).",
            "184756",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            15,
            "Evaluate \\(\\sum_{k=0}^{5} \\binom{6}{k}\\binom{7}{5-k}\\).",
            "Vandermonde: \\(\\binom{13}{5} = 1287\\).",
            "1287",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            16,
            "Evaluate \\(\\sum_{k=5}^{10} \\binom{k}{5}\\).",
            "Hockey stick: \\(\\binom{11}{6} = 462\\).",
            "462",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            17,
            "Evaluate \\(\\sum_{k=0}^{6} \\binom{6}{k}^2\\).",
            "Vandermonde with \\(m = n = r = 6\\): \\(\\binom{12}{6} = 924\\).",
            "924",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            18,
            "How many monotone lattice paths go from \\((0,0)\\) to \\((5,5)\\), moving only right or up?",
            "Each path has 5 R's and 5 U's: \\(\\binom{10}{5} = 252\\).",
            "252",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            19,
            "How many monotone lattice paths go from \\((0,0)\\) to \\((7,7)\\) without crossing above the diagonal \\(y = x\\)?",
            "Catalan number \\(C_7 = 429\\).",
            "429",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            20,
            "Over all subsets \\(S \\subseteq \\{1,\\ldots,8\\}\\), find the sum of all \\(|S|\\).",
            "Each element is counted in \\(2^7\\) subsets: \\(8 \\cdot 2^7 = 1024\\).",
            "1024",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            21,
            "Compute \\(\\sum_{k=0}^{n} k\\binom{n}{k}\\).",
            "Count pairs (person, committee) two ways: \\(n2^{n-1}\\).",
            "n2^(n-1)|n*2^(n-1)",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "Compute \\(\\sum_{k=0}^{n} \\binom{n}{k}^2\\).",
            "Vandermonde: choose n from 2n: \\(\\binom{2n}{n}\\).",
            "C(2n,n)|binomial(2n,n)|(2n)!/(n!n!)",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "In how many ways can two subsets \\(A, B \\subseteq \\{1,\\dots,n\\}\\) be chosen with \\(A \\cup B = \\{1,\\dots,n\\}\\)?",
            "Each element in A, B, or both: \\(3^n\\).",
            "3^n|3^ n",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "The sum of the degrees of all vertices in a graph equals what?",
            "Twice the number of edges: \\(2E\\).",
            "2E|2|2e",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "Compute \\(\\sum_{k=0}^{n} k(k-1)\\binom{n}{k}\\).",
            "Count ordered pairs of distinct committee members: \\(n(n-1)2^{n-2}\\).",
            "n(n-1)2^(n-2)",
            [],
            "comb4-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  },
  {
    "id": "comb5-lesson",
    "title": "Generating Functions — Lesson",
    "sub": "Ordinary generating functions and coefficient extraction",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. Definition",
        "c": [
          {
            "t": "p",
            "v": "The <b>ordinary generating function</b> of a sequence \\(a_0, a_1, \\ldots\\) is \\(A(x) = \\sum a_n x^n\\). The coefficient of \\(x^n\\) in a product of generating functions counts the number of ways to combine choices."
          },
          {
            "t": "d",
            "v": "A(x) = \\sum_{n\\ge 0} a_n x^n"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "The generating function for \\(\\binom{n}{k}\\) in \\(k\\) is \\((1+x)^n\\). The coefficient of \\(x^k\\) is exactly the number of \\(k\\)-subsets."
          }
        ]
      },
      {
        "h": "2. Products Count Combinations",
        "c": [
          {
            "t": "p",
            "v": "Each factor \\((1 + x + x^2 + \\cdots)\\) represents an unlimited choice; a truncated factor represents a bounded choice. The coefficient of \\(x^n\\) in the product is the answer."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Number of ways to make 10 cents with pennies (1), nickels (5), and dimes (10): coefficient of \\(x^{10}\\) in \\((1+x+x^2+\\cdots)(1+x^5+x^{10}+\\cdots)(1+x^{10}+\\cdots)\\). This equals the number of solutions to \\(a + 5b + 10c = 10\\)."
          }
        ]
      },
      {
        "h": "3. Common Series",
        "c": [
          {
            "t": "p",
            "v": "Useful closed forms: \\(\\frac{1}{1-x} = 1 + x + x^2 + \\cdots\\), \\(\\frac{1}{1-x^k}\\) counts multiples of \\(k\\), and \\((1-x)^{-m} = \\sum \\binom{n+m-1}{m-1} x^n\\) (stars and bars built in)."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Number of nonnegative solutions to \\(x_1 + x_2 + x_3 = 5\\): coefficient of \\(x^5\\) in \\((1-x)^{-3}\\), which is \\(\\binom{5+3-1}{2} = 21\\)."
          }
        ]
      },
      {
        "h": "4. Coefficient Extraction Techniques",
        "c": [
          {
            "t": "p",
            "v": "To read a coefficient, expand or manipulate the generating function: factor and use geometric series, apply derivatives (multiplying by \\(k\\) or \\(k^2\\) shifts factors), or use partial fractions. For \\(\\frac{1}{1 - ax}\\), the coefficient of \\(x^n\\) is \\(a^n\\)."
          },
          {
            "t": "d",
            "v": "[x^n] \\frac{1}{1 - ax} = a^n"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Find the number of ways to distribute \\(n\\) identical balls into 3 boxes with box 1 empty.<br><br>GF: \\((1 + x + x^2 + \\cdots)^2 = \\frac{1}{(1-x)^2}\\), coefficient of \\(x^n\\) is \\(n+1\\)."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Find the coefficient of \\(x^5\\) in \\(\\frac{1}{1-2x}\\).<br><br>\\(2^5 = 32\\)."
          }
        ]
      },
      {
        "h": "5. Generating Functions in Action",
        "c": [
          {
            "t": "p",
            "v": "Represent each restriction by a factor. Dice sums: the number of ways two dice show total \\(n\\) is \\([x^n](x + x^2 + \\cdots + x^6)^2\\). Coin counts with value constraints: factor per denomination. Then extract the coefficient."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "Ways to roll a total of 7 with two standard dice?<br><br>\\([x^7](x + \\cdots + x^6)^2 = 6\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Ways to make change for 10 cents using pennies and nickels.<br><br>GF \\(\\frac{1}{(1-x)(1-x^5)}\\); the coefficient of \\(x^{10}\\) is 3 (0, 1, or 2 nickels)."
          }
        ]
      }
    ]
  },
  {
    "id": "comb5-practice",
    "title": "Generating Functions — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "The coefficient of \\(x^3\\) in \\((1+x)^5\\).",
            "\\(\\binom{5}{3} = 10\\).",
            "10",
            [],
            "comb5-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "The number of nonnegative solutions to \\(a + b = 4\\).",
            "5 (a = 0..4).",
            "5",
            [],
            "comb5-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "\\((1+x+x^2)\\) times itself: coefficient of \\(x^2\\).",
            "3 (1·x², x·x, x²·1).",
            "3",
            [],
            "comb5-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Coefficient of \\(x^6\\) in \\((1-x)^{-4}\\).",
            "\\(\\binom{6+4-1}{3} = \\binom{9}{3} = 84\\).",
            "84",
            [],
            "comb5-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "Number of nonnegative solutions to \\(x+y+z = 4\\).",
            "\\(\\binom{4+2}{2} = 15\\).",
            "15",
            [],
            "comb5-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "Coefficient of \\(x^3\\) in \\((1+x^2)(1+x^3)(1+x^4)\\).",
            "1 (only \\(x^3\\) from the second factor).",
            "1",
            [],
            "comb5-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "Number of ways to write 8 as a sum of 2s and 3s (order irrelevant, any count).",
            "Coefficient of \\(x^8\\) in \\((1+x^2+x^4+\\cdots)(1+x^3+x^6+\\cdots)\\): (8,0),(5,1),(2,2) = 3 ways.",
            "3",
            [],
            "comb5-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "Generating function for the number of \\(k\\)-subsets: which function has \\(\\binom{n}{k}\\) as the coefficient of \\(x^k\\)?",
            "\\((1+x)^n\\).",
            "(1+x)^n",
            [],
            "comb5-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Using generating functions, find the number of nonnegative integer solutions to \\(x_1 + x_2 + x_3 + x_4 = 10\\) with each \\(x_i \\le 3\\).",
            "Coefficient of \\(x^{10}\\) in \\((1+x+x^2+x^3)^4\\). Expand or use inclusion-exclusion: total \\(\\binom{13}{3} - 4\\binom{9}{3} + \\binom{4}{2}\\binom{5}{3} = 286 - 336 + 60 = 10\\).",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "Prove that the number of compositions of \\(n\\) into 1s and 2s is \\(F_{n+1}\\) (Fibonacci) using \\(\\frac{1}{1-x-x^2}\\).",
            "The generating function satisfies \\(G = 1 + xG + x^2G\\), so coefficients satisfy the Fibonacci recurrence and \\(G = \\frac{1}{1-x-x^2}\\).",
            "Fibonacci",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "How many nonnegative integer solutions does \\(x + 2y + 3z = 8\\) have?",
            "For \\(z = 0,1,2\\), \\(x+2y = 8,5,2\\) gives \\(5 + 3 + 2 = 10\\) solutions.",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            12,
            "Two standard dice are rolled. In how many ways can the total be 12?",
            "Only \\((6,6)\\): 1 way.",
            "1",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            13,
            "Find the coefficient of \\(x^5\\) in \\((1+x)^{10}\\).",
            "\\(\\binom{10}{5} = 252\\).",
            "252",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            14,
            "How many ways can 20 cents be made with pennies, nickels, and dimes?",
            "For \\(d = 0,1,2\\) dimes, \\(5n \\le 20-10d\\) gives \\(5 + 3 + 1 = 9\\) ways.",
            "9",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            15,
            "Find the coefficient of \\(x^4\\) in \\((1-x)^{-3}\\).",
            "\\(\\binom{4+3-1}{3-1} = \\binom{6}{2} = 15\\).",
            "15",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            16,
            "How many positive integer solutions does \\(x+y+z = 10\\) have?",
            "Coefficient of \\(x^{10}\\) in \\((x/(1-x))^3\\): \\(\\binom{9}{2} = 36\\).",
            "36",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            17,
            "Four standard dice are rolled; how many ways give a total of 6 with every die showing at most 3?",
            "After subtracting 1 from each die, we need nonnegative parts summing to 2: \\(\\binom{2+4-1}{3} = \\binom{5}{3} = 10\\) (and every such outcome automatically respects the cap of 3).",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            18,
            "Three standard dice are rolled; how many ways give a total of 10?",
            "Unrestricted \\(\\binom{9}{2} = 36\\); subtract 3 ways with a die \\(\\ge 7\\), each contributing \\(\\binom{3}{2} = 3\\): \\(36 - 9 = 27\\).",
            "27",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            19,
            "How many nonnegative solutions does \\(2a + 3b = 10\\) have?",
            "\\(b = 0,1,2,3\\): only \\(b = 0,2\\) work, giving 2 solutions.",
            "2",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            20,
            "In how many ways can 10 be written as a sum of distinct positive integers (order irrelevant)?",
            "The distinct-partition count \\(q(10)\\): \\(10;\\;9+1;\\;8+2;\\;7+3;\\;7+2+1;\\;6+4;\\;6+3+1;\\;5+4+1;\\;5+3+2;\\;4+3+2+1\\), giving 10.",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            21,
            "Find the coefficient of \\(x^5\\) in \\((1+x+x^2)^3\\).",
            "Solutions of \\(a+b+c=5\\) with \\(0\\le a,b,c\\le 2\\): \\((2,2,1)\\) and permutations: 3.",
            "3",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "In how many ways can you make 10 cents using 1, 2, and 5 cent coins?",
            "\\Solutions of \\(a+2b+5c=10\\): 10 ways.",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "How many positive integer triples satisfy \\(x_1+x_2+x_3=6\\)?",
            "Stars and bars: \\(\\binom{5}{2} = 10\\).",
            "10",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "How many partitions of 6 have all parts at least 2?",
            "\\6; 4+2; 3+3; 2+2+2: 4 partitions.",
            "4",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "Find the coefficient of \\(x^3\\) in \\((1-x)^{-2}\\).",
            "\\((1-x)^{-2} = \\sum(n+1)x^n\\), so \\(4\\).",
            "4",
            [],
            "comb5-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  },
  {
    "id": "comb6-lesson",
    "title": "Recurrences & Catalan Numbers — Lesson",
    "sub": "Characteristic equations, recurrences, Catalan",
    "type": "lesson",
    "group": "Combinatorics",
    "sections": [
      {
        "h": "1. Linear Recurrences",
        "c": [
          {
            "t": "p",
            "v": "A linear recurrence \\(a_n = p a_{n-1} + q a_{n-2}\\) has characteristic equation \\(r^2 = pr + q\\). Distinct roots \\(r_1, r_2\\) give \\(a_n = \\alpha r_1^n + \\beta r_2^n\\); a double root \\(r\\) gives \\(a_n = (\\alpha + \\beta n) r^n\\)."
          },
          {
            "t": "d",
            "v": "a_n = \\alpha r_1^n + \\beta r_2^n"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Solve \\(a_n = a_{n-1} + a_{n-2}\\), \\(a_0 = 0, a_1 = 1\\) (Fibonacci).<br><br>\\(r^2 - r - 1 = 0\\) gives \\(\\varphi = \\frac{1+\\sqrt5}{2}\\), \\(\\psi = \\frac{1-\\sqrt5}{2}\\), so \\(a_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt5}\\)."
          }
        ]
      },
      {
        "h": "2. Catalan Numbers",
        "c": [
          {
            "t": "p",
            "v": "The <b>Catalan numbers</b> count balanced parentheses, triangulations of polygons, Dyck paths, and many other structures:"
          },
          {
            "t": "d",
            "v": "C_n = \\frac{1}{n+1}\\binom{2n}{n}, \\qquad C_{n+1} = \\sum_{i=0}^{n} C_i C_{n-i}"
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Number of ways to correctly parenthesize a product of 4 factors is \\(C_3 = 5\\)."
          }
        ]
      },
      {
        "h": "3. Solving by Inspection and Substitution",
        "c": [
          {
            "t": "p",
            "v": "Sometimes rearrange: \\(a_n = 2a_{n-1} + 1\\), \\(a_0 = 0\\) can be shifted to a geometric sequence: \\(a_n + 1 = 2(a_{n-1} + 1)\\), so \\(a_n = 2^n - 1\\)."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Solve \\(a_n = 2a_{n-1} + 1\\), \\(a_0 = 0\\).<br><br>\\(a_n + 1 = 2(a_{n-1}+1) = 2^n\\), so \\(a_n = 2^n - 1\\)."
          }
        ]
      },
      {
        "h": "4. Nonhomogeneous Recurrences",
        "c": [
          {
            "t": "p",
            "v": "For \\(a_n = p a_{n-1} + q a_{n-2} + f(n)\\), solve the homogeneous part, then add a <b>particular solution</b> of the same form as \\(f(n)\\) (constant, linear, or exponential). The general solution is homogeneous + particular."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Solve \\(a_n = 2a_{n-1} + 1\\), \\(a_0 = 0\\).<br><br>Particular constant \\(c\\): \\(c = 2c + 1 \\Rightarrow c = -1\\). Homogeneous \\(\\alpha 2^n\\). General \\(a_n = \\alpha 2^n - 1\\); \\(a_0 = 0 \\Rightarrow \\alpha = 1\\), so \\(a_n = 2^n - 1\\)."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Solve \\(a_n = a_{n-1} + 2n\\), \\(a_0 = 0\\).<br><br>Particular \\(An^2 + Bn\\): \\(An^2 + Bn = A(n-1)^2 + B(n-1) + 2n\\). Match: \\(A = 1, B = 1\\). General \\(a_n = n^2 + n + \\alpha\\); \\(a_0 = 0 \\Rightarrow \\alpha = 0\\). So \\(a_n = n(n+1)\\)."
          }
        ]
      },
      {
        "h": "5. Generating Functions for Recurrences",
        "c": [
          {
            "t": "p",
            "v": "Let \\(G(x) = \\sum_{n \\ge 0} a_n x^n\\). Convert the recurrence into an equation for \\(G\\), solve for \\(G\\) as a rational function, and read off coefficients with partial fractions. This automatically handles initial conditions."
          },
          {
            "t": "d",
            "v": "G(x) = \\sum_{n \\ge 0} a_n x^n \\;\\Longrightarrow\\; \\text{algebraic equation for } G"
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "Solve \\(a_n = a_{n-1} + 2\\), \\(a_0 = 1\\) with a generating function.<br><br>\\(G = 1 + xG + 2x/(1-x)\\). So \\(G(1-x) = 1 + 2x/(1-x)\\), giving \\(G = \\frac{1+x}{(1-x)^2}\\), coefficients \\(2n + 1\\): \\(a_n = 2n+1\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Show the Fibonacci recurrence yields \\(G = \\frac{x}{1 - x - x^2}\\) for \\(F_1 = F_2 = 1\\).<br><br>From \\(F_n = F_{n-1} + F_{n-2}\\) one derives exactly that rational form."
          }
        ]
      }
    ]
  },
  {
    "id": "comb6-practice",
    "title": "Recurrences & Catalan — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Combinatorics",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Solve \\(a_n = 3a_{n-1}\\), \\(a_0 = 2\\).",
            "\\(a_n = 2 \\cdot 3^n\\).",
            "2*3^n",
            [],
            "comb6-practice",
            1,
            "Combinatorics"
          ],
          [
            2,
            "Fibonacci \\(F_1 = 1, F_2 = 1\\). Find \\(F_8\\).",
            "1,1,2,3,5,8,13,21: \\(F_8 = 21\\).",
            "21",
            [],
            "comb6-practice",
            1,
            "Combinatorics"
          ],
          [
            3,
            "Number of balanced parenthesis strings with 2 pairs of parentheses.",
            "\\(C_2 = 2\\): \\((\\ )\\), \\((\\ (\\ )\\ )\\).",
            "2",
            [],
            "comb6-practice",
            1,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Solve \\(a_n = a_{n-1} + 2\\), \\(a_1 = 5\\).",
            "\\(a_n = 2n + 3\\).",
            "2n+3",
            [],
            "comb6-practice",
            2,
            "Combinatorics"
          ],
          [
            5,
            "Solve \\(a_n = 2a_{n-1} + 1\\), \\(a_0 = 0\\).",
            "\\(a_n = 2^n - 1\\).",
            "2^n-1",
            [],
            "comb6-practice",
            2,
            "Combinatorics"
          ],
          [
            6,
            "Solve \\(a_n = 2a_{n-1} + 2a_{n-2}\\), \\(a_0 = 0, a_1 = 2\\).",
            "Characteristic \\(r^2 - 2r - 2 = 0\\), roots \\(1 \\pm \\sqrt3\\). \\(a_n = \\frac{(1+\\sqrt3)^n - (1-\\sqrt3)^n}{\\sqrt3}\\).",
            "0",
            [],
            "comb6-practice",
            2,
            "Combinatorics"
          ],
          [
            7,
            "Catalan \\(C_4\\).",
            "\\(\\frac{1}{5}\\binom{8}{4} = 14\\).",
            "14",
            [],
            "comb6-practice",
            2,
            "Combinatorics"
          ],
          [
            8,
            "Number of ways to triangulate a convex pentagon (n=5).",
            "\\(C_3 = 5\\) triangulations.",
            "5",
            [],
            "comb6-practice",
            2,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Solve \\(a_n = 2a_{n-1} + n\\), \\(a_0 = 0\\) using the method of particular solutions.",
            "Particular solution \\(a_n = An + B\\): \\(An + B = 2A(n-1) + 2B + n\\). Match: \\(A = -2, B = -2\\)? Solve: \\(An+B = 2An - 2A + 2B + n\\) → \\(A = -2\\), \\(B = 2A - 2B\\) → \\(3B = 2A = -4\\), \\(B = -4/3\\). Full: \\(a_n = c 2^n - 2n - 4/3\\), \\(a_0 = 0 \\Rightarrow c = 4/3\\).",
            "-2n",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            10,
            "Show that the number of Dyck paths of length \\(2n\\) is \\(C_n\\) by establishing the recurrence \\(C_{n+1} = \\sum C_i C_{n-i}\\).",
            "Split at the first return to 0: the path is \\(U\\cdot P\\cdot D\\cdot Q\\) where \\(P\\) is a Dyck path of length \\(2i\\) and \\(Q\\) of length \\(2(n-i)\\). Sum over \\(i\\).",
            "1",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "With \\(F_1 = F_2 = 1\\), find \\(F_{20}\\).",
            "The Fibonacci numbers are \\(1,1,2,3,5,8,13,21,34,55,89,144,233,377,610,987,1597,2584,4181,6765\\), so \\(F_{20} = 6765\\).",
            "6765",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            12,
            "How many ways can a \\(1\\times10\\) board be tiled with \\(1\\times1\\) and \\(1\\times2\\) tiles?",
            "With \\(a_1 = 1, a_2 = 2\\), \\(a_n = a_{n-1} + a_{n-2}\\) gives \\(a_{10} = 89\\).",
            "89",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            13,
            "The sequence satisfies \\(a_n = 2a_{n-1} + 3a_{n-2}\\), \\(a_0 = 1, a_1 = 2\\). Find \\(a_5\\).",
            "\\(a_2 = 7, a_3 = 20, a_4 = 61, a_5 = 182\\).",
            "182",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            14,
            "How many sequences of 6 up-steps and 6 down-steps never drop below the start?",
            "Catalan \\(C_6 = 132\\).",
            "132",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            15,
            "How many full binary trees have 5 leaves?",
            "The number with \\(n\\) leaves is the Catalan number \\(C_{n-1}\\), so \\(C_4 = 14\\).",
            "14",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            16,
            "How many ways to tile a \\(1\\times7\\) board with tiles of sizes 1, 2, and 3?",
            "Tribonacci: \\(a_1=1, a_2=2, a_3=4, a_4=7, a_5=13, a_6=24, a_7=44\\).",
            "44",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            17,
            "The sequence satisfies \\(a_n = 3a_{n-1} - 2a_{n-2}\\), \\(a_0 = 0, a_1 = 1\\). Find \\(a_{10}\\).",
            "Characteristic \\((r-1)(r-2)\\): \\(a_n = 2^n - 1\\), so \\(a_{10} = 1023\\).",
            "1023",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            18,
            "How many ways can a convex hexagon be triangulated by noncrossing diagonals?",
            "\\(C_4 = 14\\) triangulations.",
            "14",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            19,
            "How many ways can a convex octagon be triangulated by noncrossing diagonals?",
            "\\(C_6 = 132\\) triangulations.",
            "132",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            20,
            "The sequence satisfies \\(a_n = 2a_{n-1} + n\\), \\(a_0 = 1\\). Find \\(a_5\\).",
            "\\(a_1 = 3, a_2 = 8, a_3 = 19, a_4 = 42, a_5 = 89\\).",
            "89",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            21,
            "How many ways to tile a \\(2 \\times 5\\) board with dominoes?",
            "Fibonacci: \\(a_5 = 8\\) (1,2,3,5,8).",
            "8",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            22,
            "The number of full binary trees with 6 leaves is the Catalan number \\(C_5\\). Compute it.",
            "\\(C_5 = \\frac{1}{6}\\binom{10}{5} = 42\\).",
            "42",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            23,
            "How many valid sequences of 4 left and 4 right parentheses are there?",
            "Catalan \\(C_4 = 14\\).",
            "14",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            24,
            "In how many ways can a convex hexagon be triangulated?",
            "Catalan \\(C_4 = 14\\).",
            "14",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ],
          [
            25,
            "How many lattice paths from (0,0) to (6,6) stay \\le the diagonal?",
            "Catalan \\(C_6 = 132\\).",
            "132",
            [],
            "comb6-practice",
            3,
            "Combinatorics"
          ]
        ]
      }
    ]
  }
];
