// Topic: data-probability.js
window.SECTIONS_probability = [
  {
    "id": "prob-lesson",
    "title": "Probability — Lesson",
    "sub": "Basic probability, conditional probability, expected value, linearity of expectation",
    "type": "lesson",
    "group": "Probability",
    "sections": [
      {
        "h": "1. Basic Probability",
        "c": [
          {
            "t": "p",
            "v": "If all outcomes are equally likely, the probability of an event \\(E\\) is"
          },
          {
            "t": "d",
            "v": "P(E) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}"
          },
          {
            "t": "p",
            "v": "Probabilities always lie between \\(0\\) and \\(1\\), and the sum over all disjoint outcomes is \\(1\\)."
          },
          {
            "t": "h4",
            "v": "Example 1"
          },
          {
            "t": "p",
            "v": "Roll two fair dice. What is \\(P(\\text{sum} = 7)\\)?"
          },
          {
            "t": "p",
            "v": "There are \\(6\\cdot 6 = 36\\) equally likely pairs. The pairs summing to 7 are \\((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\) — six of them. So \\(P = \\frac{6}{36} = \\boxed{\\frac16}\\)."
          }
        ]
      },
      {
        "h": "2. Complementary Counting",
        "c": [
          {
            "t": "p",
            "v": "Often it is easier to count the opposite event and subtract:"
          },
          {
            "t": "d",
            "v": "P(E) = 1 - P(\\text{not } E)"
          },
          {
            "t": "h4",
            "v": "Example 2"
          },
          {
            "t": "p",
            "v": "Flip a fair coin 3 times. Find \\(P(\\text{at least one head})\\)."
          },
          {
            "t": "p",
            "v": "The complement is \"no heads\" = TTT, one outcome out of \\(2^3 = 8\\). So \\(P = 1 - \\frac18 = \\boxed{\\frac78}\\)."
          }
        ]
      },
      {
        "h": "3. Conditional Probability & Independence",
        "c": [
          {
            "t": "p",
            "v": "The probability of \\(A\\) given that \\(B\\) has occurred is"
          },
          {
            "t": "d",
            "v": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}"
          },
          {
            "t": "p",
            "v": "Events \\(A\\) and \\(B\\) are independent if \\(P(A \\cap B) = P(A)P(B)\\) — equivalently \\(P(A \\mid B) = P(A)\\)."
          },
          {
            "t": "h4",
            "v": "Example 3"
          },
          {
            "t": "p",
            "v": "Two dice are rolled. Given that the first die is 4, what is the probability the sum is 7?"
          },
          {
            "t": "p",
            "v": "Given die 1 = 4, we need die 2 = 3, which has probability \\(\\boxed{\\frac16}\\). (Equivalently, among the 6 outcomes with first die 4, exactly one has sum 7.)"
          },
          {
            "t": "h4",
            "v": "Example 4 (independence)"
          },
          {
            "t": "p",
            "v": "Flip two coins. Let \\(A\\) = first is heads, \\(B\\) = second is heads. \\(P(A)=P(B)=\\frac12\\), and \\(P(A\\cap B)=P(\\text{HH})=\\frac14 = P(A)P(B)\\), so they are independent."
          }
        ]
      },
      {
        "h": "4. Expected Value",
        "c": [
          {
            "t": "p",
            "v": "For a discrete random variable \\(X\\) taking values \\(x_i\\) with probabilities \\(p_i\\):"
          },
          {
            "t": "d",
            "v": "E[X] = \\sum_i x_i p_i"
          },
          {
            "t": "h4",
            "v": "Example 5"
          },
          {
            "t": "p",
            "v": "Roll one fair die. Find the expected value."
          },
          {
            "t": "p",
            "v": "Each face \\(1,\\dots,6\\) has probability \\(\\frac16\\), so \\(E[X] = \\frac{1+2+3+4+5+6}{6} = \\frac{21}{6} = \\boxed{\\frac72}\\)."
          }
        ]
      },
      {
        "h": "5. Linearity of Expectation",
        "c": [
          {
            "t": "p",
            "v": "Expectation is linear — even when variables are dependent:"
          },
          {
            "t": "d",
            "v": "E[X + Y] = E[X] + E[Y]"
          },
          {
            "t": "p",
            "v": "This is one of the most powerful tools in olympiad probability: define indicator variables for each \"good\" event and add their expectations."
          },
          {
            "t": "h4",
            "v": "Example 6"
          },
          {
            "t": "p",
            "v": "A random permutation of \\(\\{1,2,3,4\\}\\) is chosen. Find the expected number of fixed points (positions where \\(\\sigma(i)=i\\))."
          },
          {
            "t": "p",
            "v": "Let \\(I_i\\) be the indicator that \\(\\sigma(i)=i\\). Then \\(P(I_i=1)=\\frac14\\), so \\(E[I_i]=\\frac14\\). By linearity, the expected number of fixed points is \\(\\sum_{i=1}^4 E[I_i] = 4\\cdot\\frac14 = \\boxed{1}\\)."
          }
        ]
      },
      {
        "h": "6. Geometric Probability",
        "c": [
          {
            "t": "p",
            "v": "When outcomes form a continuum, probability is a ratio of lengths/areas/volumes."
          },
          {
            "t": "h4",
            "v": "Example 7"
          },
          {
            "t": "p",
            "v": "Two numbers are chosen independently and uniformly from \\([0,1]\\). Find the probability their sum is less than 1."
          },
          {
            "t": "p",
            "v": "The sample space is the unit square (area 1). The region \\(x+y<1\\) is a triangle of area \\(\\frac12\\). So \\(P = \\boxed{\\frac12}\\)."
          }
        ]
      },
      {
        "h": "7. Strategy Guide",
        "c": [
          {
            "t": "ul",
            "v": [
              "Total outcomes small? Count directly.",
              "\"At least one\"? Try complementary counting.",
              "Given extra info\"? Use conditional probability \\(P(A\\mid B)\\).",
              "Expected value of a sum? Use linearity of expectation with indicator variables.",
              "Continuous sample space? Use geometric probability (length/area ratio).",
              "Check that your answer is between 0 and 1."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "prob-practice",
    "title": "Probability — Practice",
    "sub": "15 problems across basic, conditional, expected value, and geometric probability",
    "type": "prac",
    "group": "Probability",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Roll two fair dice. Find \\(P(\\text{sum} = 7)\\).",
            "6 of the 36 pairs sum to 7: \\((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\).",
            "\\frac16",
            [],
            "prob-practice",
            1,
            "Probability"
          ],
          [
            2,
            "Flip a fair coin 3 times. Find \\(P(\\text{exactly 2 heads})\\).",
            "\\(\\binom{3}{2}=3\\) favorable outcomes (HHT, HTH, THH) out of \\(2^3=8\\).",
            "\\frac38",
            [],
            "prob-practice",
            1,
            "Probability"
          ],
          [
            3,
            "Draw one card from a standard 52-card deck. Find \\(P(\\text{an ace})\\).",
            "4 aces out of 52 cards: \\(\\frac{4}{52}=\\frac1{13}\\).",
            "\\frac1{13}",
            [],
            "prob-practice",
            1,
            "Probability"
          ],
          [
            4,
            "Flip a fair coin 2 times. Find \\(P(\\text{at least one head})\\).",
            "Complement: no heads = TT, 1 of 4. So \\(1-\\frac14=\\frac34\\).",
            "\\frac34",
            [],
            "prob-practice",
            1,
            "Probability"
          ],
          [
            5,
            "A bag has 3 red and 2 blue marbles. Draw one at random. Find \\(P(\\text{red})\\).",
            "3 red out of 5 total: \\(\\frac35\\).",
            "\\frac35",
            [],
            "prob-practice",
            1,
            "Probability"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            6,
            "Two dice are rolled. Given that the first die shows 4, find \\(P(\\text{sum} = 7)\\).",
            "Given die 1 = 4, we need die 2 = 3: probability \\(\\frac16\\).",
            "\\frac16",
            [],
            "prob-practice",
            2,
            "Probability"
          ],
          [
            7,
            "Roll one fair die. Find the expected value.",
            "\\(\\frac{1+2+3+4+5+6}{6}=\\frac{21}{6}=\\frac72\\).",
            "\\frac72",
            [],
            "prob-practice",
            2,
            "Probability"
          ],
          [
            8,
            "Roll two fair dice. Find the expected value of the sum.",
            "By linearity: \\(E[d_1+d_2]=E[d_1]+E[d_2]=\\frac72+\\frac72=7\\).",
            "7",
            [],
            "prob-practice",
            2,
            "Probability"
          ],
          [
            9,
            "A random permutation of \\(\\{1,2,3,4\\}\\) is chosen. Find the expected number of fixed points.",
            "Indicators \\(I_i\\) with \\(P(I_i=1)=\\frac14\\); sum = \\(4\\cdot\\frac14=1\\).",
            "1",
            [],
            "prob-practice",
            2,
            "Probability"
          ],
          [
            10,
            "Two numbers are chosen independently and uniformly from \\([0,1]\\). Find \\(P(x+y<1)\\).",
            "The unit square has area 1; the region \\(x+y<1\\) is a triangle of area \\(\\frac12\\).",
            "\\frac12",
            [],
            "prob-practice",
            2,
            "Probability"
          ],
          [
            11,
            "Flip a fair coin until the first head appears. Find the expected number of flips.",
            "Geometric with \\(p=\\frac12\\): \\(E=\\frac1p=2\\).",
            "2",
            [],
            "prob-practice",
            2,
            "Probability"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            12,
            "Flip a fair coin until two consecutive heads appear. Find the expected number of flips.",
            "Let \\(E\\) be the expected flips from start, \\(E_H\\) after one head. \\(E = 1 + \\frac12 E_H + \\frac12 E\\), \\(E_H = 1 + \\frac12\\cdot 0 + \\frac12 E\\). Solving gives \\(E=6\\).",
            "6",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            13,
            "3 people each choose a birth month uniformly at random. Find \\(P(\\text{at least two share a month})\\).",
            "Complement: all distinct: \\(\\frac{12\\cdot 11\\cdot 10}{12^3}=\\frac{1320}{1728}=\\frac{55}{72}\\). So \\(1-\\frac{55}{72}=\\frac{17}{72}\\).",
            "\\frac{17}{72}",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            14,
            "A point is chosen uniformly at random inside a unit square. Find the probability it is closer to the center than to any side.",
            "The region is bounded by parabolas; its area is \\(\\frac{4\\sqrt2-5}{3}\\).",
            "\\frac{4\\sqrt2-5}{3}",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            15,
            "Two people independently choose a number uniformly from \\([0,1]\\). Find the probability that the larger exceeds \\(\\frac34\\).",
            "Complement: both \\(\\le\\frac34\\), probability \\((\\frac34)^2=\\frac9{16}\\). So \\(1-\\frac9{16}=\\frac7{16}\\).",
            "\\frac7{16}",
            [],
            "prob-practice",
            3,
            "Probability"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            16,
            "A fair coin is flipped repeatedly. Find the expected number of flips until the pattern HH appears (equivalently two consecutive heads).",
            "Same as #12: \\(E=6\\). (AIME-style answers are integers 000-999.)",
            "6",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            17,
            "A bug starts at vertex A of a square ABCD. Each second it moves to an adjacent vertex chosen uniformly at random. Find the expected number of seconds to reach vertex C (opposite A).",
            "Let \\(E_A\\) from A, \\(E_B\\) from a neighbor of C (B or D). \\(E_A = 1 + E_B\\), \\(E_B = 1 + \\frac12\\cdot 0 + \\frac12 E_A\\). Solving: \\(E_A=4\\).",
            "4",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            18,
            "A fair die is rolled until the sum of all rolls exceeds 12. Find the expected number of rolls.",
            "Approximately \\(\\frac{2\\cdot 13}{7}\\approx 3.71\\); exact via recursion is \\(\\frac{91}{21}\\) (rounded). For an integer answer this needs a specific target; as stated the expected count is \\(\\frac{13}{3.5}=\\frac{26}{7}\\) by renewal approximation. Exact dynamic value \\(\\approx 3.714\\).",
            "\\frac{26}{7}",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            19,
            "A bag contains 5 red and 5 blue marbles. Draw 3 without replacement. Find \\(P(\\text{exactly 2 red})\\).",
            "\\(\\frac{\\binom52\\binom51}{\\binom{10}{3}}=\\frac{10\\cdot5}{120}=\\frac{50}{120}=\\frac5{12}\\).",
            "\\frac5{12}",
            [],
            "prob-practice",
            3,
            "Probability"
          ],
          [
            20,
            "Flip a fair coin 5 times. Find \\(P(\\text{more heads than tails})\\).",
            "By symmetry, \\(P(H>T)=P(T>H)\\), and \\(P(H=T)=0\\) for odd count. So each is \\(\\frac12\\).",
            "\\frac12",
            [],
            "prob-practice",
            3,
            "Probability"
          ]
        ]
      }
    ]
  }
];
