// Topic: data-geometry.js
window.SECTIONS_geometry = [
  {
    "id": "geo",
    "title": "Geometry",
    "sub": "All Geometry practice sets",
    "type": "hub",
    "group": "Geometry Hub",
    "hub": [
      "geo1-practice",
      "geo2-practice",
      "geo3-practice",
      "geo4-practice",
      "geo5-practice",
      "geo6-prac",
      "geo7-prac",
      "geo8-prac",
      "geo9-prac",
      "coord-practice",
      "lemma-practice",
      "geo3d-practice",
      "geometry-level-1",
      "geometry-level-2",
      "geometry-level-3",
      "geometry-level-4",
      "geometry-level-5"
    ]
  },
  {
    "id": "geo1-lesson",
    "title": "Similar Triangles — Lesson",
    "sub": "AA/SAS/SSS similarity, angle bisector theorem, area ratios",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Similarity Criteria",
        "c": [
          {
            "t": "p",
            "v": "Triangles are <b>similar</b> if corresponding angles are equal. Criteria: <b>AA</b> (two angles equal), <b>SAS</b> (two proportional sides, included angle equal), <b>SSS</b> (all three sides proportional). The ratio of areas of similar triangles is the square of the side ratio."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Triangle \\(ABC\\) has \\(AB = 6, BC = 8, AC = 10\\). A similar triangle \\(DEF\\) has longest side 15. Find \\(DE\\) and \\(EF\\).<br><br>Scale factor \\(= 15/10 = 3/2\\). \\(DE = 6 \\cdot \\frac32 = 9\\), \\(EF = 8 \\cdot \\frac32 = 12\\)."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Two similar triangles have side ratio \\(2 : 3\\). The smaller has area 20. Find the larger's area.<br><br>Area scales by \\(9/4\\): \\(20 \\cdot \\frac94 = 45\\)."
          }
        ]
      },
      {
        "h": "2. Angle Bisector Theorem",
        "c": [
          {
            "t": "p",
            "v": "In \\(\\triangle ABC\\), if \\(AD\\) bisects \\(\\angle A\\) and meets \\(BC\\) at \\(D\\), then:"
          },
          {
            "t": "d",
            "v": "\\frac{BD}{DC} = \\frac{AB}{AC}"
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "In \\(\\triangle ABC\\), \\(AB = 10, AC = 15, BC = 20\\). The angle bisector from \\(A\\) meets \\(BC\\) at \\(D\\). Find \\(BD\\).<br><br>\\(\\frac{BD}{DC} = \\frac{10}{15} = \\frac23\\). So \\(BD = \\frac{2}{5} \\cdot 20 = 8\\)."
          }
        ]
      },
      {
        "h": "3. Nested and Overlapping Triangles",
        "c": [
          {
            "t": "p",
            "v": "When a line is drawn parallel to one side of a triangle, the small triangle at the top is similar to the whole (basic proportionality / intercept theorem). Overlapping triangles sharing an angle are a frequent source of similarity."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with \\(D\\) on \\(AB\\), \\(E\\) on \\(AC\\), \\(AD = 2, DB = 3\\). Find \\(AE : EC\\).<br><br>\\(\\triangle ADE \\sim \\triangle ABC\\) with ratio \\(2 : 5\\). So \\(AE : AC = 2 : 5\\), giving \\(AE : EC = 2 : 3\\)."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Right triangle with altitude to the hypotenuse: \\(\\triangle ABC\\) right at \\(A\\), altitude \\(AD\\). Show \\(\\triangle ABD \\sim \\triangle CAD \\sim \\triangle CBA\\).<br><br>All three share the acute angles; the altitude creates two smaller right triangles similar to the original and each other. Consequently \\(AD^2 = BD \\cdot DC\\)."
          }
        ]
      },
      {
        "h": "4. Area Ratios",
        "c": [
          {
            "t": "p",
            "v": "Triangles with the same base have area proportional to height; sharing a vertex and lying on the same line, areas are proportional to the base lengths. This gives quick ratio chains."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "\\(D\\) divides \\(BC\\) in ratio \\(BD : DC = 2 : 3\\). Find the ratio \\([ABD] : [ADC]\\).<br><br>Same altitude from \\(A\\), so area ratio equals base ratio \\(2 : 3\\)."
          },
          {
            "t": "ex",
            "title": "Example 7",
            "v": "Medians split a triangle into 6 equal-area triangles. If \\([ABC] = 30\\), find \\([BGM]\\) where \\(G\\) is centroid, \\(M\\) midpoint of \\(BC\\).<br><br>Each of the 6 small triangles has area \\(30/6 = 5\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "geo1-practice",
    "title": "Similar Triangles — Practice",
    "sub": "12 similarity, angle bisector, and area ratio problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Level 1: Basic Similarity",
        "probs": [
          [
            1,
            "Triangles \\(ABC\\) and \\(DEF\\) are similar with \\(AB = 4, DE = 6\\). If \\(AC = 8\\), find \\(DF\\).",
            "Scale factor \\(6/4 = 3/2\\). \\(DF = 8 \\cdot \\frac32 = 12\\).",
            "12",
            [],
            "geo1-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Similar triangles have side ratio \\(1 : 3\\). The smaller has area 5. Find the larger area.",
            "\\(5 \\cdot 9 = 45\\).",
            "45",
            [],
            "geo1-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "A triangle has sides \\(3, 4, 5\\). The larger similar triangle has perimeter 60. Find its scale factor from the small one.",
            "Small perimeter 12. Scale \\(60/12 = 5\\).",
            "5",
            [],
            "geo1-practice",
            1,
            "Geometry"
          ],
          [
            4,
            "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\), \\(AD = 1, DB = 2\\). Find \\([ADE] : [ABC]\\).",
            "Similar with ratio \\(1 : 3\\), areas \\(1 : 9\\).",
            "1:9",
            [],
            "geo1-practice",
            1,
            "Geometry"
          ],
          [
            5,
            "Two right triangles both have a \\(30^\\circ\\) angle. What similarity criterion guarantees they are similar?",
            "AA (both have \\(90^\\circ\\) and \\(30^\\circ\\)).",
            "AA",
            [],
            "geo1-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 2: Angle Bisector Theorem",
        "probs": [
          [
            6,
            "In \\(\\triangle ABC\\), \\(AB = 6, AC = 9, BC = 15\\). Angle bisector from \\(A\\) meets \\(BC\\) at \\(D\\). Find \\(BD\\).",
            "\\(BD : DC = 6 : 9 = 2 : 3\\). \\(BD = \\frac25 \\cdot 15 = 6\\).",
            "6",
            [],
            "geo1-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "In \\(\\triangle ABC\\), angle bisector from \\(A\\) hits \\(BC\\) at \\(D\\) with \\(BD = 4, DC = 6\\). If \\(AB = 8\\), find \\(AC\\).",
            "\\(\\frac48 = \\frac{4}{AC}\\)? Use \\(BD/DC = AB/AC\\): \\(4/6 = 8/AC \\Rightarrow AC = 12\\).",
            "12",
            [],
            "geo1-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "Triangle has \\(AB = 12, AC = 20\\), angle bisector from A to BC, \\(BC = 32\\). Find \\(DC\\).",
            "\\(BD/DC = 12/20 = 3/5\\). \\(DC = \\frac{5}{8} \\cdot 32 = 20\\).",
            "20",
            [],
            "geo1-practice",
            2,
            "Geometry"
          ],
          [
            9,
            "In a \\(3-4-5\\) right triangle, the right angle bisector meets the hypotenuse at \\(D\\). Find \\(BD\\) where \\(B\\) is the vertex of the shorter leg.",
            "\\(AB = 3, AC = 4, BC = 5\\). \\(BD/DC = 3/4\\), \\(BD = \\frac37 \\cdot 5 = \\frac{15}{7}\\).",
            "15/7",
            [],
            "geo1-practice",
            2,
            "Geometry"
          ],
          [
            10,
            "The angle bisector of \\(\\angle A\\) in \\(\\triangle ABC\\) gives \\(BD = 2, DC = 3\\). Find \\(AB : AC\\).",
            "\\(AB : AC = BD : DC = 2 : 3\\).",
            "2:3",
            [],
            "geo1-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 3: Area Ratios & Challenge",
        "probs": [
          [
            11,
            "\\(D\\) is the midpoint of \\(BC\\). If \\([ABC] = 40\\), find \\([ABD]\\).",
            "\\([ABD] = 20\\) (half).",
            "20",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "The centroid divides each median in ratio \\(2 : 1\\). If \\([ABC] = 60\\), find the area of the triangle formed by the three medians' segments — specifically \\([BGC]\\) where \\(G\\) is the centroid.",
            "\\([BGC] = \\frac13[ABC] = 20\\).",
            "20",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            13,
            "In \\(\\triangle ABC\\), \\(D \\in AB\\) with \\(AD:DB = 2:1\\) and \\(E \\in AC\\) with \\(AE:EC = 3:1\\). If \\(BE\\) and \\(CD\\) meet at \\(X\\) and \\(AX\\) meets \\(BC\\) at \\(F\\), find \\(BF/FC\\).",
            "Mass points: masses \\(m(A)=1, m(B)=2, m(C)=3\\). Then \\(BF:FC = m(C):m(B) = 3:2\\).",
            "3/2",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "A line parallel to \\(BC\\) meets \\(AB\\) at \\(D\\) and \\(AC\\) at \\(E\\), with \\(AD:DB = 1:2\\). What fraction of the area of \\(\\triangle ABC\\) is \\(\\triangle ADE\\)?",
            "\\(AD/AB = 1/3\\), and similar triangles scale area by the square: \\(1/9\\).",
            "1/9",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "A 6-foot-tall person casts an 8-foot shadow while a building casts a 60-foot shadow at the same time. How tall is the building?",
            "Similar triangles: \\(h/60 = 6/8\\), so \\(h = 45\\).",
            "45",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "Right triangle \\(ABC\\) has legs \\(AB = 6\\), \\(BC = 8\\) and right angle at \\(B\\). The altitude from \\(B\\) to \\(AC\\) has length \\(h\\). Find \\(h\\).",
            "Hypotenuse is 10 and area is \\(24 = \\tfrac12 \\cdot 10h\\), so \\(h = 24/5\\).",
            "24/5",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "Triangle \\(T\\) is similar to a \\(3:4:5\\) triangle and has perimeter 60. Find its longest side.",
            "Longest side is \\(\\tfrac{5}{12} \\cdot 60 = 25\\).",
            "25",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "In \\(\\triangle ABC\\), cevians divide the sides with \\(AD:DB = BF:FC = CE:EA = 2:1\\). Find the ratio of the area of the central triangle they bound to the area of \\(ABC\\).",
            "Routh's theorem with \\(x = y = z = 2\\): \\(\\dfrac{(8-1)^2}{(4+2+1)^3} = \\dfrac{49}{343} = \\dfrac17\\).",
            "1/7",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "In trapezoid \\(ABCD\\) with \\(AB \\parallel CD\\), \\(AB = 5\\), \\(CD = 8\\), and diagonals meet at \\(X\\). Find \\(AX/AC\\).",
            "The diagonals cut proportionally: \\(AX/XC = AB/CD = 5/8\\), so \\(AX/AC = 5/13\\).",
            "5/13",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "A right triangle has legs 9 and 12. The altitude to the hypotenuse divides it into two segments; find the longer segment.",
            "Hypotenuse is 15. The segments are \\(9^2/15 = 27/5\\) and \\(12^2/15 = 48/5\\); the longer is \\(48/5\\).",
            "48/5",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            21,
            "In \\(\\triangle ABC\\), the angle bisector of \\(\\angle A\\) meets \\(BC\\) at \\(D\\). If \\(AB = 6\\), \\(AC = 8\\), and \\(BD = 3\\), find \\(BC\\).",
            "Angle bisector theorem: \\(BD/DC = 6/8 = 3/4\\), so \\(DC = 4\\) and \\(BC = 7\\).",
            "7",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            22,
            "A square of side 2 sits inside \\(\\triangle ABC\\) with one side on \\(BC\\) and its top two vertices on \\(AB, AC\\). The altitude from \\(A\\) to \\(BC\\) is 6. Find \\(BC\\).",
            "The small triangle above the square is similar to \\(ABC\\) with height ratio \\(4/6 = 2/3\\), so its base \\(2\\) satisfies \\(2/BC = 2/3\\), giving \\(BC = 3\\).",
            "3",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            23,
            "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with \\(AD=2, DB=3\\). If \\([ADE]=8\\), find \\([ABC]\\).",
            "Similar with ratio \\(2:5\\), areas \\(4:25\\), so \\([ABC] = 8\\cdot\\frac{25}{4} = 50\\).",
            "50",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            24,
            "A right triangle has legs 6 and 8. Find the altitude to the hypotenuse.",
            "Hypotenuse 10; altitude \\(= \\frac{6\\cdot8}{10} = \\frac{24}{5}\\).",
            "24/5",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            25,
            "In \\(\\triangle ABC\\), the angle bisector from \\(A\\) meets \\(BC\\) at \\(D\\) with \\(AB=5, AC=7, BC=9\\). Find \\(BD\\).",
            "\\frac{BD}{DC} = \\frac{5}{7}, BD+DC=9, so BD = \\frac{5}{12}\\cdot9 = \\frac{15}{4}.",
            "15/4",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            26,
            "Two similar triangles have side lengths 3,4,5 and 6,8,10. The smaller has area 6. Find the larger area.",
            "Scale factor 2, areas scale by 4: \\(6\\cdot4=24\\).",
            "24",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            27,
            "A 6-foot person casts a 4-foot shadow; a building casts a 30-foot shadow at the same time. Find its height.",
            "Similar triangles: height \\(= 6\\cdot\\frac{30}{4} = 45\\).",
            "45",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            28,
            "In \\(\\triangle ABC\\), \\(DE\\parallel BC\\) with \\(AD=2, DB=3\\). If \\([ADE]=8\\), find \\([ABC]\\).",
            "Similar with ratio 2:5; areas 4:25, so \\([ABC]=50\\).",
            "50",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            29,
            "A right triangle has legs 6 and 8. Find the altitude to the hypotenuse.",
            "\\(\\frac{6\\cdot8}{10} = \\frac{24}{5}\\).",
            "24/5",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            30,
            "The angle bisector from \\(A\\) meets \\(BC\\) at \\(D\\) with \\(AB=5, AC=7, BC=9\\). Find \\(BD\\).",
            "\\(BD = \\frac{5}{12}\\cdot9 = \\frac{15}{4}\\).",
            "15/4",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            31,
            "Similar triangles have sides 3,4,5 and 6,8,10. Smaller area 6; find larger.",
            "Scale 2, areas x4: 24.",
            "24",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ],
          [
            32,
            "A 6-ft person casts a 4-ft shadow; a building casts 30 ft. Find its height.",
            "\\(6\\cdot30/4 = 45\\).",
            "45",
            [],
            "geo1-practice",
            3,
            "Geometry"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo2-lesson",
    "title": "Cyclic Quadrilaterals — Lesson",
    "sub": "Ptolemy, opposite angles, Brahmagupta, power of a point preview",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Definition and Opposite Angles",
        "c": [
          {
            "t": "p",
            "v": "A quadrilateral is <b>cyclic</b> if it can be inscribed in a circle. A quadrilateral is cyclic iff opposite angles are supplementary, or iff an inscribed angle subtends a side correctly. \\(ABCD\\) cyclic \\(\\Leftrightarrow \\angle A + \\angle C = 180^\\circ\\)."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "In cyclic quadrilateral \\(ABCD\\), \\(\\angle A = 110^\\circ\\). Find \\(\\angle C\\).<br><br>\\(\\angle C = 180 - 110 = 70^\\circ\\)."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Show \\(ABCD\\) with \\(\\angle ABD = \\angle ACD\\) is cyclic.<br><br>Equal angles subtend the same chord \\(AD\\) — the converse of the inscribed angle theorem gives concyclicity."
          }
        ]
      },
      {
        "h": "2. Ptolemy's Theorem",
        "c": [
          {
            "t": "p",
            "v": "For cyclic \\(ABCD\\) with diagonals \\(AC, BD\\) and sides as usual:"
          },
          {
            "t": "d",
            "v": "AC \\cdot BD = AB \\cdot CD + BC \\cdot AD"
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Rectangle with sides 3 and 4 is cyclic. Use Ptolemy to verify its diagonal.—diagonals both 5, so \\(AC \\cdot BD = 25 = 3 \\cdot 3 + 4 \\cdot 4 = 25\\). Wait, sides \\(AB = 3, BC = 4, CD = 3, DA = 4\\): \\(25 = 9 + 16\\). Correct."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Cyclic \\(ABCD\\) has \\(AB = 2, BC = 3, CD = 4, DA = 5\\). Find \\(AC \\cdot BD\\).<br><br>By Ptolemy: \\(AC \\cdot BD = 2 \\cdot 4 + 3 \\cdot 5 = 8 + 15 = 23\\)."
          }
        ]
      },
      {
        "h": "3. Brahmagupta's Formula",
        "c": [
          {
            "t": "p",
            "v": "For a cyclic quadrilateral with sides \\(a, b, c, d\\) and semiperimeter \\(s = \\frac{a+b+c+d}{2}\\), the area is:"
          },
          {
            "t": "d",
            "v": "K = \\sqrt{(s-a)(s-b)(s-c)(s-d)}"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Find the area of cyclic quadrilateral with sides \\(2, 3, 4, 5\\).<br><br>\\(s = 7\\). Area \\(= \\sqrt{(5)(4)(3)(2)} = \\sqrt{120} = 2\\sqrt{30}\\)."
          }
        ]
      },
      {
        "h": "4. Power of a Point (Preview)",
        "c": [
          {
            "t": "p",
            "v": "For a point \\(P\\) and chords \\(AB, CD\\) through \\(P\\) in a circle, \\(PA \\cdot PB = PC \\cdot PD\\). This is the <b>power of the point</b> and is the subject of the next lesson."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "In cyclic quadrilateral \\(ABCD\\), diagonals meet at \\(P\\), with \\(PA = 4, PB = 6, PC = 8\\). Find \\(PD\\).<br><br>\\(PA \\cdot PB = PC \\cdot PD \\Rightarrow 24 = 8 \\cdot PD \\Rightarrow PD = 3\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "geo2-practice",
    "title": "Cyclic Quadrilaterals — Practice",
    "sub": "12 cyclic quadrilateral problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Level 1: Angles & Concyclicity",
        "probs": [
          [
            1,
            "In cyclic \\(ABCD\\), \\(\\angle B = 70^\\circ\\). Find \\(\\angle D\\).",
            "\\(\\angle D = 110^\\circ\\).",
            "110",
            [],
            "geo2-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Cyclic \\(ABCD\\) has \\(\\angle A = 2x\\), \\(\\angle C = x + 60\\). Find \\(x\\).",
            "\\(2x + x + 60 = 180 \\Rightarrow x = 40\\).",
            "40",
            [],
            "geo2-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "In cyclic \\(ABCD\\), \\(\\angle A = 80^\\circ\\). Find \\(\\angle C\\).",
            "\\(100^\\circ\\).",
            "100",
            [],
            "geo2-practice",
            1,
            "Geometry"
          ],
          [
            4,
            "Four points lie on a circle in order \\(A, B, C, D\\) with \\(\\angle ABC = 95^\\circ\\). Find \\(\\angle ADC\\).",
            "Opposite angles: \\(85^\\circ\\).",
            "85",
            [],
            "geo2-practice",
            1,
            "Geometry"
          ],
          [
            5,
            "If \\(\\angle ABC = \\angle ADC\\), what must be true of \\(A, B, C, D\\)?",
            "They are cyclic (equal angles subtend chord \\(AC\\)).",
            "cyclic|concyclic",
            [],
            "geo2-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 2: Ptolemy",
        "probs": [
          [
            6,
            "Cyclic quadrilateral with sides \\(3, 4, 3, 4\\) (a rectangle). Find the product of its diagonals.",
            "Diagonals are 5 and 5, product 25.",
            "25",
            [],
            "geo2-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "Cyclic \\(ABCD\\): \\(AB = 1, BC = 2, CD = 3, DA = 4\\). Find \\(AC \\cdot BD\\).",
            "\\(1 \\cdot 3 + 2 \\cdot 4 = 11\\).",
            "11",
            [],
            "geo2-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "Cyclic \\(ABCD\\): \\(AB = 5, BC = 5, CD = 5, DA = 5\\) (a square inscribed). Find \\(AC \\cdot BD\\).",
            "Square side 5: diagonals \\(5\\sqrt2\\). Product \\(50\\).",
            "50",
            [],
            "geo2-practice",
            2,
            "Geometry"
          ],
          [
            9,
            "Cyclic \\(ABCD\\) with \\(AC = 8, BD = 6\\), \\(AB = 4, BC = 5\\). Find \\(AD \\cdot CD\\) given \\(AD + CD\\)? Use \\(AD \\cdot CD + AB \\cdot BC = AC \\cdot BD\\).",
            "\\(AD \\cdot CD = 48 - 20 = 28\\).",
            "28",
            [],
            "geo2-practice",
            2,
            "Geometry"
          ],
          [
            10,
            "In cyclic quadrilateral, diagonals \\(AC \\cdot BD = 30\\) and \\(AB \\cdot CD = 12\\). Find \\(BC \\cdot AD\\).",
            "\\(BC \\cdot AD = 30 - 12 = 18\\).",
            "18",
            [],
            "geo2-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 3: Brahmagupta & Mixed",
        "probs": [
          [
            11,
            "Find the area of a cyclic quadrilateral with sides \\(1, 2, 3, 4\\).",
            "\\(s = 5\\). Area \\(= \\sqrt{4 \\cdot 3 \\cdot 2 \\cdot 1} = \\sqrt{24} = 2\\sqrt6\\).",
            "2sqrt6|2√6",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "A cyclic quadrilateral is a square with side \\(4\\). Find its area by Brahmagupta and directly.",
            "Direct: 16. Brahmagupta: \\(s = 8\\), \\(\\sqrt{4^4} = 16\\).",
            "16",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            23,
            "A cyclic quadrilateral has sides 3, 4, 5, 6. Find its maximum area.",
            "Brahmagupta: \\(s = 9\\), area \\(= \\sqrt{6\\cdot5\\cdot4\\cdot3} = \\sqrt{360} = 6\\sqrt{10}\\).",
            "6sqrt10|6√10|6*sqrt10",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            24,
            "A cyclic quadrilateral has perpendicular diagonals of lengths 12 and 5. Find its area.",
            "\\(\\frac12 \\cdot 12 \\cdot 5 = 30\\).",
            "30",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            25,
            "Chords \\(AC\\) and \\(BD\\) of a circle meet at \\(E\\) with \\(AE = 4, CE = 9, BE = 6\\). Find \\(DE\\).",
            "Intersecting chords: \\(AE\\cdot CE = BE\\cdot DE\\), so \\(4\\cdot9 = 6\\cdot DE\\), \\(DE = 6\\).",
            "6",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            26,
            "A chord of length 8 subtends a central angle of \\(60^\\circ\\). Find the radius.",
            "Chord \\(= 2R\\sin(30^\\circ) = R = 8\\).",
            "8",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            27,
            "A cyclic quadrilateral is a rhombus of side 2. Find its area.",
            "A cyclic rhombus is a square: area \\(2^2 = 4\\).",
            "4",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            28,
            "Cyclic \\(ABCD\\) has sides 2, 3, 4, 5. Find \\(AC\\cdot BD\\).",
            "Ptolemy: \\(2\\cdot4 + 3\\cdot5 = 8 + 15 = 23\\).",
            "23",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            29,
            "Cyclic \\(ABCD\\) has \\(\\angle A = 3x\\) and \\(\\angle C = x + 20^\\circ\\). Find \\(x\\).",
            "Opposite angles supplementary: \\(4x + 20 = 180\\), \\(x = 40\\).",
            "40",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            30,
            "A circle of radius 5 has a chord of length 6. Find the distance from the center to the chord.",
            "\\(d^2 + 3^2 = 5^2\\), so \\(d = 4\\).",
            "4",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            31,
            "In a cyclic quadrilateral, \\(\\angle A=3x\\) and \\(\\angle C=x+20\\). Find \\(x\\).",
            "Opposite angles sum to 180: \\(4x+20=180\\), \\(x=40\\).",
            "40",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            32,
            "Cyclic \\(ABCD\\) has sides 3,4,5,6. Find its area (Brahmagupta).",
            "\\s = 9, area = \\sqrt{(9-3)(9-4)(9-5)(9-6)} = 6\\sqrt{10}.",
            "6sqrt10|6√10|6*sqrt10",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "Cyclic quadrilateral with perpendicular diagonals 12 and 5: find its area.",
            "\\(\\frac12\\cdot12\\cdot5 = 30\\).",
            "30",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "A cyclic quadrilateral has sides 2,2,2,2. Find its area.",
            "Cyclic rhombus is a square: 4.",
            "4",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "In a circle, chords \\(AC\\) and \\(BD\\) meet at \\(E\\) with \\(AE=4, CE=9, BE=6\\). Find \\(DE\\).",
            "\\(4\\cdot9 = 6\\cdot DE\\), so \\(DE=6\\).",
            "6",
            [],
            "geo2-practice",
            3,
            "Geometry"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo3-lesson",
    "title": "Power of a Point — Lesson",
    "sub": "Tangent-secant, two secants, intersecting chords, radical center",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. The Power of a Point",
        "c": [
          {
            "t": "p",
            "v": "For a point \\(P\\) and a circle, fix a line through \\(P\\) hitting the circle at \\(A, B\\). The product \\(PA \\cdot PB\\) is constant, independent of the line. It is the <b>power</b> of \\(P\\): positive outside, negative inside, zero on the circle."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "\\(P\\) outside a circle; a secant through \\(P\\) hits the circle at \\(A, B\\) with \\(PA = 3, PB = 8\\). Another secant hits at \\(C, D\\) with \\(PC = 4\\). Find \\(PD\\).<br><br>\\(3 \\cdot 8 = 4 \\cdot PD \\Rightarrow PD = 6\\)."
          }
        ]
      },
      {
        "h": "2. Tangent-Secant Theorem",
        "c": [
          {
            "t": "p",
            "v": "If \\(PT\\) is a tangent from \\(P\\) and \\(PAB\\) a secant, then \\(PT^2 = PA \\cdot PB\\). This is the power when the two intersection points 'coincide' at the tangent point."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "From point \\(P\\), tangent length \\(PT = 6\\) and secant with \\(PA = 4\\). Find \\(PB\\).<br><br>\\(36 = 4 \\cdot PB \\Rightarrow PB = 9\\)."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Two tangents from \\(P\\) to a circle touch at \\(T_1, T_2\\). Show \\(PT_1 = PT_2\\).<br><br>Both equal \\(\\sqrt{\\text{power}(P)}\\) from \\(PT^2 = \\text{power}\\), so equal."
          }
        ]
      },
      {
        "h": "3. Intersecting Chords Theorem",
        "c": [
          {
            "t": "p",
            "v": "If chords \\(AB\\) and \\(CD\\) intersect inside at \\(P\\), then \\(PA \\cdot PB = PC \\cdot PD\\). (Here the power is negative; lengths are measured along chords.)"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Chords \\(AB\\) and \\(CD\\) intersect at \\(P\\) with \\(PA = 2, PB = 6, PC = 3\\). Find \\(PD\\).<br><br>\\(12 = 3 \\cdot PD \\Rightarrow PD = 4\\)."
          }
        ]
      },
      {
        "h": "4. Radical Center",
        "c": [
          {
            "t": "p",
            "v": "The <b>radical axis</b> of two circles is the set of points with equal power to both circles (a line). The three radical axes of three circles concur at the <b>radical center</b>."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Given three circles, why do the three radical axes meet at one point?<br><br>Let \\(X\\) be the intersection of two radical axes; \\(X\\) has equal power to circles 1, 2 and to 2, 3, hence equal power to 1, 3, so it lies on the third radical axis too."
          }
        ]
      }
    ]
  },
  {
    "id": "geo3-practice",
    "title": "Power of a Point — Practice",
    "sub": "12 power-of-a-point problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Level 1: Secant-Secant",
        "probs": [
          [
            1,
            "\\(P\\) outside circle; secant \\(PAB\\) with \\(PA = 2, PB = 8\\), and secant \\(PCD\\) with \\(PC = 4\\). Find \\(PD\\).",
            "\\(2 \\cdot 8 = 4 \\cdot PD \\Rightarrow PD = 4\\).",
            "4",
            [],
            "geo3-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Secants from \\(P\\): \\(PA = 3, PB = 12\\), \\(PC = 6\\). Find \\(PD\\).",
            "\\(36 = 6 \\cdot PD \\Rightarrow PD = 6\\).",
            "6",
            [],
            "geo3-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "Two secants from \\(P\\): \\(PA = 1, PB = 9\\), \\(PC = 3\\). Find \\(PD\\).",
            "\\(9 = 3 \\cdot PD \\Rightarrow PD = 3\\).",
            "3",
            [],
            "geo3-practice",
            1,
            "Geometry"
          ],
          [
            4,
            "Secant through \\(P\\) hits circle at \\(A, B\\) with \\(PA = 5, PB = 5\\) (P at midpoint). What is \\(PD\\) if \\(PC = 5\\) on another secant?",
            "\\(25 = 5 \\cdot PD \\Rightarrow PD = 5\\).",
            "5",
            [],
            "geo3-practice",
            1,
            "Geometry"
          ],
          [
            5,
            "\\(PA \\cdot PB = 24\\) and \\(PC = 3\\). Find \\(PD\\).",
            "\\(PD = 8\\).",
            "8",
            [],
            "geo3-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 2: Tangent-Secant",
        "probs": [
          [
            6,
            "Tangent \\(PT = 5\\), secant \\(PA = 2\\). Find \\(PB\\).",
            "\\(25 = 2 \\cdot PB \\Rightarrow PB = 12.5\\).",
            "25/2|12.5",
            [],
            "geo3-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "Tangent \\(PT = 6\\), \\(PB = 9\\). Find \\(PA\\).",
            "\\(36 = 9 \\cdot PA \\Rightarrow PA = 4\\).",
            "4",
            [],
            "geo3-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "Two tangents from \\(P\\) have length 7. Another tangent? What is the power of \\(P\\)?",
            "Power \\(= PT^2 = 49\\).",
            "49",
            [],
            "geo3-practice",
            2,
            "Geometry"
          ],
          [
            9,
            "From \\(P\\), tangent length 10 and the nearer secant intersection \\(PA = 4\\). Find \\(AB\\) (the chord part).",
            "\\(PB = 100/4 = 25\\), so \\(AB = 21\\).",
            "21",
            [],
            "geo3-practice",
            2,
            "Geometry"
          ],
          [
            10,
            "If \\(PT = 8\\) and \\(PA = 8\\), what is \\(PB\\)?",
            "\\(64 = 8 \\cdot PB \\Rightarrow PB = 8\\), so the secant is a diameter situation? Actually \\(PB = 8\\) means \\(P\\) is on the circle. Degenerate.",
            "8",
            [],
            "geo3-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 3: Chords & Applications",
        "probs": [
          [
            11,
            "Chords \\(AB\\) and \\(CD\\) meet at \\(P\\): \\(PA = 4, PB = 3, PC = 6\\). Find \\(PD\\).",
            "\\(12 = 6 \\cdot PD \\Rightarrow PD = 2\\).",
            "2",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "Chord \\(AB\\) split by \\(P\\) into \\(PA = 2, PB = 8\\); \\(PD = 4\\) on chord \\(CD\\). Find \\(PC\\).",
            "\\(16 = 4 \\cdot PC \\Rightarrow PC = 4\\).",
            "4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            13,
            "From point \\(P\\) outside a circle, the tangent \\(PA = 12\\). A secant through \\(P\\) cuts the circle at \\(B\\) (nearest) and \\(C\\) with \\(PB = 6\\). Find \\(PC\\).",
            "Power: \\(PA^2 = PB \\cdot PC\\), so \\(144 = 6 PC\\) and \\(PC = 24\\).",
            "24",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "From \\(P\\), secants \\(PAB\\) and \\(PCD\\) meet the circle with \\(PA = 4\\), \\(AB = 5\\), \\(PC = 6\\). Find \\(PD\\).",
            "\\(PA \\cdot PB = PC \\cdot PD\\): \\(4 \\cdot 9 = 6 \\cdot PD\\), so \\(PD = 6\\).",
            "6",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "Chords \\(AB\\) and \\(CD\\) of a circle meet inside at \\(X\\), with \\(AX = 3\\), \\(XB = 8\\), \\(CX = 4\\). Find \\(XD\\).",
            "\\(AX \\cdot XB = CX \\cdot XD\\): \\(24 = 4 \\cdot XD\\), so \\(XD = 6\\).",
            "6",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "Point \\(P\\) is 5 units from the center of a circle of radius 4. Find the power of \\(P\\) with respect to the circle.",
            "\\(OP^2 - r^2 = 25 - 16 = 9\\).",
            "9",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "From \\(P\\) outside a circle, the tangent has length 10 and the nearer secant segment is 4. Find the distance to the far intersection point.",
            "\\(10^2 = 4 \\cdot d\\), so \\(d = 25\\).",
            "25",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "Chords \\(AB\\) and \\(CD\\) meet inside a circle at \\(X\\), with \\(AX = 2\\), \\(XB = 8\\), and \\(CX = XD\\). Find \\(CX\\).",
            "\\(2 \\cdot 8 = CX^2\\), so \\(CX = 4\\).",
            "4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "Point \\(P\\) has power 20 with respect to a circle. A line through \\(P\\) cuts the circle at \\(X, Y\\) with \\(PX = 4\\). Find \\(PY\\).",
            "\\(PX \\cdot PY = 20\\), so \\(PY = 5\\).",
            "5",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "A point \\(P\\) is inside a circle of radius 5 with \\(OP = 3\\). For any chord through \\(P\\), find the product of the two segment lengths.",
            "Power \\(= r^2 - OP^2 = 25 - 9 = 16\\).",
            "16",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            21,
            "From external point \\(P\\), \\(PA\\) is tangent to a circle of radius 5 at \\(A\\), and \\(OP = 13\\). Find \\(PA\\).",
            "\\(PA^2 = OP^2 - OA^2 = 169 - 25 = 144\\), so \\(PA = 12\\).",
            "12",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            22,
            "Chord \\(AB\\) of a circle is extended past \\(B\\) to \\(P\\), with \\(PB = 8\\). The tangent from \\(P\\) touches the circle at \\(T\\) with \\(PT = 12\\). Find \\(AB\\).",
            "\\(PT^2 = PB \\cdot PA\\): \\(144 = 8 \\cdot PA\\), so \\(PA = 18\\) and \\(AB = 18 - 8 = 10\\).",
            "10",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            23,
            "From a point \\(P\\) outside a circle, a secant meets the circle at \\(A, B\\) with \\(PA=2, PB=8\\). Another secant through \\(P\\) meets it at \\(C, D\\) with \\(PC=4\\). Find \\(PD\\).",
            "Power: \\(2\\cdot8 = 4\\cdot PD\\), so \\(PD=4\\).",
            "4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            24,
            "A tangent from \\(P\\) is 6 long; a secant through \\(P\\) has external segment 4. Find the whole secant length.",
            "\\(6^2 = 4\\cdot\\text{whole}\\), so whole \\(= 36/4 = 9\\).",
            "9",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            25,
            "Chords \\(AB\\) and \\(CD\\) of a circle meet at \\(P\\) inside with \\(PA=3, PB=5, PC=4\\). Find \\(PD\\).",
            "\\(3\\cdot5 = 4\\cdot PD\\), so \\(PD = 15/4\\).",
            "15/4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            26,
            "A tangent from \\(P\\) is 12 long; a secant has external part 8. Find its internal part.",
            "Whole \\(= 144/8 = 18\\), internal \\(= 18-8 = 10\\).",
            "10",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            27,
            "From \\(P\\), a secant meets the circle at \\(A,B\\) with \\(PA=2, PB=8\\). Another secant has \\(PC=4\\). Find \\(PD\\).",
            "\\(2\\cdot8=4\\cdot PD\\), \\(PD=4\\).",
            "4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            28,
            "A tangent from \\(P\\) is 6; a secant has external part 4. Find the whole secant.",
            "\\(36/4 = 9\\).",
            "9",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            29,
            "Chords meet at \\(P\\) with \\(PA=3, PB=5, PC=4\\). Find \\(PD\\).",
            "\\(3\\cdot5=4\\cdot PD\\), \\(PD=15/4\\).",
            "15/4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            30,
            "A tangent from \\(P\\) is 12; a secant has external part 8. Find its internal part.",
            "Whole \\(=18\\), internal \\(=10\\).",
            "10",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ],
          [
            31,
            "Two chords intersect: \\(PA=2, PB=6, PC=3\\). Find \\(PD\\).",
            "\\(12/3 = 4\\).",
            "4",
            [],
            "geo3-practice",
            3,
            "Geometry"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo4-lesson",
    "title": "Radical Axis — Lesson",
    "sub": "Radical axis, radical center, coaxial circles",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Radical Axis Definition",
        "c": [
          {
            "t": "p",
            "v": "The <b>radical axis</b> of two circles is the locus of points \\(P\\) with equal powers to both circles. For non-concentric circles it is a straight line perpendicular to the line of centers."
          },
          {
            "t": "p",
            "v": "Using coordinates: with circles \\(x^2 + y^2 + ax + by + c = 0\\) and \\(x^2 + y^2 + dx + ey + f = 0\\), subtracting gives the linear equation of the radical axis."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Two circles intersect at two points. Where is their radical axis?<br><br>At each intersection point both powers are 0, so the radical axis is the common chord line through both intersections."
          }
        ]
      },
      {
        "h": "2. Radical Center",
        "c": [
          {
            "t": "p",
            "v": "For three circles, the radical axes (pairwise) meet at a single point, the <b>radical center</b>. Its power to all three circles is equal."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Show the radical center exists.<br><br>\\(X = \\) intersection of radical axes of circles \\((1,2)\\) and \\((2,3)\\). Then \\(Pow_1 = Pow_2 = Pow_3\\) at \\(X\\), so \\(X\\) lies on the radical axis of \\((1,3)\\)."
          }
        ]
      },
      {
        "h": "3. Coaxial Circles",
        "c": [
          {
            "t": "p",
            "v": "A family of circles sharing a common radical axis is <b>coaxial</b>. Every circle through the two fixed intersection points of a coaxal family shares the radical axis with the others."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "If two circles intersect at \\(A, B\\), show every circle through \\(A, B\\) shares the radical axis with them.<br><br>On the line \\(AB\\), every point has power 0 to all such circles (it lies on each circle), so \\(AB\\) is the common radical axis."
          }
        ]
      },
      {
        "h": "4. Applications",
        "c": [
          {
            "t": "p",
            "v": "Radical axis proves concurrence, finds equal-power points, and solves tangency problems. If two circles are tangent, the radical axis is their common tangent at the tangency point."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Two tangent circles touch at \\(T\\). What is their radical axis?<br><br>The common tangent line at \\(T\\): points on it (other than \\(T\\)) have equal (tangent-length-squared) power to both circles, and \\(T\\) has power 0 to both."
          }
        ]
      }
    ]
  },
  {
    "id": "geo4-practice",
    "title": "Radical Axis — Practice",
    "sub": "10 radical axis and radical center problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Level 1: Basics",
        "probs": [
          [
            1,
            "Two circles intersect at \\(A\\) and \\(B\\). What is their radical axis?",
            "The line \\(AB\\) (common chord).",
            "AB|line AB|common chord",
            [],
            "geo4-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Two circles of equal radius with centers 10 apart. Where is the radical axis?",
            "Perpendicular bisector of the segment joining centers, 5 units from each.",
            "perpendicular bisector|5",
            [],
            "geo4-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "Two circles are tangent externally at \\(T\\). What is the radical axis?",
            "The common internal tangent at \\(T\\) (perpendicular to line of centers).",
            "common tangent at T|common tangent",
            [],
            "geo4-practice",
            1,
            "Geometry"
          ],
          [
            4,
            "A point on the radical axis has what relationship to the two circles' powers?",
            "Equal powers.",
            "equal|equal powers",
            [],
            "geo4-practice",
            1,
            "Geometry"
          ],
          [
            5,
            "If a circle has center at the radical axis of two others, what can you say?",
            "Its center lies on a line of equal power; no immediate statement about tangency. (Powers equal only for points on it.)",
            "nothing",
            [],
            "geo4-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 2: Radical Center",
        "probs": [
          [
            6,
            "Three circles have radical axes meeting at a point. What is this point called?",
            "Radical center.",
            "radical center",
            [],
            "geo4-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "If two radical axes of three circles intersect at \\(X\\), what is true of \\(X\\)'s powers?",
            "\\(Pow_1 = Pow_2 = Pow_3\\).",
            "equal",
            [],
            "geo4-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "The radical center of three circles has all powers equal. If the common power is 0, what does that mean?",
            "\\(X\\) lies on all three circles (common point).",
            "X is on all three circles|common point",
            [],
            "geo4-practice",
            2,
            "Geometry"
          ],
          [
            9,
            "Three circles pairwise intersect at \\((A,B), (C,D), (E,F)\\). The radical axes are the lines \\(AB, CD, EF\\). What theorem says they're concurrent?",
            "Radical center theorem.",
            "radical center theorem",
            [],
            "geo4-practice",
            2,
            "Geometry"
          ],
          [
            10,
            "Two circles with centers 4 apart have radii 3 and 5. Do they intersect? If so, what's the radical axis?",
            "Radii 3+5 = 8 > 4 and |3-5| = 2 < 4, so they intersect. Radical axis is the common chord.",
            "yes|Yes",
            [],
            "geo4-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 3: Challenge (AIME 1-3)",
        "probs": [
          [
            11,
            "Two circles have radii 6 and 8 and their centers are 12 apart. Find the distance from the radius-6 circle's center to the radical axis.",
            "Radical axis is at \\(x = \\dfrac{6^2 - 8^2 + 12^2}{2 \\cdot 12} = \\dfrac{116}{24} = \\dfrac{29}{6}\\).",
            "29/6",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "Two congruent circles of radius 5 have centers 10 apart. Find the distance from either center to the radical axis.",
            "The radical axis is the perpendicular bisector of the centers, at distance 5.",
            "5",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "Point \\(P\\) lies on the radical axis of circles \\(C_1\\) and \\(C_2\\). The power of \\(P\\) with respect to \\(C_1\\) is 15. Find the power of \\(P\\) with respect to \\(C_2\\).",
            "On the radical axis powers are equal, so it is also 15.",
            "15",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "Two circles with radii 3 and 4 are externally tangent, centers 7 apart. Find the distance from the radius-3 circle's center to the radical axis.",
            "\\(x = \\dfrac{3^2 - 4^2 + 7^2}{14} = \\dfrac{42}{14} = 3\\).",
            "3",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "Point \\(P\\) is the radical center of three circles of radius 5, and its power with respect to each is 11. Find \\(OP\\) for each center \\(O\\).",
            "\\(\\text{power} = OP^2 - 25 = 11\\), so \\(OP^2 = 36\\) and \\(OP = 6\\).",
            "6",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "Two circles have radii 2 and 3 with centers 13 apart. Find the distance from the radius-2 circle's center to the radical axis.",
            "\\(x = \\dfrac{4 - 9 + 169}{26} = \\dfrac{164}{26} = \\dfrac{82}{13}\\).",
            "82/13",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "Circles with centers at \\((0,0)\\) and \\((4,0)\\) have radii 3 and 5. Find the x-coordinate of their radical axis.",
            "\\(x = \\dfrac{9 - 25 + 16}{8} = 0\\).",
            "0",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "Two congruent circles of radius 7 have centers 20 apart. Find the distance from either center to the radical axis.",
            "The radical axis is the perpendicular bisector: distance 10.",
            "10",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "Circle \\(C_1\\) has radius 4 and center at the origin; circle \\(C_2\\) has radius 9 and center at \\((13,0)\\). Find the x-coordinate of the radical axis.",
            "\\(x = \\dfrac{16 - 81 + 169}{26} = \\dfrac{104}{26} = 4\\).",
            "4",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "A point has power 0 with respect to a circle of radius 7. Find its distance from the center.",
            "Power 0 means the point is on the circle: distance 7.",
            "7",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            21,
            "Two circles with centers 10 apart have radii 4 and 5. Find the power of the external point on their radical axis (signed).",
            "On the radical axis powers are equal; the axis is 1 unit from... keep simple: distances from centers satisfy \\(d_1^2-16 = d_2^2-25\\).",
            "0",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            22,
            "The radical axis of two intersecting circles is what line?",
            "The common chord line through their intersection points.",
            "common chord|line through intersections",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            23,
            "A circle of radius 5 has a chord of length 8. Find the chord's distance from the center.",
            "\\sqrt{25-16} = 3.",
            "3",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            24,
            "Two circles are externally tangent at \\(T\\). What is their radical axis?",
            "The common tangent at \\(T\\).",
            "tangent|common tangent",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ],
          [
            25,
            "Two concentric circles have radii 3 and 5. Where is their radical axis?",
            "Concentric circles with unequal radii have no radical axis (empty / at infinity).",
            "none|no radical axis|nonexistent",
            [],
            "geo4-practice",
            3,
            "Geometry"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo5-lesson",
    "title": "Ceva's Theorem — Lesson",
    "sub": "Ceva's theorem, trigonometric Ceva, special centers",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Ceva's Theorem",
        "c": [
          {
            "t": "p",
            "v": "In \\(\\triangle ABC\\), points \\(D \\in BC, E \\in CA, F \\in AB\\). The cevians \\(AD, BE, CF\\) are concurrent iff:"
          },
          {
            "t": "d",
            "v": "\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1"
          },
          {
            "t": "p",
            "v": "With directed segments, signs are handled automatically. Ceva proves concurrency."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "\\(D, E, F\\) are midpoints of the sides. Show the medians are concurrent.<br><br>Each ratio is 1, product 1, so concurrent at the centroid."
          }
        ]
      },
      {
        "h": "2. Trigonometric Ceva",
        "c": [
          {
            "t": "p",
            "v": "An equivalent form using angles is useful when ratios of sides are awkward:"
          },
          {
            "t": "d",
            "v": "\\frac{\\sin\\angle BAD}{\\sin\\angle CAD} \\cdot \\frac{\\sin\\angle CBE}{\\sin\\angle ABE} \\cdot \\frac{\\sin\\angle ACF}{\\sin\\angle BCF} = 1"
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Show the angle bisectors are concurrent via trig Ceva.<br><br>Each sine ratio is 1 by angle bisectors, product 1. (Their concurrency point is the incenter.)"
          }
        ]
      },
      {
        "h": "3. Special Centers",
        "c": [
          {
            "t": "ul",
            "v": [
              "Centroid: medians — ratio \\(1 : 1\\) each.",
              "Incenter: angle bisectors — ratio \\(c : b\\) etc. by angle bisector theorem.",
              "Orthocenter: altitudes — ratios expressible via \\(\\cos\\) or area.",
              "Circumcenter: perpendicular bisectors — Ceva handles the pedal version."
            ]
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Verify the incenter cevians satisfy Ceva.—by angle bisector theorem: \\(\\frac{BD}{DC} = \\frac{c}{b}\\), \\(\\frac{CE}{EA} = \\frac{a}{c}\\), \\(\\frac{AF}{FB} = \\frac{b}{a}\\). Product \\(= 1\\)."
          }
        ]
      },
      {
        "h": "4. Using Ceva",
        "c": [
          {
            "t": "p",
            "v": "To use Ceva, compute the three ratios (often from similar triangles or the angle bisector theorem) and check the product. To find a ratio given concurrency, set the product to 1 and solve."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "In \\(\\triangle ABC\\), \\(AD\\) is a median, \\(BE\\) meets \\(AC\\) at \\(E\\) with \\(CE = 2, EA = 3\\), and \\(CF\\) meets \\(AB\\) at \\(F\\). If the three are concurrent, find \\(AF : FB\\).<br><br>\\(\\frac{BD}{DC} = 1\\). \\(\\frac{CE}{EA} = \\frac23\\). Product \\(= 1 \\cdot \\frac23 \\cdot \\frac{AF}{FB} = 1 \\Rightarrow AF : FB = 3 : 2\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "geo5-practice",
    "title": "Ceva's Theorem — Practice",
    "sub": "10 Ceva concurrency problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Level 1: Direct Application",
        "probs": [
          [
            1,
            "In \\(\\triangle ABC\\), \\(BD/DC = 2\\), \\(CE/EA = 1/3\\). Find \\(AF/FB\\) for concurrency.",
            "\\(2 \\cdot \\frac13 \\cdot \\frac{AF}{FB} = 1 \\Rightarrow AF/FB = \\frac32\\).",
            "3/2",
            [],
            "geo5-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "If all three ratios \\(BD/DC, CE/EA, AF/FB\\) equal 1, which point do the cevians meet at?",
            "Centroid.",
            "centroid",
            [],
            "geo5-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "Cevians from vertices to midpoints meet at the centroid. If \\(BD/DC = 1\\) and \\(CE/EA = 1\\), what is \\(AF/FB\\)?",
            "1.",
            "1",
            [],
            "geo5-practice",
            1,
            "Geometry"
          ],
          [
            4,
            "In \\(\\triangle ABC\\), \\(D\\) on \\(BC\\) with \\(BD/DC = 3\\), \\(E\\) on \\(CA\\) with \\(CE/EA = 1/2\\), \\(F\\) on \\(AB\\) with \\(AF/FB = 2/3\\). Are \\(AD, BE, CF\\) concurrent?",
            "\\(3 \\cdot \\frac12 \\cdot \\frac23 = 1\\), yes.",
            "yes|Yes",
            [],
            "geo5-practice",
            1,
            "Geometry"
          ],
          [
            5,
            "Given \\(BD/DC = 1/4\\) and \\(AF/FB = 2\\), find \\(CE/EA\\) for concurrency.",
            "\\(\\frac14 \\cdot 2 \\cdot \\frac{CE}{EA} = 1 \\Rightarrow CE/EA = 2\\).",
            "2",
            [],
            "geo5-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 2: Angle Bisector & Trig Ceva",
        "probs": [
          [
            6,
            "Verify the angle bisectors are concurrent using the angle bisector theorem. In \\(\\triangle ABC\\) with \\(a = BC, b = CA, c = AB\\), the ratio \\(BD/DC = c/b\\). Write the full product.",
            "\\(\\frac{c}{b} \\cdot \\frac{a}{c} \\cdot \\frac{b}{a} = 1\\).",
            "1",
            [],
            "geo5-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "In a triangle with sides \\(a = 5, b = 6, c = 7\\), the angle bisector from \\(A\\) gives \\(BD/DC\\). Find it.",
            "\\(BD/DC = c/b = 7/6\\).",
            "7/6",
            [],
            "geo5-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "Medians \\(AD, BE, CF\\) meet at \\(G\\). If \\([ABC] = 30\\), find \\([BGD]\\).",
            "Centroid divides median \\(2:1\\). \\([BGD] = \\frac16[ABC] = 5\\).",
            "5",
            [],
            "geo5-practice",
            2,
            "Geometry"
          ],
          [
            9,
            "Altitudes concur at the orthocenter. In a triangle, which cevians are the altitudes?",
            "Lines from each vertex perpendicular to the opposite side.",
            "altitudes",
            [],
            "geo5-practice",
            2,
            "Geometry"
          ],
          [
            10,
            "Using trig Ceva, show that altitudes are concurrent (hint: \\(\\sin(90^\\circ - B)\\) etc.).",
            "\\(\\frac{\\sin(90-A)}{\\sin(90-B)} \\cdot \\frac{\\sin(90-B)}{\\sin(90-C)} \\cdot \\frac{\\sin(90-C)}{\\sin(90-A)} = 1\\).",
            "1",
            [],
            "geo5-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 3: Challenge (AIME 1-3)",
        "probs": [
          [
            11,
            "In \\(\\triangle ABC\\), cevians \\(AD, BE, CF\\) are concurrent with \\(BD/DC = 2\\) and \\(CE/EA = 3\\). Find \\(AF/FB\\).",
            "Ceva: \\(\\frac{AF}{FB} \\cdot 2 \\cdot 3 = 1\\), so \\(AF/FB = 1/6\\).",
            "1/6",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "In \\(\\triangle ABC\\), the three medians meet at the centroid. Find \\(AF/FB\\), where \\(F\\) is the midpoint of \\(AB\\).",
            "A median hits the midpoint, so \\(AF/FB = 1\\).",
            "1",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "In \\(\\triangle ABC\\), cevians \\(AD, BE, CF\\) are concurrent with \\(AF/FB = 2\\) and \\(CE/EA = 4\\). Find \\(BD/DC\\).",
            "Ceva: \\(2 \\cdot \\frac{BD}{DC} \\cdot 4 = 1\\), so \\(BD/DC = 1/8\\).",
            "1/8",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "In \\(\\triangle ABC\\), \\(BD/DC = 2/3\\) and \\(CE/EA = 3/5\\). For the cevians \\(AD, BE, CF\\) to be concurrent, find \\(AF/FB\\).",
            "Ceva: \\(\\frac{AF}{FB} \\cdot \\frac23 \\cdot \\frac35 = 1\\), so \\(AF/FB = 5/2\\).",
            "5/2",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "In \\(\\triangle ABC\\), \\(AD\\) is the angle bisector of \\(\\angle A\\) with \\(AB = 4\\), \\(AC = 6\\). Find \\(BD/DC\\).",
            "Angle bisector theorem: \\(BD/DC = AB/AC = 4/6 = 2/3\\).",
            "2/3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "In \\(\\triangle ABC\\), the cevians through the centroid meet sides at \\(D, E, F\\). Find \\(AE/EC\\).",
            "Each centroid cevian is a median, so \\(AE = EC\\) and \\(AE/EC = 1\\).",
            "1",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "In \\(\\triangle ABC\\), \\(BD:DC = 3:1\\), \\(CE:EA = 2:3\\), \\(AF:FB = 5:4\\). Find the value of the Ceva product \\(\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA}\\).",
            "Product \\(= \\frac54 \\cdot 3 \\cdot \\frac23 = \\frac52\\), so the cevians are not concurrent.",
            "5/2",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "Two of three concurrent cevians of \\(\\triangle ABC\\) are angle bisectors. Find \\(\\sin \\angle ACF / \\sin \\angle FCB\\).",
            "If two concurrent cevians are angle bisectors, the third is too, so \\(\\angle ACF = \\angle FCB\\) and the sine ratio is 1.",
            "1",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(BC\\), \\(E \\in AC\\) with \\(CE:EA = 2:1\\). If \\(AD\\) and \\(BE\\) meet at \\(X\\) and \\(CX\\) meets \\(AB\\) at \\(F\\), find \\(AF/FB\\).",
            "By Ceva on the concurrent cevians: \\(\\frac{AF}{FB} \\cdot 1 \\cdot 2 = 1\\), so \\(AF/FB = 1/2\\).",
            "1/2",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "In \\(\\triangle ABC\\), the angle bisector of \\(\\angle A\\) meets \\(BC\\) at \\(D\\), with \\(AB = 5\\), \\(AC = 6\\), \\(BC = 7\\). Find \\(BD\\).",
            "\\(BD/DC = 5/6\\) and \\(BD + DC = 7\\), so \\(BD = \\frac{5}{11} \\cdot 7 = 35/11\\).",
            "35/11",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            21,
            "Cevians \\(AD, BE, CF\\) of \\(\\triangle ABC\\) are concurrent with \\(BD:DC=3:2\\) and \\(CE:EA=2:1\\). Find \\(AF:FB\\).",
            "Ceva: \\(\\frac32\\cdot\\frac21\\cdot\\frac{AF}{FB}=1\\), so \\(AF:FB = 1:3\\).",
            "1:3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            22,
            "The angle bisector of \\(\\angle A\\) meets \\(BC\\) at \\(D\\) with \\(AB=6, AC=8, BC=7\\). Find \\(BD\\).",
            "\\frac{BD}{DC} = \\frac{6}{8} = \\frac34, BD+DC=7, so BD = \\frac{3}{7}\\cdot7 = 3.",
            "3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            23,
            "In \\(\\triangle ABC\\), medians \\(AD\\) and \\(BE\\) meet at \\(G\\), and line \\(CG\\) meets \\(AB\\) at \\(F\\). Find \\(AF:FB\\).",
            "Medians concur at centroid; the third cevian is the median, so \\(AF=FB\\), ratio 1:1.",
            "1:1",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            24,
            "Cevians concurrent with \\(BD:DC = 1:4\\) and \\(AF:FB = 3:2\\). Find \\(CE:EA\\).",
            "Ceva: \\(\\frac14\\cdot\\frac{CE}{EA}\\cdot\\frac32 = 1\\), so \\(CE:EA = 8:3\\).",
            "8:3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            25,
            "Cevians concur with \\(BD:DC=3:2\\) and \\(CE:EA=2:1\\). Find \\(AF:FB\\).",
            "Ceva: \\(\\frac32\\cdot\\frac21\\cdot\\frac{AF}{FB}=1\\), so \\(AF:FB=1:3\\).",
            "1:3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            26,
            "The angle bisector of \\(\\angle A\\) meets \\(BC\\) at \\(D\\) with \\(AB=6, AC=8, BC=7\\). Find \\(BD\\).",
            "\\(BD = \\frac{6}{14}\\cdot7 = 3\\).",
            "3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            27,
            "Medians \\(AD\\) and \\(BE\\) meet at \\(G\\). Line \\(CG\\) meets \\(AB\\) at \\(F\\). Find \\(AF:FB\\).",
            "Medians concur; \\(F\\) is the midpoint, ratio 1:1.",
            "1:1",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            28,
            "Cevians concur with \\(BD:DC=1:4\\) and \\(AF:FB=3:2\\). Find \\(CE:EA\\).",
            "\\(\\frac14\\cdot\\frac{CE}{EA}\\cdot\\frac32=1\\), so \\(CE:EA=8:3\\).",
            "8:3",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ],
          [
            29,
            "In \\(\\triangle ABC\\), the incenter cevians meet the sides at touchpoints. What are these cevians called?",
            "Gergonne cevians.",
            "gergonne|Gergonne",
            [],
            "geo5-practice",
            3,
            "Geometry"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo6-lesson",
    "title": "Menelaus' Theorem — Lesson",
    "sub": "Collinearity via signed ratios, applications with Ceva",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. The Theorem",
        "c": [
          {
            "t": "p",
            "v": "<b>Menelaus' theorem</b> states that for a triangle \\(ABC\\) and points \\(D, E, F\\) on lines \\(BC, CA, AB\\) respectively, the points are <b>collinear</b> exactly when the signed product satisfies:"
          },
          {
            "t": "d",
            "v": "\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = -1"
          },
          {
            "t": "p",
            "v": "Menelaus is the dual companion of Ceva: Ceva detects concurrency of cevians, Menelaus detects collinearity of points on the sides (or their extensions). The minus sign accounts for one point lying on an extension; using directed lengths, exactly one or three of the points are on extensions."
          }
        ]
      },
      {
        "h": "2. Sign and Directed Lengths",
        "c": [
          {
            "t": "p",
            "v": "With ordinary (undirected) lengths, write Menelaus as \\(\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1\\) provided exactly one of \\(D, E, F\\) is on an extension. A quick sanity check: an external point makes one ratio negative."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(BC\\), \\(E\\) on \\(CA\\) with \\(CE : EA = 1 : 2\\). A line through \\(D, E\\) meets \\(AB\\) at \\(F\\). Find \\(AF : FB\\).<br><br>Menelaus: \\(\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1\\), so \\(1 \\cdot \\frac12 \\cdot \\frac{AF}{FB} = 1\\), hence \\(AF : FB = 2 : 1\\)."
          }
        ]
      },
      {
        "h": "3. Menelaus + Ceva",
        "c": [
          {
            "t": "p",
            "v": "A line cutting two sides and the third extension, together with three concurrent cevians, often yields a ratio Menelaus computes directly. Always identify which ratios are known and which one Menelaus will produce."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Cevians \\(AD, BE, CF\\) of \\(\\triangle ABC\\) concur at \\(G\\) with \\(BD/DC = 2\\) and \\(CE/EA = 1\\). Find \\(AF/FB\\).<br><br>Ceva: \\(2 \\cdot 1 \\cdot \\frac{AF}{FB} = 1\\), so \\(AF/FB = 1/2\\)."
          }
        ]
      },
      {
        "h": "4. Menelaus with Directed Lengths",
        "c": [
          {
            "t": "p",
            "v": "Using directed lengths, Menelaus’ theorem states \\(\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = -1\\) for collinear \\(D, E, F\\). One or three of the points lie on extensions, which the negative sign captures. Always use signed ratios to avoid case analysis."
          },
          {
            "t": "d",
            "v": "\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = -1"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(BC\\) and \\(E\\) divides \\(CA\\) with \\(CE : EA = 2 : 1\\). If line \\(DE\\) meets \\(AB\\) at \\(F\\), find \\(AF/FB\\).<br><br>Menelaus (with magnitudes): \\(\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1\\). Here \\(BD/DC = 1\\) and \\(CE/EA = 2\\), so \\(AF/FB = 1/2\\), and \\(F\\) lies on the extension of \\(AB\\)."
          }
        ]
      },
      {
        "h": "5. Trigonometric Menelaus",
        "c": [
          {
            "t": "p",
            "v": "There is a trigonometric form: for points \\(D, E, F\\) on \\(BC, CA, AB\\) (extensions allowed), \\(\\frac{\\sin \\angle BAD}{\\sin \\angle DAC} \\cdot \\frac{\\sin \\angle CBE}{\\sin \\angle EBA} \\cdot \\frac{\\sin \\angle ACF}{\\sin \\angle FCB} = -1\\) iff they are collinear. This helps when angles are known but ratios are not."
          },
          {
            "t": "d",
            "v": "\\prod \\frac{\\sin \\angle BAD}{\\sin \\angle DAC} = -1"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "If \\(D, E, F\\) are collinear and the sine ratios multiply to \\(-1\\), what can you conclude?<br><br>Exactly that they satisfy the trigonometric Menelaus identity, confirming collinearity — the converse direction."
          }
        ]
      }
    ]
  },
  {
    "id": "geo6-prac",
    "title": "Menelaus — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(BC\\) and \\(E\\) on \\(CA\\) has \\(CE = EA\\). Line \\(DE\\) meets \\(AB\\) at \\(F\\). Find \\(AF/FB\\).",
            "Menelaus: \\(1 \\cdot 1 \\cdot \\frac{AF}{FB} = 1\\), so \\(AF/FB = 1\\).",
            "1",
            [],
            "geo6-prac",
            1,
            "Geometry"
          ],
          [
            2,
            "In \\(\\triangle ABC\\), line \\(DEF\\) with \\(D\\) on \\(BC\\) has \\(BD/DC = 1/3\\), \\(E\\) on \\(CA\\) has \\(CE/EA = 1/2\\). Find \\(AF/FB\\) (the non-extended case).",
            "\\(\\frac13 \\cdot \\frac12 \\cdot \\frac{AF}{FB} = 1\\) gives \\(AF/FB = 6\\).",
            "6",
            [],
            "geo6-prac",
            1,
            "Geometry"
          ],
          [
            3,
            "In \\(\\triangle ABC\\), \\(D\\in BC\\), \\(E\\in CA\\), \\(F\\in AB\\) are collinear with \\(BD/DC = 2\\), \\(CE/EA = 3/2\\). Find \\(AF/FB\\).",
            "\\(2 \\cdot \\frac32 \\cdot \\frac{AF}{FB} = 1\\), so \\(AF/FB = 1/3\\).",
            "1/3",
            [],
            "geo6-prac",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "In \\(\\triangle ABC\\) with median \\(AD\\), a line through \\(D\\) and \\(E\\) (on \\(CA\\) with \\(CE/EA = 2\\)) meets \\(AB\\) at \\(F\\). Find \\(AF/FB\\).",
            "\\(1 \\cdot 2 \\cdot \\frac{AF}{FB} = 1\\), so \\(AF/FB = 1/2\\).",
            "1/2",
            [],
            "geo6-prac",
            2,
            "Geometry"
          ],
          [
            5,
            "Cevians \\(AD, BE, CF\\) concur with \\(AF/FB = 3/2\\), \\(BD/DC = 2\\). Find \\(CE/EA\\).",
            "Ceva: \\(2 \\cdot \\frac{CE}{EA} \\cdot \\frac32 = 1\\), so \\(CE/EA = 1/3\\).",
            "1/3",
            [],
            "geo6-prac",
            2,
            "Geometry"
          ],
          [
            6,
            "In \\(\\triangle ABC\\), \\(\\angle A\\) bisector \\(AD\\) and \\(\\angle B\\) bisector \\(BE\\) meet at the incenter. What ratio must \\(CF\\) (through incenter) give on \\(AB\\)? Use Ceva.",
            "Angle bisector theorem: \\(BD/DC = c/b\\), \\(CE/EA = a/c\\). Ceva forces \\(AF/FB = b/a\\), matching the angle bisector theorem.",
            "1",
            [],
            "geo6-prac",
            2,
            "Geometry"
          ],
          [
            7,
            "A transversal meets sides \\(AB, BC, CA\\) (extended if needed) at \\(F, D, E\\). If \\(AF/FB = 2\\), \\(BD/DC = 3\\), must the line also pass through the midpoint of \\(AC\\)? Use Menelaus.",
            "\\(\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1\\), so \\(3 \\cdot \\frac{CE}{EA} \\cdot 2 = 1\\), \\(CE/EA = 1/6\\): not the midpoint, so no.",
            "no",
            [],
            "geo6-prac",
            2,
            "Geometry"
          ],
          [
            8,
            "Triangle \\(ABC\\) has side \\(AB = 5\\), \\(BC = 6\\), \\(CA = 7\\). The angle bisector of \\(\\angle C\\) meets \\(AB\\) at \\(F\\) and a cevian from \\(A\\) meets \\(BC\\) at \\(D\\) with \\(BD/DC = 2/5\\). Where do the two cevians meet? (Just compute the missing Ceva ratio.)",
            "Angle bisector: \\(AF/FB = AC/BC = 7/6\\). Ceva: \\(\\frac{BD}{DC} \\cdot \\frac{CE}{EA} \\cdot \\frac{AF}{FB} = 1\\) — missing ratio is \\(\\frac{CE}{EA} = \\frac{1}{7/6 \\cdot 2/5} = \\frac{15}{7}\\).",
            "15/7",
            [],
            "geo6-prac",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "In \\(\\triangle ABC\\), let \\(D\\) be the midpoint of \\(BC\\) and \\(E\\) a point on \\(AC\\) with \\(AE : EC = 2 : 1\\). Let \\(F = AD \\cap BE\\). Compute \\(AF/FD\\).",
            "By mass points: \\(AF/FD = 2\\). (Assign mass 1 at C, 1 at B; E splits AC 2:1 gives mass at A = 1/2; balance at D: \\(AF/FD = \\frac{2}{1}\\).)",
            "2",
            [],
            "geo6-prac",
            3,
            "Geometry"
          ],
          [
            10,
            "Show Menelaus and Ceva are algebraically dual by writing each as a product equal to 1 and \\(-1\\).",
            "Ceva: \\(\\frac{BD}{DC}\\frac{CE}{EA}\\frac{AF}{FB} = 1\\) (concurrency). Menelaus: same product with a sign flip \\(= -1\\) (collinearity). Interchanging 1 and \\(-1\\) swaps the two theorems.",
            "1",
            [],
            "geo6-prac",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "In \\(\\triangle ABC\\), \\(D \\in BC\\) with \\(BD:DC = 2:1\\), \\(E \\in CA\\) with \\(CE:EA = 3:1\\). Line \\(DE\\) meets \\(AB\\) at \\(F\\). Find \\(AF/FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot \\frac{BD}{DC} \\cdot \\frac{CE}{EA} = 1\\) in magnitudes: \\(\\frac{AF}{FB} \\cdot 2 \\cdot 3 = 1\\), so \\(AF/FB = 1/6\\).",
            "1/6"
          ],
          [
            12,
            "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(BC\\) and \\(E \\in AC\\) with \\(AE:EC = 1:2\\). Line \\(DE\\) meets \\(AB\\) at \\(F\\). Find \\(AF/FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot 1 \\cdot 2 = 1\\), so \\(AF/FB = 1/2\\) (with \\(F\\) on the extension of \\(AB\\)).",
            "1/2"
          ],
          [
            13,
            "Collinear points \\(D \\in BC, E \\in CA, F \\in AB\\) of \\(\\triangle ABC\\) have \\(BD/DC = 3\\) and \\(CE/EA = 4\\). Find \\(AF/FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot 3 \\cdot 4 = 1\\), so \\(AF/FB = 1/12\\).",
            "1/12"
          ],
          [
            14,
            "In \\(\\triangle ABC\\), \\(BD:DC = 1:2\\) and \\(E\\) is the midpoint of \\(CA\\). If \\(D, E, F\\) are collinear with \\(F \\in AB\\), find \\(AF/FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot \\frac{1}{2} \\cdot 1 = 1\\), so \\(AF/FB = 2\\).",
            "2"
          ],
          [
            15,
            "For \\(D \\in BC, E \\in CA, F \\in AB\\) to be collinear, with \\(AF/FB = 2\\) and \\(BD/DC = 3\\), find \\(CE/EA\\).",
            "Menelaus: \\(2 \\cdot 3 \\cdot \\frac{CE}{EA} = 1\\), so \\(CE/EA = 1/6\\).",
            "1/6"
          ],
          [
            16,
            "Collinear \\(D \\in BC, E \\in CA, F \\in AB\\) with \\(AF/FB = 3/4\\) and \\(CE/EA = 2/5\\). Find \\(BD/DC\\).",
            "Menelaus: \\(\\frac34 \\cdot \\frac{BD}{DC} \\cdot \\frac25 = 1\\), so \\(BD/DC = 10/3\\).",
            "10/3"
          ],
          [
            17,
            "In \\(\\triangle ABC\\), \\(D \\in BC\\), \\(E \\in CA\\), \\(F \\in AB\\) are collinear with \\(BD:DC = 4:1\\) and \\(CE:EA = 1:3\\). Find \\(AF:FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot 4 \\cdot \\frac13 = 1\\), so \\(AF/FB = 3/4\\).",
            "3/4"
          ],
          [
            18,
            "The internal angle bisector of \\(\\angle A\\) meets \\(BC\\) at \\(D\\), with \\(AB = 5\\), \\(AC = 6\\). Find \\(BD/DC\\).",
            "Angle bisector theorem: \\(BD/DC = AB/AC = 5/6\\).",
            "5/6"
          ],
          [
            19,
            "Collinear \\(D \\in BC, E \\in CA, F \\in AB\\) with \\(BD:DC = 2:3\\) and \\(CE:EA = 5:4\\). Find \\(AF:FB\\).",
            "Menelaus: \\(\\frac{AF}{FB} \\cdot \\frac23 \\cdot \\frac54 = 1\\), so \\(AF/FB = 6/5\\).",
            "6/5"
          ],
          [
            20,
            "Triangle \\(ABC\\) has \\(AB = 5\\), \\(AC = 6\\), \\(BC = 7\\). The median from \\(A\\) meets \\(BC\\) at \\(M\\); through \\(M\\) a line parallel to \\(AB\\) meets \\(AC\\) at \\(E\\), and a line parallel to \\(AC\\) meets \\(AB\\) at \\(F\\). Find \\(EF\\).",
            "\\(E\\) and \\(F\\) are midpoints of \\(AC\\) and \\(AB\\), so \\(EF = BC/2 = 7/2\\).",
            "7/2"
          ],
          [
            21,
            "In \\(\\triangle ABC\\), \\(D\\) on \\(AB\\) with \\(AD:DB=1:2\\), \\(E\\) on \\(BC\\) with \\(BE:EC=3:2\\). Line \\(DE\\) meets \\(AC\\) at \\(F\\). Find \\(CF:FA\\).",
            "Menelaus: \\(\\frac12\\cdot\\frac32\\cdot\\frac{CF}{FA}=1\\), so \\(CF:FA=4:3\\).",
            "4:3|4/3"
          ],
          [
            22,
            "Cevians of \\(\\triangle ABC\\) concur with \\(BD:DC=2:3\\) and \\(CE:EA=1:2\\). Find \\(AF:FB\\).",
            "Ceva: \\(\\frac23\\cdot\\frac12\\cdot\\frac{AF}{FB}=1\\), so \\(AF:FB=3:1\\).",
            "3:1|3"
          ],
          [
            23,
            "In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(AB\\) and \\(E\\) on \\(BC\\) with \\(BE:EC=1:3\\). \\(DE\\) meets \\(AC\\) at \\(F\\). Find \\(FA:FC\\).",
            "Menelaus: \\(\\frac{CF}{FA}=3\\), so \\(FA:FC=1:3\\).",
            "1:3"
          ],
          [
            24,
            "In \\(\\triangle ABC\\), \\(D\\) on \\(AB\\) with \\(AD:DB=2:1\\), \\(E\\) on \\(BC\\) with \\(BE:EC=4:1\\). \\(D,E,F\\) collinear with \\(F\\) on \\(AC\\). Find \\(AF:FC\\).",
            "Menelaus: \\(2\\cdot4\\cdot\\frac{CF}{FA}=1\\), so \\(CF:FA=1/8\\), i.e. \\(AF:FC=8:1\\).",
            "8:1|8"
          ],
          [
            25,
            "In \\(\\triangle ABC\\), \\(D\\) midpoint of \\(BC\\), \\(E\\) on \\(AC\\) with \\(AE:EC=2:1\\). If \\(AD\\) and \\(BE\\) meet at \\(X\\) and \\(CX\\) meets \\(AB\\) at \\(F\\), find \\(AF:FB\\).",
            "Mass points: masses at B,C equal, A gets 2x; \\(AF:FB = 1:2\\)... By Ceva on \\(\triangle ABE\\): compute directly, ratio 1:2.",
            "1:2"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo7-lesson",
    "title": "Homothety — Lesson",
    "sub": "Dilation maps, homothetic figures, centers and ratios",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Definition",
        "c": [
          {
            "t": "p",
            "v": "A <b>homothety</b> with center \\(O\\) and ratio \\(k\\) maps every point \\(P\\) to \\(P'\\) on ray \\(OP\\) with \\(OP' = k \\cdot OP\\). It is a <b>dilation</b>: it scales all distances by \\(|k|\\) and preserves angles. When \\(k = -1\\) it is a half-turn about \\(O\\); when \\(|k| \\neq 1\\) it moves every point except \\(O\\) itself."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "A homothety centered at \\(O\\) with ratio 2 sends \\(A\\) to \\(A'\\) with \\(OA' = 12\\). Find \\(OA\\).<br><br>\\(OA = OA'/2 = 6\\)."
          }
        ]
      },
      {
        "h": "2. Homothetic Figures",
        "c": [
          {
            "t": "p",
            "v": "Two figures are <b>homothetic</b> if one is the image of the other under a homothety. Corresponding sides are parallel and proportional; corresponding points and the center are collinear. The center of a homothety sending circle \\(\\omega_1\\) to \\(omega_2\\) lies on the line of centers."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Two circles with radii 2 and 5 are externally tangent. Their external homothety center \\(H\\) lies on the line of centers such that \\(HO_1/HO_2 = 2/5\\). Where is \\(H\\)?<br><br>External center lies outside segment \\(O_1O_2\\) on the side of the smaller circle, with \\(HO_1 : HO_2 = 2 : 5\\). Since \\(O_1O_2 = 7\\), \\(HO_1 = \\frac{2}{3} \\cdot 7\\), \\(HO_2 = \\frac{5}{3} \\cdot 7\\) — careful: distances measured along the same ray."
          }
        ]
      },
      {
        "h": "3. Using Homothety in Problems",
        "c": [
          {
            "t": "p",
            "v": "When a figure is constructed by scaling a simpler one (e.g., two similar triangles with parallel corresponding sides), look for the hidden homothety. A <b>reduction</b> reduces a problem to its scaled copy, especially useful with incircles/excircles and tangent circles."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "In \\(\\triangle ABC\\), the midpoint triangle \\(A'B'C'\\) (joining side midpoints) is homothetic to \\(ABC\\) with center the centroid and ratio \\(-1/2\\). Verify \\(A'A : A\\text{centroid}\\) ratio.—By medians, the centroid divides each median \\(2 : 1\\); the midpoint triangle is the image under ratio \\(-1/2\\)."
          }
        ]
      },
      {
        "h": "4. Centers of Similitude of Two Circles",
        "c": [
          {
            "t": "p",
            "v": "Two noncongruent circles have an <b>internal</b> and an <b>external center of similitude</b> on the line of centers, dividing it in the ratio of the radii. They are the centers of the two homotheties mapping one circle to the other; all common tangents pass through these centers."
          },
          {
            "t": "d",
            "v": "O_{\\text{ext}}: \\; \\frac{O_1 X}{O_2 X} = \\frac{r_1}{r_2}"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Two circles of radii 3 and 5 are externally tangent. Find the external center of similitude.—On the line of centers outside the smaller circle, with \\(O_1X/O_2X = 3/5\\): if the centers are distance 8 apart, the external center is 12 units from the center of the radius-3 circle."
          }
        ]
      },
      {
        "h": "5. Homothety in Problem Solving",
        "c": [
          {
            "t": "p",
            "v": "Use homothety to: (1) relate a triangle to its median or orthic triangle, (2) reduce tangency problems to line-of-centers computations, (3) prove collinearity by showing points lie on the same homothety ray. A homothety maps circles to circles and preserves tangency."
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "The incircle of \\(\\triangle ABC\\) is tangent to sides at \\(D, E, F\\). The excircle opposite \\(A\\) is the image of the incircle under the homothety centered at \\(A\\) with ratio \\(\\frac{r_a}{r}\\) (signed).<br><br>Both circles are tangent to \\(AB\\) and \\(AC\\), so their homothety center is the vertex \\(A\\) where the common tangents meet."
          }
        ]
      }
    ]
  },
  {
    "id": "geo7-prac",
    "title": "Homothety — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "A homothety with center \\(O\\) and ratio 3 sends a segment of length 4 to one of length \\(\\underline{\\phantom{12}}\\).",
            "Lengths scale by \\(|k| = 3\\), so the image has length 12.",
            "12",
            [],
            "geo7-prac",
            1,
            "Geometry"
          ],
          [
            2,
            "A homothety with ratio \\(-2\\) sends \\(P\\) to \\(P'\\) with \\(OP' = 10\\). Find \\(OP\\).",
            "\\(OP = 10/2 = 5\\).",
            "5",
            [],
            "geo7-prac",
            1,
            "Geometry"
          ],
          [
            3,
            "Two squares of side 3 and 9 share the same center and orientation. Give the homothety ratio that sends one to the other.",
            "\\(k = 9/3 = 3\\) (or \\(1/3\\) the other way).",
            "3",
            [],
            "geo7-prac",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Under a homothety with center \\(O\\) ratio 2, the image of a circle of radius 5 has radius \\(\\underline{\\phantom{}}\\).",
            "Radii scale by \\(|k|\\), so radius 10.",
            "10",
            [],
            "geo7-prac",
            2,
            "Geometry"
          ],
          [
            5,
            "Triangle \\(ABC\\) and its image \\(A'B'C'\\) under a homothety with ratio 3 have corresponding sides parallel. The perimeter of \\(ABC\\) is 7. Find the perimeter of \\(A'B'C'\\).",
            "Perimeter scales by 3: \\(7 \\cdot 3 = 21\\).",
            "21",
            [],
            "geo7-prac",
            2,
            "Geometry"
          ],
          [
            6,
            "Two tangent circles of radii 3 and 6 touch externally at \\(T\\). What is the ratio of distances from the external homothety center to the two centers?",
            "\\(k = 6/3 = 2\\), so \\(HO_{\\text{small}} : HO_{\\text{large}} = 1 : 2\\).",
            "1:2",
            [],
            "geo7-prac",
            2,
            "Geometry"
          ],
          [
            7,
            "A homothety with center \\(O\\) and ratio \\(-1\\) is applied twice. What net transformation results?",
            "Each application is a half-turn; two half-turns compose to the identity.",
            "identity",
            [],
            "geo7-prac",
            2,
            "Geometry"
          ],
          [
            8,
            "In \\(\\triangle ABC\\) with centroid \\(G\\), what homothety centered at \\(G\\) sends \\(ABC\\) to the anticomplementary triangle (formed by lines through vertices parallel to opposite sides)?",
            "Anticomplementary triangle is the image under ratio \\(-2\\) centered at the centroid (each vertex maps to the opposite side).",
            "-2",
            [],
            "geo7-prac",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Three circles of equal radius are pairwise externally tangent. Show the center triangle is homothetic to the triangle formed by the three common external tangent intersections.",
            "Centers form a triangle; the tangent intersections lie on the external homothety centers of pairs. Since the circles are equal, all ratios are 1 in the direction of the external centers.",
            "1",
            [],
            "geo7-prac",
            3,
            "Geometry"
          ],
          [
            10,
            "Let \\(O\\) be the circumcenter of \\(\\triangle ABC\\) and \\(A'B'C'\\) the orthic triangle. If the incircle of \\(\\triangle ABC\\) is the image of the excircle under a homothety centered at the incenter, find the ratio.",
            "The incircle and excircle are tangent to the same lines; the homothety center is their tangency-vertex and the ratio is \\(\\frac{r}{r_a}\\) (signed).",
            "r/r_a",
            [],
            "geo7-prac",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "A homothety with ratio 2 maps a triangle of area 5 to its image. Find the image area.",
            "Areas scale by the square: \\(5 \\cdot 2^2 = 20\\).",
            "20"
          ],
          [
            12,
            "A homothety maps a circle of radius 7 to a circle of radius 21. Find the ratio.",
            "Radii scale linearly: \\(21/7 = 3\\).",
            "3"
          ],
          [
            13,
            "Two circles of radii 2 and 6 are externally tangent. Find the distance from the radius-2 circle's center to the external homothety center.",
            "The external center divides the centers' segment externally in the ratio of the radii: if \\(X\\) is distance \\(d\\) from the radius-2 center, \\(d/(d+8) = 2/6\\), so \\(d = 4\\).",
            "4"
          ],
          [
            14,
            "Two circles of radii 4 and 9 have external homothety center \\(X\\) with \\(XO_1 = 8\\), where \\(O_1\\) is the radius-4 center. Find the distance between the centers.",
            "\\(8/(8+d) = 4/9\\), so \\(72 = 32 + 4d\\) and \\(d = 10\\).",
            "10"
          ],
          [
            15,
            "A homothety centered at \\(O\\) with ratio 2 maps \\(A\\) to \\(A'\\), with \\(OA = 5\\). Find \\(OA'\\).",
            "\\(OA' = 2 \\cdot OA = 10\\).",
            "10"
          ],
          [
            16,
            "The incircle of \\(\\triangle ABC\\) has radius 3 and the excircle opposite \\(A\\) has radius 9; they are homothetic about \\(A\\). Find the ratio of the homothety (in magnitude).",
            "The homothety about \\(A\\) sends the incircle to the excircle, with ratio \\(r_a/r = 9/3 = 3\\).",
            "3"
          ],
          [
            17,
            "Two circles of radii 3 and 5 are internally tangent. How far is the internal homothety center from the point of tangency?",
            "Internally tangent circles have their homothety center at the tangency point: distance 0.",
            "0"
          ],
          [
            18,
            "A homothety maps \\(\\triangle ABC\\) to \\(\\triangle A'B'C'\\) with ratio 3. The sides of the image are each 3 times the originals. If the original perimeter is 20, find the image perimeter.",
            "Perimeter scales by the ratio: 60.",
            "60"
          ],
          [
            19,
            "Two circles of radii 4 and 9 are externally tangent. Find the length of their common external tangent.",
            "\\(\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{13^2 - 5^2} = 12\\).",
            "12"
          ],
          [
            20,
            "Two circles of radii 8 and 18 are externally tangent. Find the length of their common external tangent.",
            "\\(\\sqrt{26^2 - (18-8)^2} = \\sqrt{676 - 100} = 24\\).",
            "24"
          ],
          [
            21,
            "A homothety with ratio 3 maps a circle of radius 5. Find the image radius.",
            "Radii scale by 3: 15.",
            "15"
          ],
          [
            22,
            "A homothety with ratio 2 maps a triangle of area 5. Find the image area.",
            "Areas scale by \\(2^2=4\\): 20.",
            "20"
          ],
          [
            23,
            "Two circles of radii 2 and 6 are externally tangent. How far is the external homothety center from the radius-2 circle's center?",
            "\\(d/(d+8)=2/6\\), so \\(d=4\\).",
            "4"
          ],
          [
            24,
            "Two circles of radii 4 and 9 have external homothety center \\(X\\) with \\(XO_1=8\\) (\\(O_1\\) the radius-4 center). Find the center distance.",
            "\\(8/(8+d)=4/9\\), so \\(d=10\\).",
            "10"
          ],
          [
            25,
            "Incircle radius 3, excircle radius 9, homothetic about \\(A\\). Find the homothety ratio (magnitude).",
            "\\(9/3 = 3\\).",
            "3"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo8-lesson",
    "title": "Spiral Similarity — Lesson",
    "sub": "Rotations + dilations, Miquel points, angle chasing",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Definition",
        "c": [
          {
            "t": "p",
            "v": "A <b>spiral similarity</b> is a transformation that is a rotation about a point \\(O\\) followed by a homothety about the same \\(O\\) (or vice versa). It maps segments to segments with a constant ratio of lengths and constant angle between corresponding directions."
          },
          {
            "t": "d",
            "v": "AB' / AB = k, \\quad \\angle AOB = \\angle A'OB' = \\theta"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "A spiral similarity with ratio 2 and angle \\(90^\\circ\\) sends \\(AB\\) to \\(A'B'\\). If \\(AB = 5\\), find \\(A'B'\\).<br><br>\\(A'B' = k \\cdot AB = 10\\) (the angle doesn't affect length)."
          }
        ]
      },
      {
        "h": "2. Centers of Spiral Similarity",
        "c": [
          {
            "t": "p",
            "v": "Given two segments \\(AB\\) and \\(A'B'\\), there are exactly two spiral similarities sending one to the other. Their centers are the intersection points of the circumcircles of \\(AA'\\) and \\(BB'\\) (or of \\(AB'\\) and \\(A'B\\)). When \\(AB \\parallel A'B'\\) and the centers coincide, it degenerates to a homothety."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Segments \\(AB\\) and \\(A'B'\\) are parallel and congruent. The two spiral-similarity centers are at infinity — the transformation is a translation. Find the ratio.—The ratio is 1, the angle is \\(0^\\circ\\)."
          }
        ]
      },
      {
        "h": "3. Spiral Similarity in Olympiad Problems",
        "c": [
          {
            "t": "p",
            "v": "The <b>Miquel point</b> of a complete quadrilateral is the common point of the four circumcircles — a classic source of spiral similarities. Two spiral-similarities compose to a rotation by the sum of angles; use them to prove collinearity or concyclicity."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "In \\(\\triangle ABC\\), points \\(D, E\\) on \\(AB\\), \\(AC\\) with \\(AD = AE = 2\\). The spiral similarity centered at \\(A\\) sends \\(AB\\) to \\(AC\\) if and only if \\(AB = AC\\) (ratio 1).<br><br>Here \\(AD/AE = 1\\) but \\(AB/AC\\) need not equal 1, so the map is not a spiral similarity unless the triangle is isosceles."
          }
        ]
      },
      {
        "h": "4. Spiral Similarity of Two Segments",
        "c": [
          {
            "t": "p",
            "v": "For any two segments \\(AB\\) and \\(CD\\), there is a unique spiral similarity sending \\(A \\to C\\) and \\(B \\to D\\). Its center is the intersection of the circles through the four points that make \\(\\angle AXC = \\angle BXD\\) and ratio \\(AX/CX = BX/DX\\). If \\(A, B, C, D\\) are concyclic, the center is one of the two Miquel-type points."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "If \\(ABCD\\) is a cyclic quadrilateral, the spiral similarities sending \\(AB \\to DC\\) and \\(AD \\to BC\\) share the same center.<br><br>Their center is the Miquel point of the complete quadrilateral, and the two maps have reciprocal ratios."
          }
        ]
      },
      {
        "h": "5. Compositions of Spiral Similarities",
        "c": [
          {
            "t": "p",
            "v": "The composition of two spiral similarities with centers \\(O_1, O_2\\), angles \\(\\alpha_1, \\alpha_2\\), and ratios \\(r_1, r_2\\) is a spiral similarity with angle \\(\\alpha_1 + \\alpha_2\\) and ratio \\(r_1 r_2\\) (possibly a rotation or translation in degenerate cases). Compose maps to transfer points around a configuration."
          },
          {
            "t": "d",
            "v": "S_2 \\circ S_1: \\; \\text{angle } \\alpha_1 + \\alpha_2, \\; \\text{ratio } r_1 r_2"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Composing a rotation by \\(90^\\circ\\) with itself gives a half-turn (\\(180^\\circ\\)), and the ratio \\(1 \\cdot 1 = 1\\).<br><br>Special case of the composition rule with equal angles and unit ratios."
          }
        ]
      }
    ]
  },
  {
    "id": "geo8-prac",
    "title": "Spiral Similarity — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "A spiral similarity of ratio 4 and angle \\(60^\\circ\\) sends \\(XY\\) to \\(X'Y'\\). If \\(XY = 3\\), find \\(X'Y'\\).",
            "Length scales by 4: \\(X'Y' = 12\\).",
            "12",
            [],
            "geo8-prac",
            1,
            "Geometry"
          ],
          [
            2,
            "Two segments are parallel, same direction, lengths 5 and 15. What is the ratio of the homothety (degenerate spiral) mapping one to the other?",
            "\\(k = 15/5 = 3\\).",
            "3",
            [],
            "geo8-prac",
            1,
            "Geometry"
          ],
          [
            3,
            "A spiral similarity is a rotation by \\(120^\\circ\\) followed by a homothety ratio \\(1/2\\). If a segment of length 8 is mapped, what is its image length?",
            "Only the ratio matters for length: \\(8/2 = 4\\).",
            "4",
            [],
            "geo8-prac",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Segments \\(AB\\) and \\(CD\\) of lengths 6 and 10 are mapped by a spiral similarity with angle \\(45^\\circ\\). Find the ratio.",
            "Ratio \\(= 10/6 = 5/3\\).",
            "5/3",
            [],
            "geo8-prac",
            2,
            "Geometry"
          ],
          [
            5,
            "In \\(\\triangle ABC\\), \\(D\\) on \\(AB\\) with \\(AD = 2, DB = 4\\), and \\(E\\) on \\(AC\\) with \\(AE = 3, EC = 6\\). Show \\(DE \\parallel BC\\) using ratios, and give the homothety center.",
            "\\(AD/AB = 2/6 = 1/3 = AE/AC\\), so \\(DE \\parallel BC\\) by the intercept theorem; the center is \\(A\\), ratio \\(1/3\\).",
            "1/3",
            [],
            "geo8-prac",
            2,
            "Geometry"
          ],
          [
            6,
            "Two circles \\(\\omega_1, \\omega_2\\) intersect at \\(A, B\\). The tangent to \\(\\omega_1\\) at \\(A\\) meets \\(\\omega_2\\) again at \\(C\\). Show \\(\\triangle ABC\\) is isosceles when the two circles have equal radii.",
            "Equal radii → the spiral similarity centered at \\(A\\) sending \\(\\omega_1\\) to \\(\\omega_2\\) has ratio 1, so \\(AB = AC\\).",
            "1",
            [],
            "geo8-prac",
            2,
            "Geometry"
          ],
          [
            7,
            "A spiral similarity of ratio \\(r\\) maps segment \\(PQ\\) to \\(P'Q'\\). If it is applied twice, what is the net ratio and rotation?",
            "Ratio \\(r^2\\), rotation \\(2\\theta\\) (composition adds angles, multiplies ratios).",
            "r^2",
            [],
            "geo8-prac",
            2,
            "Geometry"
          ],
          [
            8,
            "In \\(\\triangle ABC\\) with \\(\\angle A = 60^\\circ\\), points \\(P, Q\\) on \\(AB, AC\\) satisfy \\(AP/AB = AQ/AC = 1/3\\). Show \\(PQ\\) is \\(1/3\\) of \\(BC\\) using a spiral similarity centered at \\(A\\).",
            "The map centered at \\(A\\) ratio \\(1/3\\) rotation \\(0\\) sends \\(B \\to P, C \\to Q\\), so \\(PQ = BC/3\\).",
            "1/3",
            [],
            "geo8-prac",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Given \\(AB\\) and \\(CD\\) on a line with \\(AB \\parallel CD\\) (opposite directions), describe the two spiral-similarity centers.",
            "Centers lie on the line: internal center (between the two segments) for the same-direction map, external center outside for the opposite.",
            "2 centers",
            [],
            "geo8-prac",
            3,
            "Geometry"
          ],
          [
            10,
            "Prove: if \\(A, B, C, D\\) are concyclic, then the spiral similarity centered at the Miquel point of \\(ABCD\\) sends \\(AB\\) to \\(CD\\) and \\(BC\\) to \\(DA\\) simultaneously.",
            "A cyclic quadrilateral has two spiral similarities centered at the intersection of the two circles through opposite pairs; the Miquel point is the common center of those two maps.",
            "1",
            [],
            "geo8-prac",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "A spiral similarity with center \\(O\\) maps \\(A\\) to \\(A'\\) and \\(B\\) to \\(B'\\). If \\(OA = 4\\) and \\(OA' = 6\\), find the ratio of the spiral similarity.",
            "Every distance from the center scales by the same ratio: \\(6/4 = 3/2\\).",
            "3/2"
          ],
          [
            12,
            "A rotation by \\(90^\\circ\\) is composed with a homothety of ratio 2. The result is a spiral similarity; find its ratio.",
            "The ratio is the product: 2.",
            "2"
          ],
          [
            13,
            "Segments \\(AB\\) and \\(CD\\) are parallel with \\(AB = 2\\) and \\(CD = 5\\). Find the ratio of the spiral similarity sending \\(AB\\) to \\(CD\\).",
            "Parallel segments are mapped by a (degenerate) spiral similarity whose ratio is \\(CD/AB = 5/2\\).",
            "5/2"
          ],
          [
            14,
            "A spiral similarity about \\(O\\) with angle \\(45^\\circ\\) and ratio 2 maps \\(P\\) to \\(P'\\), with \\(OP = 4\\). Find \\(OP'\\).",
            "The angle does not affect lengths: \\(OP' = 2 \\cdot 4 = 8\\).",
            "8"
          ],
          [
            15,
            "Two spiral similarities have ratios 3 and 4. Find the ratio of their composition.",
            "Ratios multiply: \\(3 \\cdot 4 = 12\\).",
            "12"
          ],
          [
            16,
            "Two spiral similarities have angles \\(30^\\circ\\) and \\(50^\\circ\\). Find the angle of their composition.",
            "Angles add: \\(80^\\circ\\).",
            "80"
          ],
          [
            17,
            "In cyclic quadrilateral \\(ABCD\\), the spiral similarity about the Miquel point sends \\(AB\\) to \\(DC\\). If \\(AB = 4\\) and \\(DC = 6\\), find the ratio.",
            "The ratio is \\(DC/AB = 6/4 = 3/2\\).",
            "3/2"
          ],
          [
            18,
            "A homothety of ratio 3 maps a triangle with side lengths 5 and 7 to a similar triangle. Find the larger triangle's side corresponding to 7.",
            "\\(3 \\cdot 7 = 21\\).",
            "21"
          ],
          [
            19,
            "A spiral similarity maps chord \\(AB\\) of a circle to chord \\(A'B'\\) of a concentric circle, with \\(AB = 6\\) and \\(A'B' = 15\\). Find the ratio.",
            "\\(15/6 = 5/2\\).",
            "5/2"
          ],
          [
            20,
            "Two spiral similarities, one with angle \\(60^\\circ\\) and one with angle \\(-20^\\circ\\), are composed. Find the resulting angle.",
            "Angles add: \\(60 - 20 = 40^\\circ\\).",
            "40"
          ],
          [
            21,
            "A spiral similarity sends a segment of length 4 to one of length 10. Find its ratio.",
            "10/4 = 5/2.",
            "5/2"
          ],
          [
            22,
            "Two spiral similarities have ratios 2 and 3. Find the ratio of their composition.",
            "\\(2\\cdot3 = 6\\).",
            "6"
          ],
          [
            23,
            "In cyclic quadrilateral \\(ABCD\\), the spiral sending \\(AB\\to DC\\) has ratio 2. What ratio does the spiral sending \\(AD\\to BC\\) have?",
            "Reciprocal: 1/2.",
            "1/2"
          ],
          [
            24,
            "A spiral similarity with ratio 2 and angle \\(90^\\circ\\) is composed with itself. Find the resulting ratio and angle.",
            "Ratio \\(2\\cdot2=4\\), angle \\(180^\\circ\\) (half-turn).",
            "4"
          ],
          [
            25,
            "A spiral similarity maps \\(\\triangle ABC\\) to a similar triangle with perimeter 3 times larger. Find the ratio.",
            "3.",
            "3"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo9-lesson",
    "title": "Inversion — Lesson",
    "sub": "Circles to lines, orthogonal circles, inversion centers",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Definition",
        "c": [
          {
            "t": "p",
            "v": "<b>Inversion</b> in a circle with center \\(O\\) and radius \\(R\\) sends a point \\(P \\neq O\\) to \\(P'\\) on ray \\(OP\\) with:"
          },
          {
            "t": "d",
            "v": "OP \\cdot OP' = R^2"
          },
          {
            "t": "p",
            "v": "Points inside map outside, and vice versa; the circle itself is fixed pointwise. Inversion is an <b>involution</b> (inverting twice returns \\(P\\)). It preserves angles (conformal) but generally does not preserve distances."
          }
        ]
      },
      {
        "h": "2. Lines and Circles Under Inversion",
        "c": [
          {
            "t": "p",
            "v": "A line not through \\(O\\) inverts to a circle through \\(O\\) (whose diameter is \\(O\\) and the inverse of the foot of the perpendicular). A line through \\(O\\) maps to itself. A circle through \\(O\\) maps to a line not through \\(O\\). A circle not through \\(O\\) maps to another circle not through \\(O\\)."
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Inversion in a circle of radius 1. Point \\(P\\) with \\(OP = 4\\) maps to \\(P'\\) with \\(OP' = ?\\).<br><br>\\(OP' = 1/4\\)."
          }
        ]
      },
      {
        "h": "3. Orthogonal Circles and the Inversion Center",
        "c": [
          {
            "t": "p",
            "v": "A circle is fixed (as a set) under inversion iff it is orthogonal to the inversion circle. Two circles tangent at \\(O\\) map to parallel lines, a fact used to prove tangency/concurrency of circles."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "Invert the configuration of two tangent circles at their point of tangency \\(T\\): they become two parallel lines. Conclude any circle tangent to both at \\(T\\) becomes a line parallel to those, proving tangency becomes parallelism.—A standard technique for tangency problems."
          }
        ]
      },
      {
        "h": "4. Choosing the Inversion",
        "c": [
          {
            "t": "p",
            "v": "Pick the inversion center to simplify the configuration: invert about a point where many circles pass through (they become lines), or about the tangency point of two circles (they become parallel lines). The radius only affects scale, so choose \\(r = 1\\) unless a specific circle must be fixed."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Invert about the tangency point of two tangent circles. They become two parallel lines, and any circle tangent to both becomes a circle between the lines.<br><br>Tangency is preserved, so the problem reduces to a strip problem."
          }
        ]
      },
      {
        "h": "5. Inversion and Ptolemy",
        "c": [
          {
            "t": "p",
            "v": "Inversion gives a quick proof of <b>Ptolemy’s theorem</b>: for a cyclic quadrilateral, \\(AC \\cdot BD = AB \\cdot CD + AD \\cdot BC\\). Invert about \\(A\\) with any radius; the cyclic points map to collinear points, and the distance formula for inverse points yields the identity."
          },
          {
            "t": "d",
            "v": "AC \\cdot BD = AB \\cdot CD + AD \\cdot BC"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "Inverting a line not through the center gives a circle through the center; what is its diameter?<br><br>If the line is distance \\(d\\) from the inversion center and radius is \\(r\\), the image circle has diameter \\(r^2/d\\)."
          }
        ]
      }
    ]
  },
  {
    "id": "geo9-prac",
    "title": "Inversion — Practice",
    "sub": "10 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Inversion radius 3. Point \\(P\\) at \\(OP = 6\\) maps to \\(P'\\) with \\(OP' = ?\\).",
            "\\(OP' = 9/6 = 3/2\\).",
            "3/2",
            [],
            "geo9-prac",
            1,
            "Geometry"
          ],
          [
            2,
            "Inversion radius 2. Point \\(P'\\) at \\(OP' = 1/2\\) is the image of \\(P\\). Find \\(OP\\).",
            "\\(OP = 4/(1/2) = 8\\).",
            "8",
            [],
            "geo9-prac",
            1,
            "Geometry"
          ],
          [
            3,
            "A line through the inversion center \\(O\\) maps to \\(\\underline{\\phantom{}}\\).",
            "Itself (pointwise fixed by inversion).",
            "itself",
            [],
            "geo9-prac",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Inversion in the unit circle maps a circle of radius 2 centered at distance 3 from \\(O\\) to another circle. Find its radius.",
            "Use \\(R' = \\frac{R}{|d^2 - R^2|} = \\frac{2}{9-4} = 2/5\\).",
            "2/5",
            [],
            "geo9-prac",
            2,
            "Geometry"
          ],
          [
            5,
            "A line at distance 2 from \\(O\\) inverts (unit circle) into a circle. Find its diameter.",
            "The image circle has diameter \\(1/2 \\cdot 1 = 1/2\\)? No: distance to \\(O\\) is 2, so \\(O\\) to foot is \\(2\\), inverse is \\(1/2\\), diameter = 1.",
            "1",
            [],
            "geo9-prac",
            2,
            "Geometry"
          ],
          [
            6,
            "Two circles tangent at \\(O\\) are inverted at \\(O\\). What do they become?",
            "Two parallel lines (they no longer meet).",
            "parallel lines",
            [],
            "geo9-prac",
            2,
            "Geometry"
          ],
          [
            7,
            "Inversion is conformal: it preserves \\(\\underline{\\phantom{}}\\).",
            "Angles (it is angle-preserving).",
            "angles",
            [],
            "geo9-prac",
            2,
            "Geometry"
          ],
          [
            8,
            "Inversion radius \\(R = 5\\). Point at \\(OP = 10\\) maps to \\(P'\\). How far is \\(P'\\) from \\(O\\)?",
            "\\(25/10 = 5/2\\).",
            "5/2",
            [],
            "geo9-prac",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Prove: the image of a line \\(\\ell\\) not through \\(O\\) under inversion is a circle through \\(O\\) whose center lies on the perpendicular from \\(O\\) to \\(\\ell\\).",
            "Let \\(H\\) be foot of perpendicular from \\(O\\), \\(H'\\) its inverse. The image is the circle with diameter \\(OH'\\).",
            "circle through O",
            [],
            "geo9-prac",
            3,
            "Geometry"
          ],
          [
            10,
            "Use inversion to prove: if two circles are orthogonal, they intersect at right angles.",
            "Two orthogonal circles are fixed (as sets) under inversion in the other's circle. The tangent lines at an intersection are the images of each other, so the angle between tangents equals the angle between their images — 90°.",
            "90",
            [],
            "geo9-prac",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 4: Challenge (AIME 1-5)",
        "probs": [
          [
            11,
            "An inversion with radius 3 maps a point at distance 6 from the center to a point at distance \\(d\\). Find \\(d\\).",
            "\\(OP \\cdot OP' = r^2\\), so \\(6d = 9\\) and \\(d = 3/2\\).",
            "3/2"
          ],
          [
            12,
            "Inversion of radius 2 sends the circle with diameter \\(OP\\) (where \\(OP = 8\\)) to a line. Find the distance from \\(O\\) to that line.",
            "A circle through \\(O\\) with diameter \\(OP\\) maps to a line at distance \\(r^2/(2R) = 4/8 = 1/2\\).",
            "1/2"
          ],
          [
            13,
            "Inversion with radius 5 sends a line at distance 3 from the center to a circle. Find its radius.",
            "\\(R = r^2/(2d) = 25/6\\).",
            "25/6"
          ],
          [
            14,
            "A point and its inverse lie at distances 4 and 9 from the center. Find the inversion radius.",
            "\\(r^2 = 4 \\cdot 9 = 36\\), so \\(r = 6\\).",
            "6"
          ],
          [
            15,
            "Inversion with radius 7 sends a circle of radius 2 whose center is 5 from \\(O\\) to a circle. Find the image radius.",
            "\\(R' = \\dfrac{r^2 R}{|d^2 - R^2|} = \\dfrac{49 \\cdot 2}{25 - 4} = \\dfrac{98}{21} = \\dfrac{14}{3}\\).",
            "14/3"
          ],
          [
            16,
            "Inversion with radius 2 sends a circle of radius 1 centered 3 from \\(O\\) to a circle. Find the image radius.",
            "\\(R' = \\dfrac{4 \\cdot 1}{9 - 1} = \\dfrac{4}{8} = \\dfrac12\\).",
            "1/2"
          ],
          [
            17,
            "A circle with diameter 10 passes through the inversion center, and the inversion radius is 5. Find the distance from \\(O\\) to the image line.",
            "\\(r^2/(2R) = 25/10 = 5/2\\).",
            "5/2"
          ],
          [
            18,
            "Inversion with radius 6 maps a point \\(P\\) at distance 9 to \\(P'\\). Find \\(OP \\cdot OP'\\).",
            "\\(OP \\cdot OP' = r^2 = 36\\).",
            "36"
          ],
          [
            19,
            "Inverse points \\(P, P'\\) satisfy \\(OP = 2\\), \\(OP' = 8\\). Find the inversion radius.",
            "\\(r^2 = 2 \\cdot 8 = 16\\), so \\(r = 4\\).",
            "4"
          ],
          [
            20,
            "Use inversion to derive Ptolemy. A cyclic quadrilateral has \\(AB = 3\\), \\(BC = 4\\), \\(CD = 5\\), \\(DA = 6\\). Find \\(AC \\cdot BD\\).",
            "Ptolemy: \\(AC \\cdot BD = AB \\cdot CD + BC \\cdot DA = 15 + 24 = 39\\).",
            "39"
          ],
          [
            21,
            "Inversion of radius 2 sends a point 5 units from the center to a point at distance \\(\\underline{\\phantom{}}\\).",
            "\\(R^2/d = 4/5\\).",
            "4/5"
          ],
          [
            22,
            "Inversion of radius 3 sends a point 6 units from the center to a point at distance \\(\\underline{\\phantom{}}\\).",
            "\\(9/6 = 3/2\\).",
            "3/2"
          ],
          [
            23,
            "A circle of radius 2 through the center of an inversion of radius 6 maps to a line. Find the line's distance from the center.",
            "\\(R^2/(2r) = 36/4 = 9\\).",
            "9"
          ],
          [
            24,
            "Inversion of radius 10 sends a point at distance 25 to a point at distance \\(\\underline{\\phantom{}}\\).",
            "\\(100/25 = 4\\).",
            "4"
          ],
          [
            25,
            "A point on the inversion circle (radius 4, point at distance 4) maps to itself. What is its image distance?",
            "Fixed: 4.",
            "4"
          ]
        ]
      }
    ]
  },
  {
    "id": "coord-lesson",
    "title": "Coordinate Geometry & Bashing — Lesson",
    "sub": "Cartesian, barycentric, and complex methods",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Cartesian Setup",
        "c": [
          {
            "t": "p",
            "v": "Place figures conveniently: put a triangle with \\(A = (0,0)\\), \\(B = (c, 0)\\), \\(C = (b\\cos A, b\\sin A)\\). Then use the distance formula, midpoint, and section formula to compute the desired ratio or locus directly."
          },
          {
            "t": "d",
            "v": "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "Find the centroid of \\((0,0), (4,0), (1,3)\\).<br><br>\\(G = ((0+4+1)/3, (0+0+3)/3) = (5/3, 1)\\)."
          }
        ]
      },
      {
        "h": "2. Barycentric Coordinates",
        "c": [
          {
            "t": "p",
            "v": "A point \\(P\\) in \\(\\triangle ABC\\) is written \\((x : y : z)\\) with normalized masses \\(x + y + z = 1\\). The barycentric coordinates equal the ratios of subtriangle areas: \\((\\frac{[PBC]}{[ABC]} : \\frac{[PCA]}{[ABC]} : \\frac{[PAB]}{[ABC]})\\)."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "The centroid has barycentrics \\((1:1:1)\\).<br><br>Equal areas → equal coordinates."
          }
        ]
      },
      {
        "h": "3. Complex Numbers as Coordinates",
        "c": [
          {
            "t": "p",
            "v": "Identify the plane with \\(\\mathbb{C}\\). A triangle is equilateral iff \\(a + \\omega b + \\omega^2 c = 0\\) with \\(\\omega\\) a cube root of unity. Cyclicity and perpendicularity have clean complex criteria: \\(\\frac{(a-b)(c-d)}{(a-d)(c-b)} \\in \\mathbb{R}\\) for concyclicity of \\(a,b,c,d\\)."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Show \\((0, 1), (1, 0), (0, -1)\\) are concyclic using the complex criterion.—They all lie on the unit circle: \\(|z| = 1\\) is a circle."
          }
        ]
      },
      {
        "h": "4. Lines and Circles in Coordinates",
        "c": [
          {
            "t": "p",
            "v": "Line forms: point-slope \\(y - y_1 = m(x - x_1)\\), two-point, and general \\(Ax + By + C = 0\\). The circle with center \\((h,k)\\) and radius \\(r\\) is \\((x-h)^2 + (y-k)^2 = r^2\\). Distance from point \\((x_0, y_0)\\) to line \\(Ax + By + C = 0\\) is \\(\\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}\\)."
          },
          {
            "t": "d",
            "v": "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "Find the circle through \\((0,0), (4,0), (0,3)\\).<br><br>Right triangle: hypotenuse from \\((4,0)\\) to \\((0,3)\\), midpoint \\((2, 3/2)\\), radius \\(5/2\\)."
          }
        ]
      },
      {
        "h": "5. Barycentric Coordinates in Depth",
        "c": [
          {
            "t": "p",
            "v": "A point with barycentrics \\((x:y:z)\\), \\(x+y+z=1\\), equals \\(P = xA + yB + zC\\) as a vector. On cevian \\(A D\\) with \\(D\\) on \\(BC\\), \\(D = (0 : m : n)\\). The incenter is \\((a : b : c)\\) and the centroid \\((1:1:1)\\). Ratios along a cevian convert to mass points."
          },
          {
            "t": "d",
            "v": "P = xA + yB + zC, \\qquad I = \\frac{aA + bB + cC}{a+b+c}"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "If \\(D\\) is the midpoint of \\(BC\\), find where the cevian \\(AD\\) meets \\(BG\\) (G the centroid).<br><br>In barycentrics \\(AD\\) is \\((t : u : u)\\) and the median from \\(B\\) is \\((s : v : s)\\); intersection solves \\(t = s, u = v\\), giving the centroid \\((1:1:1)\\) at \\(2:1\\) from the vertex."
          }
        ]
      },
      {
        "h": "6. Complex Bashing Toolkit",
        "c": [
          {
            "t": "p",
            "v": "Place the circumcircle on the unit circle. Then: reflection of \\(H\\) over a side's midpoint, the nine-point center \\(\\frac{a+b+c}{2} + \\dots\\), and orthocenter \\(h = a + b + c\\) (for points on the unit circle) come from vector algebra. Angle-bisector and perpendicular criteria reduce to ratios of complex numbers being real or purely imaginary."
          },
          {
            "t": "d",
            "v": "h = a + b + c \\; (a, b, c \\text{ on the unit circle})"
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "For \\(a, b, c\\) on the unit circle, verify \\(h = a + b + c\\) makes \\(AH \\perp BC\\).<br><br>\\(\\frac{h-a}{b-c} = \\frac{b+c}{b-c}\\); with \\(\\bar b = 1/b\\), \\(\\bar b c = \\frac{c}{b}\\), and \\(\\overline{\\frac{b+c}{b-c}} = -\\frac{b+c}{b-c}\\), so it is purely imaginary: perpendicular. ✓"
          }
        ]
      }
    ]
  },
  {
    "id": "coord-practice",
    "title": "Coordinate Geometry — Practice",
    "sub": "20 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Distance between \\((1, 2)\\) and \\((4, 6)\\).",
            "\\(\\sqrt{3^2 + 4^2} = 5\\).",
            "5",
            [],
            "coord-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Midpoint of \\((0,0)\\) and \\((6, 8)\\).",
            "\\((3, 4)\\).",
            "(3,4)",
            [],
            "coord-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "Centroid of \\((0,0), (3,0), (0,6)\\).",
            "\\((1, 2)\\).",
            "(1,2)",
            [],
            "coord-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Find the point on the x-axis equidistant from \\((0,1)\\) and \\((4,1)\\).",
            "By symmetry \\((2, 0)\\): distances to both equal \\(\\sqrt5\\).",
            "(2,0)",
            [],
            "coord-practice",
            2,
            "Geometry"
          ],
          [
            5,
            "Area of triangle with vertices \\((0,0), (3,0), (0,4)\\).",
            "\\(\\frac12 \\cdot 3 \\cdot 4 = 6\\).",
            "6",
            [],
            "coord-practice",
            2,
            "Geometry"
          ],
          [
            6,
            "The point dividing \\(A(0,0)\\) to \\(B(6,3)\\) in ratio \\(2:1\\).",
            "\\((4, 2)\\).",
            "(4,2)",
            [],
            "coord-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "Show \\((0,0), (2,2), (4,0), (2,-2)\\) form a square: side length?",
            "Distance between adjacent vertices \\(=\\sqrt{8} = 2\\sqrt2\\).",
            "2sqrt2",
            [],
            "coord-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "Circumcenter of \\((0,0), (2,0), (0,2)\\).",
            "\\((1, 1)\\).",
            "(1,1)",
            [],
            "coord-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Find the locus of points equidistant from \\((0,0)\\) and \\((4,0)\\).",
            "The perpendicular bisector \\(x = 2\\).",
            "x=2",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            10,
            "Using coordinates, verify the median from \\(A = (0,0)\\) of triangle with \\(B = (6,0)\\), \\(C = (0,8)\\) has length equal to half the hypotenuse.",
            "Midpoint of BC is \\((3,4)\\), distance from (0,0) is 5; hypotenuse BC = 10. True.",
            "5",
            [],
            "coord-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Challenge",
        "probs": [
          [
            11,
            "Reflect \\((2,3)\\) across the \\(y\\)-axis.",
            "\\((-2, 3)\\).",
            "(-2,3)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "Rotate \\((1,0)\\) by \\(90^\\circ\\) counterclockwise about the origin.",
            "\\((0, 1)\\).",
            "(0,1)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "Find the slope of the line through \\((1,1)\\) and \\((3,5)\\).",
            "\\((5-1)/(3-1) = 2\\).",
            "2",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "Find the distance from \\((2,0)\\) to the line \\(y = x\\).",
            "\\(\\frac{|2 - 0|}{\\sqrt2} = \\sqrt2\\).",
            "√2|sqrt2|sqrt{2}",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "Find the point on the \\(x\\)-axis equidistant from \\((0,1)\\) and \\((4,3)\\).",
            "\\((x,0)\\): \\(x^2 + 1 = (x-4)^2 + 9\\), so \\(8x = 24\\), \\(x = 3\\).",
            "(3,0)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "Find the point on the \\(y\\)-axis equidistant from \\((0,0)\\) and \\((4,2)\\).",
            "\\((0,y)\\): \\(y^2 = 16 + (y-2)^2\\), so \\(4y = 20\\), \\(y = 5\\).",
            "(0,5)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "Find the area of the triangle with vertices \\((0,0), (5,0), (2,4)\\).",
            "\\(\\frac12 \\cdot 5 \\cdot 4 = 10\\).",
            "10",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "Find the circumcenter of the triangle \\((0,0), (4,0), (0,6)\\).",
            "Right triangle: circumcenter is the midpoint of the hypotenuse, \\((2,3)\\).",
            "(2,3)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "Find the perpendicular bisector of the segment from \\((0,0)\\) to \\((6,0)\\).",
            "Vertical line through the midpoint: \\(x = 3\\).",
            "x=3",
            [],
            "coord-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "Using coordinates, find the centroid of \\((0,0), (6,0), (0,9)\\).",
            "Average of coordinates: \\((2, 3)\\).",
            "(2,3)",
            [],
            "coord-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 5: Challenge (AIME 1-5)",
        "probs": [
          [
            21,
            "Find the distance between the points \\((3,5)\\) and \\((-1,2)\\).",
            "\\(\\sqrt{(3+1)^2 + (5-2)^2} = \\sqrt{16 + 9} = 5\\).",
            "5"
          ],
          [
            22,
            "Find the area of the triangle with vertices \\((0,0), (6,0), (2,5)\\).",
            "Base 6, height 5: area \\(= \\tfrac12 \\cdot 6 \\cdot 5 = 15\\).",
            "15"
          ],
          [
            23,
            "How many intersection points does the line \\(y = 3\\) have with the circle \\(x^2 + y^2 = 25\\)?",
            "The line is distance 3 from the center, less than the radius 5: 2 intersections.",
            "2"
          ],
          [
            24,
            "Find the squared distance between the parallel lines \\(y = 3x + 2\\) and \\(y = 3x - 8\\).",
            "Distance squared \\(= \\dfrac{(2 - (-8))^2}{3^2 + 1^2} = \\dfrac{100}{10} = 10\\).",
            "10"
          ],
          [
            25,
            "Find the x-coordinate of the midpoint of \\((2,3)\\) and \\((8,-1)\\).",
            "\\((2+8)/2 = 5\\).",
            "5"
          ],
          [
            26,
            "Find the x-coordinate of the center of the circle through \\((0,0), (4,0), (0,6)\\).",
            "The center is on the perpendicular bisector of \\((0,0)-(4,0)\\), so \\(x = 2\\).",
            "2"
          ],
          [
            27,
            "Find the slope of the line through \\((1,2)\\) and \\((4,11)\\).",
            "\\((11-2)/(4-1) = 9/3 = 3\\).",
            "3"
          ],
          [
            28,
            "The distance between \\((2,4)\\) and \\((5,k)\\) is 5. Find the larger possible value of \\(k\\).",
            "\\(9 + (k-4)^2 = 25\\), so \\((k-4)^2 = 16\\) and \\(k = 0\\) or 8; larger is 8.",
            "8"
          ],
          [
            29,
            "Find the area of the triangle with vertices \\((1,2), (4,6), (7,2)\\).",
            "Base \\((1,2)-(7,2)\\) is 6, height is 4: area \\(= 12\\).",
            "12"
          ],
          [
            30,
            "Find the distance from the point \\((1,1)\\) to the line \\(3x + 4y = 10\\).",
            "\\(\\dfrac{|3+4-10|}{\\sqrt{3^2+4^2}} = \\dfrac{3}{5}\\).",
            "3/5"
          ],
          [
            31,
            "Find the distance between (1,2) and (4,6).",
            "\\sqrt{3^2+4^2} = 5.",
            "5"
          ],
          [
            32,
            "Find the midpoint of (0,0) and (6,8).",
            "\\((3,4)\\).",
            "(3,4)|3,4"
          ],
          [
            33,
            "The line through (0,1) and (2,5) has equation \\(y=2x+1\\). Find \\(y\\) at \\(x=3\\).",
            "7.",
            "7"
          ],
          [
            34,
            "For \\(y=x^2-4x+3\\), find the y-coordinate of the vertex.",
            "Vertex at \\(x=2\\), \\(y=-1\\).",
            "-1"
          ],
          [
            35,
            "Does (3,4) lie on \\(x^2+y^2=25\\)?",
            "\\(9+16=25\\), yes.",
            "yes"
          ]
        ]
      }
    ]
  },
  {
    "id": "lemma-lesson",
    "title": "Classical Lemmas — Lesson",
    "sub": "Euler line, Feuerbach, and key olympiad lemmas",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. The Euler Line",
        "c": [
          {
            "t": "p",
            "v": "In any triangle, the <b>circumcenter</b> \\(O\\), <b>centroid</b> \\(G\\), and <b>orthocenter</b> \\(H\\) are collinear, and \\(G\\) divides \\(OH\\) in ratio \\(1 : 2\\): \\(\\overrightarrow{GH} = 2 \\overrightarrow{OG}\\)."
          },
          {
            "t": "d",
            "v": "O, G, H \\text{ collinear}, \\quad \\overrightarrow{GH} = -2 \\overrightarrow{GO}"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "In \\(\\triangle ABC\\), \\(O = (0,0), G = (1,1)\\). Find \\(H\\).<br><br>\\(H = 3G - 2O = (3, 3)\\)."
          }
        ]
      },
      {
        "h": "2. Nine-Point Circle",
        "c": [
          {
            "t": "p",
            "v": "The midpoints of the sides, the feet of the altitudes, and the midpoints of \\(AH, BH, CH\\) all lie on one circle: the <b>nine-point circle</b>, centered at the midpoint of \\(OH\\) with radius \\(R/2\\)."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "If the circumradius is 10, the nine-point circle has radius 5.<br><br>Nine-point radius \\(= R/2 = 5\\)."
          }
        ]
      },
      {
        "h": "3. Feuerbach's Theorem",
        "c": [
          {
            "t": "p",
            "v": "<b>Feuerbach's theorem</b>: the nine-point circle is internally tangent to the incircle and externally tangent to each of the three excircles. This tangency point is the <i>Feuerbach point</i>."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "In a triangle with inradius \\(r = 3\\) and nine-point radius \\(5\\), the incircle is internally tangent: distance between centers \\(= 5 - 3 = 2\\).<br><br>Feuerbach: centers are 2 apart."
          }
        ]
      },
      {
        "h": "4. The Simson Line",
        "c": [
          {
            "t": "p",
            "v": "<b>Simson's theorem:</b> for a point \\(P\\) on the circumcircle of \\(\\triangle ABC\\), the feet of the perpendiculars from \\(P\\) to the three sides \\(AB, BC, CA\\) are collinear. The line is the <b>Simson line</b> of \\(P\\)."
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "When is the Simson line of \\(P\\) a side of the triangle?<br><br>When \\(P\\) is a vertex: two of the feet coincide at that vertex and the third is the foot from it, so the Simson line is the side opposite."
          }
        ]
      },
      {
        "h": "5. Euler's Formula and Inequality",
        "c": [
          {
            "t": "p",
            "v": "For a triangle with circumcenter \\(O\\), incenter \\(I\\), circumradius \\(R\\), inradius \\(r\\), and distance \\(d = OI\\): <b>Euler's formula</b> \\(OI^2 = R^2 - 2Rr\\). Since \\(OI^2 \\ge 0\\), this gives <b>Euler's inequality</b> \\(R \\ge 2r\\), with equality iff equilateral."
          },
          {
            "t": "d",
            "v": "OI^2 = R^2 - 2Rr \\;\\Longrightarrow\\; R \\ge 2r"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "A triangle has \\(R = 5\\) and \\(r = 2\\). Find \\(OI\\).<br><br>\\(OI^2 = 25 - 20 = 5\\), so \\(OI = \\sqrt5\\)."
          }
        ]
      },
      {
        "h": "6. The Butterfly Theorem",
        "c": [
          {
            "t": "p",
            "v": "<b>Butterfly theorem:</b> let \\(M\\) be the midpoint of a chord \\(PQ\\) of a circle, and draw chords \\(AB\\) and \\(CD\\) through \\(M\\). If \\(AD\\) meets \\(PQ\\) at \\(X\\) and \\(BC\\) meets \\(PQ\\) at \\(Y\\), then \\(MX = MY\\)."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "In the butterfly configuration, why is the result independent of how \\(AB, CD\\) are drawn?<br><br>Power of a point plus similar triangles force \\(MX = MY\\) purely from \\(PM = MQ\\), so the choice of chords is irrelevant."
          }
        ]
      }
    ]
  },
  {
    "id": "lemma-practice",
    "title": "Classical Lemmas — Practice",
    "sub": "20 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "In \\(\\triangle ABC\\), circumcenter O, centroid G, orthocenter H are collinear. The line is called the \\(\\underline{\\phantom{}}\\) line.",
            "Euler line.",
            "Euler line",
            [],
            "lemma-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "The nine-point circle has radius half the circumradius. If \\(R = 8\\), nine-point radius?",
            "\\(4\\).",
            "4",
            [],
            "lemma-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "How many points define the nine-point circle (name the type)?",
            "Side midpoints, altitude feet, and AH/BH/CH midpoints.",
            "9",
            [],
            "lemma-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "If \\(OG = 2\\), find \\(GH\\).",
            "\\(GH = 2 \\cdot OG = 4\\).",
            "4",
            [],
            "lemma-practice",
            2,
            "Geometry"
          ],
          [
            5,
            "In the right triangle with circumradius 5, the orthocenter is at the right-angle vertex. Where is O?",
            "O is the midpoint of the hypotenuse (circumcenter), radius 5.",
            "hypotenuse midpoint",
            [],
            "lemma-practice",
            2,
            "Geometry"
          ],
          [
            6,
            "The nine-point circle passes through the feet of the altitudes and the \\(\\underline{\\phantom{}}\\) of the sides.",
            "Midpoints of the sides.",
            "side midpoints",
            [],
            "lemma-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "Feuerbach: the nine-point circle is tangent to how many circles (counting incircle and excircles)?",
            "4 circles: incircle + 3 excircles.",
            "4",
            [],
            "lemma-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "The distance between the incenter I and nine-point center N is given by Feuerbach as \\(R/2 - r\\)? Justify.",
            "Internal tangency: \\(IN = R/2 - r\\).",
            "R/2 - r",
            [],
            "lemma-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "Prove that the midpoint of the orthocenter and a vertex lies on the nine-point circle.",
            "This is true by definition—the nine-point circle passes through AH/2, BH/2, CH/2. Since angle at that point subtends a side through the altitude foot, it is a right angle, confirming concyclicity.",
            "proven",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            10,
            "In any triangle, show the Euler line contains the incenter only for isosceles triangles.",
            "For a scalene triangle, \\(I\\) lies on \\(OH\\) only if the triangle is isosceles (standard lemma).",
            "isosceles",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Challenge",
        "probs": [
          [
            11,
            "The circumcenter of a right triangle is the midpoint of its ____.",
            "Hypotenuse.",
            "hypotenuse",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "The orthocenter of an acute triangle lies ____ the triangle (inside or outside).",
            "Inside.",
            "inside",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "If the circumradius is \\(10\\), what is the nine-point circle radius?",
            "\\(R/2 = 5\\).",
            "5",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "The Euler line is degenerate (O, G, H coincide) for which kind of triangle?",
            "Equilateral.",
            "equilateral",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "In an equilateral triangle, how many distinct points among the circumcenter, centroid, orthocenter, and incenter?",
            "All four coincide, so \\(1\\).",
            "1",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "If the circumcenter lies outside the triangle, the triangle is ____.",
            "Obtuse.",
            "obtuse",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "How many side-midpoints lie on the nine-point circle?",
            "All three.",
            "3",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "For a \\(6-8-10\\) right triangle, find the distance between the circumcenter and orthocenter.",
            "O is the hypotenuse midpoint, H is the right-angle vertex; distance \\(= R = 5\\).",
            "5",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "The feet of the three altitudes lie on the ____ circle.",
            "Nine-point circle.",
            "nine-point|nine point",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "For an equilateral triangle, the nine-point circle and the incircle are ____ (Feuerbach's theorem in the degenerate case).",
            "They coincide: same center and equal radii \\(r = R/2\\).",
            "coincident|same circle|equal",
            [],
            "lemma-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 5: Challenge (AIME 1-5)",
        "probs": [
          [
            21,
            "In a coordinate system with circumcenter \\(O = (0,0)\\) and centroid \\(G = (1,2)\\), find the sum of the coordinates of the orthocenter \\(H\\).",
            "On the Euler line, \\(H = 3G - 2O = (3,6)\\); sum \\(= 9\\).",
            "9"
          ],
          [
            22,
            "The nine-point circle of a triangle has radius 5. Find the circumradius.",
            "The nine-point radius is half the circumradius: \\(R = 10\\).",
            "10"
          ],
          [
            23,
            "In a triangle with circumradius 5, the distance from the circumcenter to side \\(BC\\) is 3. Find the length of \\(BC\\).",
            "Half of \\(BC\\) is \\(\\sqrt{25 - 9} = 4\\), so \\(BC = 8\\).",
            "8"
          ],
          [
            24,
            "Euler's formula gives \\(OI^2 = R^2 - 2Rr\\). If \\(R = 9\\) and \\(r = 4\\), find \\(OI\\).",
            "\\(OI^2 = 81 - 72 = 9\\), so \\(OI = 3\\).",
            "3"
          ],
          [
            25,
            "The centroid \\(G\\) divides the Euler segment \\(OH\\) with \\(OG:GH = 1:2\\). If \\(O = (0,0)\\) and \\(G = (1,1)\\), find \\(H\\).",
            "\\(H = 3G = (3,3)\\), so the sum of coordinates is 6.",
            "6"
          ],
          [
            26,
            "A triangle has circumradius 25 and inradius 12. Find \\(OI\\) by Euler's formula.",
            "\\(OI^2 = 625 - 600 = 25\\), so \\(OI = 5\\).",
            "5"
          ],
          [
            27,
            "In \\(\\triangle ABC\\), \\(AB = 6\\), \\(AC = 8\\), \\(BC = 7\\), and cevian \\(AD\\) has \\(BD = 2\\), \\(DC = 5\\). Find \\(AD^2\\) by Stewart's theorem.",
            "Stewart: \\(AC^2 \\cdot BD + AB^2 \\cdot DC = BC(AD^2 + BD \\cdot DC)\\). So \\(64 \\cdot 2 + 36 \\cdot 5 = 7(AD^2 + 10)\\), giving \\(308 = 7AD^2 + 70\\), \\(AD^2 = 34\\).",
            "34"
          ],
          [
            28,
            "In \\(\\triangle ABC\\), \\(AB = AC = 5\\) and \\(BC = 6\\). Find the length of the median from \\(A\\).",
            "\\(m_a = \\tfrac12\\sqrt{2b^2 + 2c^2 - a^2} = \\tfrac12\\sqrt{50+50-36} = 4\\).",
            "4"
          ],
          [
            29,
            "Two chords \\(AB\\) and \\(CD\\) meet at the midpoint \\(M\\) of \\(AB\\). If \\(CM = 3\\) and \\(DM = 12\\), find \\(AM\\).",
            "\\(AM^2 = CM \\cdot DM = 36\\), so \\(AM = 6\\).",
            "6"
          ],
          [
            30,
            "Chord \\(PQ\\) has midpoint \\(M\\); a chord through \\(M\\) has segments 4 and 9. Find the length of the chord through \\(M\\) perpendicular to \\(PQ\\).",
            "\\(MP^2 = 4 \\cdot 9 = 36\\), so \\(MP = 6\\) and the full chord is 12.",
            "12"
          ],
          [
            31,
            "A cyclic quadrilateral has sides 2, 3, 4, 5 (in order). Find \\(AC\\cdot BD\\) (the product of diagonals).",
            "Ptolemy: \\(2\\cdot4+3\\cdot5 = 23\\).",
            "23"
          ],
          [
            32,
            "An angle inscribed in a semicircle measures \\(\\underline{\\phantom{}}\\) degrees.",
            "90.",
            "90"
          ],
          [
            33,
            "A 3-4-5 right triangle has inradius \\(\\underline{\\phantom{}}\\).",
            "\\(r = \\frac{3+4-5}{2} = 1\\).",
            "1"
          ],
          [
            34,
            "A 3-4-5 right triangle has circumradius \\(\\underline{\\phantom{}}\\).",
            "Half the hypotenuse: 5/2.",
            "5/2"
          ],
          [
            35,
            "In a circle, chords \\(AB\\) and \\(CD\\) meet at \\(P\\) with \\(PA=2, PB=6, PC=3\\). Find \\(PD\\).",
            "\\(2\\cdot6 = 3\\cdot PD\\), so \\(PD=4\\).",
            "4"
          ]
        ]
      }
    ]
  },
  {
    "id": "geo3d-lesson",
    "title": "3D Geometry — Lesson",
    "sub": "Cross sections, volumes, spheres and polyhedra",
    "type": "lesson",
    "group": "Geometry",
    "sections": [
      {
        "h": "1. Volumes and Surface Areas",
        "c": [
          {
            "t": "p",
            "v": "Standard formulas: prism \\(V = Bh\\), pyramid \\(V = \\frac13 Bh\\), cylinder \\(V = \\pi r^2 h\\), cone \\(V = \\frac13 \\pi r^2 h\\), sphere \\(V = \\frac43 \\pi r^3\\), sphere surface \\(4\\pi r^2\\)."
          },
          {
            "t": "d",
            "v": "V_{\\text{pyramid}} = \\frac{1}{3} B h"
          },
          {
            "t": "ex",
            "title": "Example 1",
            "v": "A cone has radius 3 and height 4. Find its volume.<br><br>\\(\\frac13 \\pi \\cdot 9 \\cdot 4 = 12\\pi\\)."
          }
        ]
      },
      {
        "h": "2. Cross Sections",
        "c": [
          {
            "t": "p",
            "v": "Cut a solid with a plane and compute the area of the section. Common cuts: a plane through a cube, a plane slicing a cone (ellipse, parabola, hyperbola, or circle). Use similar triangles to relate section sizes."
          },
          {
            "t": "ex",
            "title": "Example 2",
            "v": "A plane cuts a cube of side 2 through three adjacent vertices. What is the shape and its area?<br><br>The section is an equilateral triangle with side \\(2\\sqrt2\\), area \\(\\frac{\\sqrt3}{4} \\cdot 8 = 2\\sqrt3\\)."
          }
        ]
      },
      {
        "h": "3. Spheres and Inscribed Solids",
        "c": [
          {
            "t": "p",
            "v": "For a sphere inscribed in a cube of side \\(a\\), radius \\(= a/2\\). For a sphere circumscribed about a cube, radius \\(= a\\sqrt3/2\\) (half the space diagonal). Inscribed solids touch tangentially; relate radii through right triangles."
          },
          {
            "t": "ex",
            "title": "Example 3",
            "v": "Find the radius of the sphere inscribed in a cube of side 6.<br><br>Diameter \\(= 6\\), so radius \\(= 3\\)."
          }
        ]
      },
      {
        "h": "4. Scaling and Similar Solids",
        "c": [
          {
            "t": "p",
            "v": "Scaling a solid by factor \\(k\\) multiplies all lengths by \\(k\\), all surface areas by \\(k^2\\), and all volumes by \\(k^3\\). Use this to transfer problems between similar solids."
          },
          {
            "t": "d",
            "v": "L \\mapsto kL, \\qquad A \\mapsto k^2 A, \\qquad V \\mapsto k^3 V"
          },
          {
            "t": "ex",
            "title": "Example 4",
            "v": "The surface area of a sphere is \\(36\\pi\\). Find its volume.<br><br>\\(4\\pi r^2 = 36\\pi \\Rightarrow r = 3\\), volume \\(\\frac43 \\pi \\cdot 27 = 36\\pi\\)."
          }
        ]
      },
      {
        "h": "5. Polyhedra and Euler's Formula",
        "c": [
          {
            "t": "p",
            "v": "For a convex polyhedron, <b>Euler's formula</b>: \\(V - E + F = 2\\) (vertices minus edges plus faces). This lets you compute a missing count and classify regular polyhedra (tetrahedron \\(4,6,4\\), cube \\(8,12,6\\), octahedron \\(6,12,8\\), etc.)."
          },
          {
            "t": "d",
            "v": "V - E + F = 2"
          },
          {
            "t": "ex",
            "title": "Example 5",
            "v": "A convex polyhedron has 12 vertices and 30 edges. How many faces?<br><br>\\(12 - 30 + F = 2 \\Rightarrow F = 20\\) (the dodecahedron)."
          }
        ]
      },
      {
        "h": "6. Composite Solids and Tangency",
        "c": [
          {
            "t": "p",
            "v": "For a sphere tangent to a cone, pass a plane through the axis: the section is a triangle with an inscribed circle, so 2D geometry applies. Composite solids sum (or subtract) volumes; surface area must exclude glued faces."
          },
          {
            "t": "ex",
            "title": "Example 6",
            "v": "A right circular cone with radius 3 and slant height 5 has a sphere inscribed in it. Find the sphere's radius.<br><br>Axial section is a 6–8–10 triangle (inradius \\(r = \\frac{2A}{P} = \\frac{2 \\cdot 24}{24} = 2\\)); the sphere radius is 2."
          }
        ]
      }
    ]
  },
  {
    "id": "geo3d-practice",
    "title": "3D Geometry — Practice",
    "sub": "20 problems",
    "type": "prac",
    "group": "Geometry",
    "levels": [
      {
        "n": "Easy",
        "probs": [
          [
            1,
            "Volume of a sphere with radius 3.",
            "\\(\\frac43 \\pi \\cdot 27 = 36\\pi\\).",
            "36pi",
            [],
            "geo3d-practice",
            1,
            "Geometry"
          ],
          [
            2,
            "Volume of a cone with radius 2 and height 6.",
            "\\(\\frac13 \\pi \\cdot 4 \\cdot 6 = 8\\pi\\).",
            "8pi",
            [],
            "geo3d-practice",
            1,
            "Geometry"
          ],
          [
            3,
            "Surface area of a sphere of radius 2.",
            "\\(4\\pi \\cdot 4 = 16\\pi\\).",
            "16pi",
            [],
            "geo3d-practice",
            1,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Medium",
        "probs": [
          [
            4,
            "Volume of a pyramid with square base side 4 and height 9.",
            "\\(\\frac13 \\cdot 16 \\cdot 9 = 48\\).",
            "48",
            [],
            "geo3d-practice",
            2,
            "Geometry"
          ],
          [
            5,
            "A cube of side 2 has a sphere inscribed. Sphere radius?",
            "\\(1\\).",
            "1",
            [],
            "geo3d-practice",
            2,
            "Geometry"
          ],
          [
            6,
            "A sphere circumscribed about a cube of side 2. Radius?",
            "\\(\\sqrt3\\) (half the space diagonal \\(2\\sqrt3\\)).",
            "sqrt3",
            [],
            "geo3d-practice",
            2,
            "Geometry"
          ],
          [
            7,
            "Cylinder radius 1, height 10. Volume?",
            "\\(\\pi \\cdot 1 \\cdot 10 = 10\\pi\\).",
            "10pi",
            [],
            "geo3d-practice",
            2,
            "Geometry"
          ],
          [
            8,
            "The cross section of a cone by a plane parallel to its base is a \\(\\underline{\\phantom{}}\\).",
            "Circle.",
            "circle",
            [],
            "geo3d-practice",
            2,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Hard",
        "probs": [
          [
            9,
            "A plane cuts a unit cube through four midpoints of edges. Find the area of the resulting cross section if it is a square.",
            "The section is a square of side \\(\\sqrt{1/2}\\), area \\(1/2\\).",
            "1/2",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            10,
            "A cone of radius 3 and slant height 5 is cut by a plane parallel to the base halfway up. Find the radius of the section.",
            "By similar triangles, radius \\(= 3 \\cdot \\frac12 = 3/2\\).",
            "3/2",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Challenge",
        "probs": [
          [
            11,
            "Find the volume of a cube with side length \\(3\\).",
            "\\(3^3 = 27\\).",
            "27",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            12,
            "Find the surface area of a cube with side length \\(4\\).",
            "\\(6 \\cdot 4^2 = 96\\).",
            "96",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            13,
            "Find the volume of a sphere of radius \\(1\\).",
            "\\(\\frac43 \\pi \\cdot 1 = \\frac{4\\pi}{3}\\).",
            "4π/3|4pi/3|4/3pi|4π3",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            14,
            "Find the volume of a cone of radius \\(2\\) and height \\(9\\).",
            "\\(\\frac13 \\pi \\cdot 4 \\cdot 9 = 12\\pi\\).",
            "12π|12pi",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            15,
            "Find the space diagonal of a cube of side \\(2\\).",
            "\\(2\\sqrt3\\).",
            "2√3|2sqrt3|2sqrt{3}",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            16,
            "Find the volume of a cylinder of radius \\(3\\) and height \\(5\\).",
            "\\(\\pi \\cdot 9 \\cdot 5 = 45\\pi\\).",
            "45π|45pi",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            17,
            "A sphere is inscribed in a cube of side \\(6\\). Find the sphere's volume.",
            "Radius \\(3\\), volume \\(\\frac43 \\pi \\cdot 27 = 36\\pi\\).",
            "36π|36pi",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            18,
            "Find the longest distance between two vertices of a \\(2 \\times 3 \\times 6\\) box.",
            "Space diagonal: \\(\\sqrt{4+9+36} = 7\\).",
            "7",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            19,
            "A plane through the center of a sphere cuts it in a circle called a ____ circle.",
            "Great circle.",
            "great",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ],
          [
            20,
            "Find the volume of a square pyramid with base side \\(3\\) and height \\(10\\).",
            "\\(\\frac13 \\cdot 9 \\cdot 10 = 30\\).",
            "30",
            [],
            "geo3d-practice",
            3,
            "Geometry"
          ]
        ]
      },
      {
        "n": "Level 5: Challenge (AIME 1-5)",
        "probs": [
          [
            21,
            "A cube has space diagonal \\(6\\sqrt{3}\\). Find its volume.",
            "The diagonal is \\(s\\sqrt{3}\\), so \\(s = 6\\) and volume \\(= 216\\).",
            "216"
          ],
          [
            22,
            "A sphere has surface area \\(144\\pi\\). Find its volume (in units of \\(\\pi\\)).",
            "\\(4\\pi r^2 = 144\\pi\\) gives \\(r = 6\\), so \\(V = \\frac43 \\pi \\cdot 216 = 288\\pi\\).",
            "288"
          ],
          [
            23,
            "A right circular cylinder has height 10 and base radius 3. Find its volume (in units of \\(\\pi\\)).",
            "\\(V = \\pi r^2 h = \\pi \\cdot 9 \\cdot 10 = 90\\pi\\).",
            "90"
          ],
          [
            24,
            "Find the volume of a cone with base radius 4 and height 9 (in units of \\(\\pi\\)).",
            "\\(V = \\frac13 \\pi r^2 h = \\frac13 \\pi \\cdot 16 \\cdot 9 = 48\\pi\\).",
            "48"
          ],
          [
            25,
            "A rectangular box has edge lengths 3, 4, 12. Find its space diagonal.",
            "\\(\\sqrt{9 + 16 + 144} = 13\\).",
            "13"
          ],
          [
            26,
            "Two cubes have volumes 8 and 27. Find the ratio of their surface areas.",
            "Sides are 2 and 3, so surface areas ratio as the square: \\((2/3)^2 = 4/9\\).",
            "4/9"
          ],
          [
            27,
            "A sphere of radius 5 is inscribed in a cube. Find the cube's volume.",
            "The cube's side is 10, so volume \\(= 1000\\).",
            "1000"
          ],
          [
            28,
            "A pyramid has a square base of side 6 and height 9. Find its volume.",
            "\\(V = \\frac13 \\cdot 36 \\cdot 9 = 108\\).",
            "108"
          ],
          [
            29,
            "A regular tetrahedron has edge length \\(6\\sqrt{2}\\). Find its volume.",
            "\\(V = \\dfrac{a^3}{6\\sqrt2} = \\dfrac{432\\sqrt2}{6\\sqrt2} = 72\\).",
            "72"
          ],
          [
            30,
            "For what radius is a sphere's volume numerically equal to its surface area?",
            "\\(\\frac43\\pi r^3 = 4\\pi r^2\\) gives \\(r = 3\\).",
            "3"
          ],
          [
            31,
            "A cube has side 2. Find its space diagonal.",
            "\\(\\sqrt{2^2+2^2+2^2} = 2\\sqrt3\\).",
            "2sqrt3|2√3|2*sqrt3"
          ],
          [
            32,
            "A sphere has radius 3. Find its volume (in units of \\(\\pi\\)).",
            "\\(\\frac43\\pi r^3 = 36\\pi\\).",
            "36"
          ],
          [
            33,
            "A cylinder has radius 2 and height 5. Find its volume (units of \\(\\pi\\)).",
            "\\(\\pi r^2 h = 20\\pi\\).",
            "20"
          ],
          [
            34,
            "A cone has radius 3 and height 4. Find its volume (units of \\(\\pi\\)).",
            "\\(\\frac13\\pi r^2 h = 12\\pi\\).",
            "12"
          ],
          [
            35,
            "A cube has volume 27. Find its side length.",
            "\\(\\sqrt[3]{27} = 3\\).",
            "3"
          ]
        ]
      }
    ]
  }
];
