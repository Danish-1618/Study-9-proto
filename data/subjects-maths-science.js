export const MATHS_SCIENCE_SUBJECTS = {
  maths: {
    id: 'maths',
    name: 'Mathematics',
    icon: '📐',
    color: '#4338ca',
    softBg: '#eef2ff',
    description: 'Master Algebra, Geometry, Number Systems & Mensuration with clear proofs and worked NCERT steps.',
    chapters: [
      {
        id: 'maths-ch1',
        number: 'Ch 1',
        title: 'Number Systems',
        readTime: '8 min',
        summary: 'Rational & irrational numbers, decimal expansions, representing real numbers, and laws of exponents.',
        notes: [
          {
            heading: '1. Rational vs Irrational Numbers',
            points: [
              '<strong>Rational Numbers (Q):</strong> Numbers of the form p/q where p and q are integers and q ≠ 0. Their decimal expansion either terminates (e.g., 1/4 = 0.25) or is non-terminating recurring (e.g., 1/3 = 0.333...).',
              '<strong>Irrational Numbers:</strong> Numbers that cannot be written as p/q. Their decimal expansion is non-terminating and non-recurring (e.g., √2, √3, π, 0.101101110...).',
              'Between any two distinct rational numbers, there exist infinitely many rational and irrational numbers.'
            ],
            tip: 'To find n rational numbers between r and s, convert them to equivalent fractions with denominator (n + 1) or use (r + s)/2 repeatedly.'
          },
          {
            heading: '2. Rationalising the Denominator & Laws of Exponents',
            points: [
              'To rationalise 1 / (√a + √b), multiply numerator and denominator by its conjugate (√a − √b).',
              'Using (a + b)(a − b) = a² − b² removes the radical from the denominator cleanly.'
            ],
            formula: 'aᵐ · aⁿ = aᵐ⁺ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  aᵐ / aⁿ = aᵐ⁻ⁿ  |  a⁻ⁿ = 1 / aⁿ  |  a⁰ = 1 (a ≠ 0)',
            mistake: 'Never add powers when bases are added: √2 + √3 ≠ √5. Also, √(a + b) ≠ √a + √b.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 1.1 • Q2',
            question: 'Find six rational numbers between 3 and 4.',
            hint: 'To insert 6 numbers, multiply both 3/1 and 4/1 by (6 + 1)/7 = 7/7.',
            steps: [
              'Write 3 and 4 as fractions with denominator 1: 3/1 and 4/1.',
              'Since we need 6 rational numbers, multiply numerator and denominator by 6 + 1 = 7.',
              '3 = (3 × 7)/(1 × 7) = 21/7 and 4 = (4 × 7)/(1 × 7) = 28/7.',
              'List the integers between 21 and 28 over 7.'
            ],
            answer: '22/7, 23/7, 24/7, 25/7, 26/7, 27/7'
          },
          {
            exercise: 'NCERT Ex 1.3 • Q3(i)',
            question: 'Express 0.6666... (0.6̄) in the form p/q, where p and q are integers and q ≠ 0.',
            hint: 'Let x = 0.666... and multiply by 10 since 1 digit repeats.',
            steps: [
              'Let x = 0.6666...  — (Equation 1)',
              'Since only one digit (6) repeats, multiply both sides by 10: 10x = 6.6666...  — (Equation 2)',
              'Subtract Equation 1 from Equation 2: 10x − x = 6.6666... − 0.6666...',
              '9x = 6  ⇒  x = 6/9 = 2/3.'
            ],
            answer: '2/3'
          },
          {
            exercise: 'NCERT Ex 1.4 • Q5(iv)',
            question: 'Rationalise the denominator of 1 / (√7 − 2).',
            hint: 'Multiply numerator and denominator by the conjugate (√7 + 2).',
            steps: [
              'Multiply top and bottom by (√7 + 2): [1 × (√7 + 2)] / [(√7 − 2)(√7 + 2)].',
              'Apply identity (a − b)(a + b) = a² − b² in the denominator: (√7)² − 2² = 7 − 4 = 3.'
            ],
            answer: '(√7 + 2) / 3'
          }
        ],
        quiz: [
          {
            q: 'Which of the following is an irrational number?',
            options: ['√16', '0.3796', '√23', '7.478478...'],
            correct: 2,
            explanation: '23 is not a perfect square, so √23 has a non-terminating, non-recurring decimal expansion.'
          },
          {
            q: 'The value of (64)^(1/2) is:',
            options: ['4', '8', '16', '32'],
            correct: 1,
            explanation: '64^(1/2) = √64 = (8²)^(1/2) = 8.'
          },
          {
            q: 'On rationalising the denominator of 1 / (√5 + √2), we get:',
            options: ['(√5 − √2)/3', '(√5 + √2)/3', '(√5 − √2)/7', '(√5 − √2)/√3'],
            correct: 0,
            explanation: 'Multiply by (√5 − √2): denominator becomes (√5)² − (√2)² = 5 − 2 = 3.'
          },
          {
            q: 'Every rational number is:',
            options: ['A natural number', 'An integer', 'A real number', 'A whole number'],
            correct: 2,
            explanation: 'Real numbers consist of all rational and irrational numbers combined.'
          }
        ],
        importantQuestions: [
          { marks: 2, q: 'Simplify: (3 + √3)(2 + √2).', a: '6 + 3√2 + 2√3 + √6 (multiply each term distributively).' },
          { marks: 3, q: 'Represent √5 on the number line using Pythagoras theorem.', a: 'Draw OA = 2 units on number line, perpendicular AB = 1 unit. Then OB = √(2² + 1²) = √5. With O as centre and radius OB, draw an arc cutting the number line at P.' }
        ]
      },
      {
        id: 'maths-ch2',
        number: 'Ch 2',
        title: 'Polynomials',
        readTime: '9 min',
        summary: 'Degree of polynomials, zeroes, Factor Theorem, and all 8 standard algebraic identities.',
        notes: [
          {
            heading: '1. Degree & Types of Polynomials',
            points: [
              'An expression p(x) is a polynomial in one variable only if all exponents of x are <strong>non-negative integers (whole numbers)</strong>.',
              '<strong>Degree:</strong> Highest power of the variable with a non-zero coefficient. Linear = 1, Quadratic = 2, Cubic = 3.',
              '<strong>Zero of a polynomial:</strong> A number c such that p(c) = 0.'
            ],
            mistake: 'x + 1/x is NOT a polynomial because 1/x = x⁻¹ has a negative exponent.'
          },
          {
            heading: '2. Factor Theorem & Key Identities',
            points: [
              '<strong>Factor Theorem:</strong> (x − a) is a factor of p(x) if and only if p(a) = 0.',
              'If a + b + c = 0, then a³ + b³ + c³ = 3abc (frequently tested in Class 9 exams!).'
            ],
            formula: '(x + y)² = x² + 2xy + y²  |  (x − y)² = x² − 2xy + y²  |  x² − y² = (x + y)(x − y)\n(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx\nx³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)',
            tip: 'To factorise ax² + bx + c by splitting the middle term, find two numbers whose sum is b and product is a × c.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 2.2 • Q2(i)',
            question: 'Find p(0), p(1), and p(2) for the polynomial p(y) = y² − y + 1.',
            hint: 'Substitute y = 0, y = 1, and y = 2 one by one.',
            steps: [
              'For y = 0: p(0) = 0² − 0 + 1 = 1.',
              'For y = 1: p(1) = 1² − 1 + 1 = 1.',
              'For y = 2: p(2) = 2² − 2 + 1 = 4 − 2 + 1 = 3.'
            ],
            answer: 'p(0) = 1, p(1) = 1, p(2) = 3'
          },
          {
            exercise: 'NCERT Ex 2.3 • Q4(i)',
            question: 'Factorise: 12x² − 7x + 1.',
            hint: 'Product = 12 × 1 = 12, Sum = −7. Try −4 and −3.',
            steps: [
              'Split the middle term −7x into −4x − 3x (since (−4) × (−3) = 12 and −4 + (−3) = −7).',
              '12x² − 4x − 3x + 1 = 4x(3x − 1) − 1(3x − 1).',
              'Take (3x − 1) common.'
            ],
            answer: '(3x − 1)(4x − 1)'
          },
          {
            exercise: 'NCERT Ex 2.4 • Q14(i)',
            question: 'Without actually calculating the cubes, find the value of (−12)³ + (7)³ + (5)³.',
            hint: 'Check if a + b + c = 0.',
            steps: [
              'Let a = −12, b = 7, c = 5.',
              'Observe that a + b + c = −12 + 7 + 5 = 0.',
              'Using the identity: if a + b + c = 0, then a³ + b³ + c³ = 3abc.',
              'So value = 3 × (−12) × 7 × 5 = −1260.'
            ],
            answer: '−1260'
          }
        ],
        quiz: [
          {
            q: 'What is the degree of the zero polynomial?',
            options: ['0', '1', 'Not defined', 'Infinite'],
            correct: 2,
            explanation: 'Because 0 = 0·x = 0·x² = 0·x⁵, the degree of the zero polynomial is not defined.'
          },
          {
            q: 'If (x − 1) is a factor of p(x) = x² + x + k, then k equals:',
            options: ['2', '−2', '1', '0'],
            correct: 1,
            explanation: 'By Factor Theorem, p(1) = 0 ⇒ 1² + 1 + k = 0 ⇒ 2 + k = 0 ⇒ k = −2.'
          },
          {
            q: 'The value of 104 × 96 using algebraic identity is:',
            options: ['9984', '9996', '10016', '9884'],
            correct: 0,
            explanation: '(100 + 4)(100 − 4) = 100² − 4² = 10000 − 16 = 9984.'
          },
          {
            q: 'The zero of the polynomial p(x) = 2x + 5 is:',
            options: ['2/5', '−2/5', '5/2', '−5/2'],
            correct: 3,
            explanation: 'Set 2x + 5 = 0 ⇒ 2x = −5 ⇒ x = −5/2.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Factorise: x³ − 2x² − x + 2.', a: 'By trial, p(1) = 1 − 2 − 1 + 2 = 0, so (x − 1) is a factor. Dividing gives (x − 1)(x² − x − 2) = (x − 1)(x − 2)(x + 1).' },
          { marks: 4, q: 'If x + y = 12 and xy = 27, find the value of x³ + y³.', a: 'x³ + y³ = (x + y)³ − 3xy(x + y) = 12³ − 3(27)(12) = 1728 − 972 = 756.' }
        ]
      },
      {
        id: 'maths-ch3', // Must be unique across all subjects
        number: 'Ch 3',
        title: 'Coordinate Geometry',
        readTime: '5 min',
        summary: 'Cartesian plane, x-axis, y-axis, quadrants, and plotting points (x, y).',
        notes: [
          {
            heading: '1. The Cartesian Plane',
            points: [
              '<strong>Abscissa:</strong> x-coordinate (distance from y-axis).',
              '<strong>Ordinate:</strong> y-coordinate (distance from x-axis).'
            ],
            formula: 'Origin = (0, 0)  |  Quadrants: I (+,+), II (-,+), III (-,-), IV (+,-)',
            tip: 'A point on the x-axis always has y = 0: (x, 0).',
            mistake: 'Do not swap (x, y) — (2, 5) is different from (5, 2).'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 3.1 • Q1',
            question: 'In which quadrant does the point (−2, 4) lie?',
            hint: 'Check the signs: x is negative, y is positive.',
            steps: [
              'x-coordinate = −2 (negative), y-coordinate = 4 (positive).',
              'Points of the form (−, +) lie in Quadrant II.'
            ],
            answer: 'Quadrant II'
          }
        ],
        quiz: [
          {
            q: 'What are the coordinates of the origin?',
            options: ['(1, 1)', '(0, 1)', '(1, 0)', '(0, 0)'],
            correct: 3, // 0-based index of the correct option
            explanation: 'The x-axis and y-axis intersect at (0, 0).'
          }
        ],
        importantQuestions: [
          {
            marks: 2,
            q: 'Write the coordinates of a point lying on the y-axis at a distance of 5 units below the origin.',
            a: '(0, −5)'
          }
        ]
      },
      {
        id: 'maths-ch4',
        number: 'Ch 4',
        title: 'Linear Equations in Two Variables',
        readTime: '6 min',
        summary: 'Standard form ax + by + c = 0, finding solutions, and understanding lines parallel to axes.',
        notes: [
          {
            heading: '1. Standard Form & Infinite Solutions',
            points: [
              'Any equation written as <strong>ax + by + c = 0</strong> where a, b, c are real numbers and a, b are not both zero is a linear equation in two variables.',
              'A linear equation in two variables has <strong>infinitely many solutions</strong>.',
              'Each solution (x, y) represents a point on the straight line graph of the equation.'
            ],
            formula: 'ax + by + c = 0  |  Equation of x-axis: y = 0  |  Equation of y-axis: x = 0',
            tip: 'To find easy solutions for plotting, first put x = 0 to find y, then put y = 0 to find x.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 4.1 • Q1',
            question: 'The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables to represent this statement.',
            hint: 'Take notebook cost as ₹x and pen cost as ₹y.',
            steps: [
              'Let the cost of a notebook = ₹x and the cost of a pen = ₹y.',
              'According to the question: Cost of notebook = 2 × Cost of pen.',
              'Thus, x = 2y  ⇒  x − 2y = 0.'
            ],
            answer: 'x − 2y = 0'
          },
          {
            exercise: 'NCERT Ex 4.2 • Q4',
            question: 'Find the value of k, if x = 2, y = 1 is a solution of the equation 2x + 3y = k.',
            hint: 'Substitute x = 2 and y = 1 directly into the equation.',
            steps: [
              'Given equation: 2x + 3y = k.',
              'Substitute x = 2 and y = 1: 2(2) + 3(1) = k.',
              '4 + 3 = k  ⇒  k = 7.'
            ],
            answer: 'k = 7'
          }
        ],
        quiz: [
          {
            q: 'The linear equation 3x − 5y = 15 has:',
            options: ['A unique solution', 'Two solutions', 'Infinitely many solutions', 'No solution'],
            correct: 2,
            explanation: 'Every linear equation in two variables has infinitely many ordered-pair solutions.'
          },
          {
            q: 'The graph of x = 4 is a straight line:',
            options: ['Parallel to x-axis', 'Parallel to y-axis', 'Passing through origin', 'With slope 4'],
            correct: 1,
            explanation: 'All points have x-coordinate 4, so the line is vertical and parallel to the y-axis.'
          },
          {
            q: 'Which point lies on the line x + y = 5?',
            options: ['(2, 4)', '(3, 2)', '(1, 5)', '(0, 4)'],
            correct: 1,
            explanation: 'Substitute (3, 2): 3 + 2 = 5, which satisfies the equation.'
          }
        ],
        importantQuestions: [
          { marks: 2, q: 'Express y = 3x + 5 in the form ax + by + c = 0 and indicate a, b, c.', a: '3x − y + 5 = 0, so a = 3, b = −1, c = 5.' }
        ]
      },
      {
        id: 'maths-ch6',
        number: 'Ch 6',
        title: 'Lines and Angles',
        readTime: '8 min',
        summary: 'Linear pair axiom, vertically opposite angles, parallel lines with transversal, and triangle angle properties.',
        notes: [
          {
            heading: '1. Angle Pairs & Parallel Lines',
            points: [
              '<strong>Linear Pair Axiom:</strong> If a ray stands on a line, the sum of the two adjacent angles is 180°.',
              '<strong>Vertically Opposite Angles:</strong> When two lines intersect, vertically opposite angles are equal.',
              'When a transversal cuts two parallel lines: (a) Corresponding angles are equal, (b) Alternate interior angles are equal, (c) Interior angles on the same side (co-interior) are supplementary (sum = 180°).'
            ],
            tip: 'Remember F-shape for Corresponding angles, Z-shape for Alternate interior angles, and C-shape for Co-interior angles!'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 6.1 • Q2',
            question: 'In a figure, lines XY and MN intersect at O. If ∠POY = 90° and a : b = 2 : 3, find c (where a = ∠POM, b = ∠MOX, and c = ∠XON).',
            hint: 'Angles a, b, and ∠POY lie on straight line XY, so their sum is 180°.',
            steps: [
              'Since XOY is a straight line: a + b + ∠POY = 180°.',
              'Given ∠POY = 90°, so a + b = 180° − 90° = 90°.',
              'Let a = 2x and b = 3x. Then 2x + 3x = 90° ⇒ 5x = 90° ⇒ x = 18°.',
              'Hence b = 3 × 18° = 54°.',
              'Since MON is a straight line, b + c = 180° ⇒ c = 180° − 54° = 126°.'
            ],
            answer: 'c = 126°'
          }
        ],
        quiz: [
          {
            q: 'If two complementary angles are in the ratio 4 : 5, the angles are:',
            options: ['40°, 50°', '80°, 100°', '36°, 54°', '45°, 45°'],
            correct: 0,
            explanation: 'Complementary angles sum to 90°. 4x + 5x = 90° ⇒ x = 10° ⇒ 40° and 50°.'
          },
          {
            q: 'If a transversal intersects two parallel lines, then each pair of interior angles on the same side is:',
            options: ['Equal', 'Complementary', 'Supplementary', 'Reflex'],
            correct: 2,
            explanation: 'Co-interior (allied) angles between parallel lines always sum to 180° (supplementary).'
          },
          {
            q: 'An angle is 14° more than its complement. Find the angle.',
            options: ['38°', '52°', '97°', '62°'],
            correct: 1,
            explanation: 'Let angle be x, complement = 90° − x. x − (90° − x) = 14° ⇒ 2x = 104° ⇒ x = 52°.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Prove that if two lines intersect each other, then the vertically opposite angles are equal.', a: 'Use Linear Pair twice: ∠AOC + ∠AOD = 180° and ∠AOD + ∠BOD = 180°. Equating them gives ∠AOC = ∠BOD.' }
        ]
      },
      {
        id: 'maths-ch7',
        number: 'Ch 7',
        title: 'Triangles',
        readTime: '8 min',
        summary: 'Congruence rules (SAS, ASA, AAS, SSS, RHS) and properties of isosceles triangles.',
        notes: [
          {
            heading: '1. Five Congruence Criteria',
            points: [
              '<strong>SAS:</strong> Two sides and the <em>included</em> angle are equal.',
              '<strong>ASA / AAS:</strong> Two angles and one side are equal.',
              '<strong>SSS:</strong> All three corresponding sides are equal.',
              '<strong>RHS:</strong> In two right-angled triangles, Hypotenuse and one Side are equal.',
              '<strong>CPCT:</strong> Corresponding Parts of Congruent Triangles are equal.'
            ],
            mistake: 'SSA (or ASS) and AAA are NOT valid congruence criteria!'
          },
          {
            heading: '2. Isosceles Triangle Theorems',
            points: [
              'Angles opposite to equal sides of an isosceles triangle are equal.',
              'Sides opposite to equal angles of a triangle are equal.'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 7.2 • Q1',
            question: 'In an isosceles triangle ABC, with AB = AC, the bisectors of ∠B and ∠C intersect each other at O. Show that OB = OC.',
            hint: 'First use AB = AC ⇒ ∠B = ∠C, then take halves.',
            steps: [
              'In △ABC, AB = AC ⇒ ∠ABC = ∠ACB (angles opposite to equal sides).',
              'Dividing both sides by 2: ½∠ABC = ½∠ACB.',
              'Since BO and CO bisect ∠B and ∠C, ∠OBC = ∠OCB.',
              'In △OBC, sides opposite to equal angles are equal ⇒ OB = OC.'
            ],
            answer: 'Hence proved: OB = OC.'
          }
        ],
        quiz: [
          {
            q: 'Which of the following is NOT a criterion for congruence of triangles?',
            options: ['SAS', 'ASA', 'SSA', 'SSS'],
            correct: 2,
            explanation: 'SSA does not guarantee congruence because the angle is not included between the two sides.'
          },
          {
            q: 'In △ABC, AB = AC and ∠B = 50°. Then ∠A equals:',
            options: ['50°', '80°', '100°', '65°'],
            correct: 1,
            explanation: 'AB = AC ⇒ ∠C = ∠B = 50°. By angle sum property, ∠A = 180° − (50° + 50°) = 80°.'
          },
          {
            q: 'Each angle of an equilateral triangle measures:',
            options: ['45°', '60°', '90°', '30°'],
            correct: 1,
            explanation: 'All three angles are equal: 180° / 3 = 60°.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Prove that angles opposite to equal sides of an isosceles triangle are equal.', a: 'Draw angle bisector AD of ∠A meeting BC at D. Show △ABD ≅ △ACD by SAS (AB = AC, ∠BAD = ∠CAD, AD = AD). By CPCT, ∠B = ∠C.' }
        ]
      },
      {
        id: 'maths-ch10',
        number: 'Ch 10',
        title: "Heron's Formula",
        readTime: '5 min',
        summary: 'Finding the area of any triangle when all three sides a, b, c are known.',
        notes: [
          {
            heading: '1. Semi-perimeter & Area Formula',
            points: [
              'Used when height of a triangle is not given directly, and all three sides a, b, c are known.'
            ],
            formula: 's = (a + b + c) / 2   |   Area = √[ s(s − a)(s − b)(s − c) ]',
            tip: 'Break numbers inside the square root into prime factors or pairs instead of multiplying them into a huge number!'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 10.1 • Q4',
            question: 'Find the area of a triangle two sides of which are 18 cm and 10 cm and the perimeter is 42 cm.',
            hint: 'Find the third side c first using perimeter = 42 cm.',
            steps: [
              'Let a = 18 cm, b = 10 cm. Perimeter = a + b + c = 42 cm.',
              'Third side c = 42 − (18 + 10) = 14 cm.',
              'Semi-perimeter s = 42 / 2 = 21 cm.',
              'Area = √[21(21 − 18)(21 − 10)(21 − 14)] = √(21 × 3 × 11 × 7).',
              'Pair factors: √(3 × 7 × 3 × 11 × 7) = 3 × 7 × √11 = 21√11 cm².'
            ],
            answer: '21√11 cm²'
          }
        ],
        quiz: [
          {
            q: 'If the sides of a triangle are 3 cm, 4 cm, and 5 cm, its area is:',
            options: ['6 cm²', '12 cm²', '10 cm²', '7.5 cm²'],
            correct: 0,
            explanation: 's = (3+4+5)/2 = 6. Area = √[6(3)(2)(1)] = √36 = 6 cm².'
          },
          {
            q: 'The area of an equilateral triangle of side "a" is:',
            options: ['(√3/2)a²', '(√3/4)a²', '(1/2)a²', '√3 a²'],
            correct: 1,
            explanation: 'With s = 3a/2, Heron’s formula simplifies to (√3/4)a².'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Sides of a triangle are in the ratio 12 : 17 : 25 and its perimeter is 540 cm. Find its area.', a: '12x + 17x + 25x = 540 ⇒ 54x = 540 ⇒ x = 10. Sides: 120, 170, 250 cm. s = 270. Area = √(270×150×100×20) = 9000 cm².' }
        ]
      },
      {
        id: 'maths-ch11',
        number: 'Ch 11',
        title: 'Surface Areas and Volumes',
        readTime: '7 min',
        summary: 'Curved/Total surface areas and volumes of right circular cones, spheres, and hemispheres (Rationalised NCERT).',
        notes: [
          {
            heading: '1. Cone, Sphere & Hemisphere Formulas',
            points: [
              'For a cone of radius r, height h, and slant height l: <strong>l² = r² + h²</strong>.',
              'Remember to check whether a hemisphere is solid (TSA = 3πr²) or hollow/open (CSA = 2πr²).'
            ],
            formula: 'Cone: CSA = πrl  |  TSA = πr(l + r)  |  V = (1/3)πr²h\nSphere: SA = 4πr²  |  V = (4/3)πr³\nHemisphere: CSA = 2πr²  |  TSA = 3πr²  |  V = (2/3)πr³'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 11.1 • Q1',
            question: 'Diameter of the base of a cone is 10.5 cm and its slant height is 10 cm. Find its curved surface area.',
            hint: 'Radius r = diameter / 2 = 10.5 / 2 = 5.25 cm.',
            steps: [
              'Radius r = 10.5 / 2 = 5.25 cm, slant height l = 10 cm.',
              'CSA of cone = πrl = (22/7) × 5.25 × 10.',
              '5.25 / 7 = 0.75, so CSA = 22 × 0.75 × 10 = 165 cm².'
            ],
            answer: '165 cm²'
          }
        ],
        quiz: [
          {
            q: 'The total surface area of a solid hemisphere of radius r is:',
            options: ['2πr²', '3πr²', '4πr²', '(2/3)πr³'],
            correct: 1,
            explanation: 'Curved surface (2πr²) + flat circular base (πr²) = 3πr².'
          },
          {
            q: 'If the radius of a sphere is doubled, its volume becomes:',
            options: ['2 times', '4 times', '8 times', '6 times'],
            correct: 2,
            explanation: 'Volume ∝ r³, so (2r)³ = 8r³ (8 times).'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Find the volume of a right circular cone with radius 6 cm and height 7 cm.', a: 'V = (1/3) × (22/7) × 6 × 6 × 7 = 22 × 12 = 264 cm³.' }
        ]
      }
    ]
  },

  science: {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: '#0d9488',
    softBg: '#f0fdfa',
    description: 'Physics, Chemistry & Biology — conceptual clarity, NCERT laws, diagrams, and numericals.',
    chapters: [
      {
        id: 'sci-ch1',
        number: 'Ch 1',
        title: 'Matter in Our Surroundings',
        readTime: '7 min',
        summary: 'Physical nature of matter, states of matter, latent heat, sublimation, and factors affecting evaporation.',
        notes: [
          {
            heading: '1. Particles of Matter & States',
            points: [
              'Particles of matter have space between them, are continuously moving (kinetic energy increases with temperature), and attract each other.',
              '<strong>Latent Heat of Fusion:</strong> Heat required to convert 1 kg of solid into liquid at its melting point without rise in temperature.',
              '<strong>Latent Heat of Vaporisation:</strong> Heat required to convert 1 kg of liquid into gas at its boiling point.'
            ],
            formula: 'Kelvin = Celsius + 273.15 (approx + 273)  |  0°C = 273 K  |  100°C = 373 K'
          },
          {
            heading: '2. Evaporation Causes Cooling',
            points: [
              'Evaporation is a <strong>surface phenomenon</strong> that occurs at any temperature below boiling point.',
              'Increases with: higher Surface Area, higher Temperature, higher Wind Speed, and lower Humidity.',
              'Why cooling? High-energy surface particles escape by absorbing latent heat from the surroundings (e.g., sweating, desert cooler, earthen pot/matka).'
            ],
            tip: 'Exam favourite: Steam at 100°C causes more severe burns than boiling water at 100°C because steam carries extra latent heat of vaporisation.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ch 1 • In-text Q2',
            question: 'Why does a desert cooler cool better on a hot dry day?',
            hint: 'Think about the two factors: temperature and humidity.',
            steps: [
              'On a hot day, higher temperature increases the kinetic energy of water particles.',
              'On a dry day, humidity (water vapour in air) is very low.',
              'Both conditions accelerate the rate of evaporation inside the cooler, absorbing more heat from the air and cooling better.'
            ],
            answer: 'High temperature and low humidity increase evaporation, producing greater cooling.'
          },
          {
            exercise: 'NCERT Ex 1 • Q1',
            question: 'Convert the following temperatures to the Celsius scale: (a) 293 K, (b) 470 K.',
            hint: 'Subtract 273 from Kelvin to get °C.',
            steps: [
              'Formula: T(°C) = T(K) − 273.',
              '(a) 293 − 273 = 20°C.',
              '(b) 470 − 273 = 197°C.'
            ],
            answer: '(a) 20°C, (b) 197°C'
          }
        ],
        quiz: [
          {
            q: 'Which phenomenon is responsible for cooling of water kept in an earthen pot (matka)?',
            options: ['Condensation', 'Sublimation', 'Evaporation', 'Diffusion'],
            correct: 2,
            explanation: 'Water seeps through tiny pores and evaporates, absorbing latent heat from the remaining water.'
          },
          {
            q: 'The boiling point of water on the Kelvin scale is:',
            options: ['100 K', '273 K', '373 K', '0 K'],
            correct: 2,
            explanation: '100°C + 273 = 373 K.'
          },
          {
            q: 'Direct change of solid into gas without passing through liquid state is called:',
            options: ['Fusion', 'Sublimation', 'Vaporisation', 'Solidification'],
            correct: 1,
            explanation: 'Example: Camphor, naphthalene balls, and dry ice (solid CO₂) sublime directly.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Give three differences between boiling and evaporation.', a: '1. Boiling is a bulk phenomenon; evaporation is a surface phenomenon. 2. Boiling occurs at a fixed temperature; evaporation occurs at all temperatures below boiling point. 3. Evaporation causes cooling.' }
        ]
      },
      {
        id: 'sci-ch3',
        number: 'Ch 3',
        title: 'Atoms and Molecules',
        readTime: '8 min',
        summary: 'Laws of chemical combination, Dalton’s atomic theory, writing chemical formulae, and molecular mass.',
        notes: [
          {
            heading: '1. Laws of Chemical Combination',
            points: [
              '<strong>Law of Conservation of Mass (Lavoisier):</strong> Mass can neither be created nor destroyed in a chemical reaction.',
              '<strong>Law of Constant Proportions (Proust):</strong> In a chemical substance, elements are always present in definite proportions by mass (e.g., H₂O always has H:O = 1:8 by mass).'
            ]
          },
          {
            heading: '2. Writing Formulae (Crisscross Method) & Molecular Mass',
            points: [
              'Write symbols of cation and anion with their valencies, then crisscross the valencies to subscripts (divide by common factor if any).',
              'Molecular mass = sum of atomic masses of all atoms in a molecule (in u).'
            ],
            formula: 'H = 1u  |  C = 12u  |  N = 14u  |  O = 16u  |  Na = 23u  |  S = 32u  |  Cl = 35.5u  |  Ca = 40u'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 3 • Q5',
            question: 'Calculate the molecular mass of H₂SO₄ and CaCO₃.',
            hint: 'Add atomic masses multiplied by atom counts.',
            steps: [
              'For H₂SO₄: 2(H) + 1(S) + 4(O) = 2(1) + 32 + 4(16) = 2 + 32 + 64 = 98 u.',
              'For CaCO₃: 1(Ca) + 1(C) + 3(O) = 40 + 12 + 3(16) = 40 + 12 + 48 = 100 u.'
            ],
            answer: 'H₂SO₄ = 98 u, CaCO₃ = 100 u'
          }
        ],
        quiz: [
          {
            q: 'The chemical formula of Aluminium Sulphate is:',
            options: ['AlSO₄', 'Al₂(SO₄)₃', 'Al₃(SO₄)₂', 'Al₂SO₄'],
            correct: 1,
            explanation: 'Valency of Al³⁺ is 3 and SO₄²⁻ is 2. Crisscrossing gives Al₂(SO₄)₃.'
          },
          {
            q: 'In Ammonia (NH₃), Nitrogen and Hydrogen combine in the mass ratio:',
            options: ['1 : 3', '14 : 3', '14 : 1', '3 : 14'],
            correct: 1,
            explanation: 'N = 14u, 3 × H = 3u, so mass ratio N : H = 14 : 3.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Write the chemical formulae of: (a) Magnesium chloride, (b) Calcium oxide, (c) Sodium carbonate.', a: '(a) MgCl₂, (b) CaO (valencies 2, 2 simplify to 1:1), (c) Na₂CO₃.' }
        ]
      },
      {
        id: 'sci-ch5',
        number: 'Ch 5',
        title: 'The Fundamental Unit of Life',
        readTime: '8 min',
        summary: 'Cell discovery, osmosis, prokaryotic vs eukaryotic cells, and key organelles (Mitochondria, ER, Golgi, Lysosomes).',
        notes: [
          {
            heading: '1. Plasma Membrane & Osmosis',
            points: [
              '<strong>Plasma Membrane:</strong> Selectively permeable membrane made of lipids and proteins.',
              '<strong>Hypotonic solution:</strong> Medium has higher water concentration than cell → cell swells (endosmosis).',
              '<strong>Isotonic solution:</strong> Equal concentration → no net movement.',
              '<strong>Hypertonic solution:</strong> Medium has lower water concentration → cell shrinks (exosmosis / plasmolysis in plant cells).'
            ]
          },
          {
            heading: '2. Organelles Quick Reference',
            points: [
              '<strong>Mitochondria:</strong> Powerhouse of the cell; synthesises ATP; has its own DNA and ribosomes.',
              '<strong>Lysosomes:</strong> Suicide bags; contain digestive enzymes to clean damaged organelles.',
              '<strong>Golgi Apparatus:</strong> Packaging, modifying, and dispatching unit; forms lysosomes.',
              '<strong>Plastids (Plants only):</strong> Chloroplasts (photosynthesis), Chromoplasts (colour), Leucoplasts (starch/oil storage).'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 5 • Q3',
            question: 'What would happen if the plasma membrane ruptures or breaks down?',
            hint: 'Recall the role of plasma membrane as a protective, selectively permeable boundary.',
            steps: [
              'The plasma membrane maintains the internal environment and regulates entry/exit of substances.',
              'If it ruptures, cellular contents will leak out and harmful external materials will enter.',
              'The cell will lose its structural integrity and eventually die.'
            ],
            answer: 'The cell will lose selective permeability, spill its contents, and die.'
          }
        ],
        quiz: [
          {
            q: 'Which cell organelle is known as the "suicide bag" of the cell?',
            options: ['Mitochondria', 'Golgi body', 'Lysosome', 'Ribosome'],
            correct: 2,
            explanation: 'Lysosomes contain powerful digestive enzymes that can digest the cell itself if damaged.'
          },
          {
            q: 'Which two organelles possess their own DNA and ribosomes?',
            options: ['Golgi & ER', 'Mitochondria & Plastids', 'Lysosomes & Vacuoles', 'Nucleolus & Centrosome'],
            correct: 1,
            explanation: 'Mitochondria and Plastids are semi-autonomous organelles with circular DNA and 70S ribosomes.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Differentiate between Prokaryotic and Eukaryotic cells.', a: 'Prokaryotic: No nuclear membrane (nucleoid), membrane-bound organelles absent, size 1–10 µm (e.g., bacteria). Eukaryotic: Well-defined nucleus with nuclear membrane, membrane-bound organelles present, size 5–100 µm.' }
        ]
      },
      {
        id: 'sci-ch7',
        number: 'Ch 7',
        title: 'Motion',
        readTime: '9 min',
        summary: 'Distance vs displacement, speed vs velocity, acceleration, distance-time & velocity-time graphs, and 3 equations of motion.',
        notes: [
          {
            heading: '1. Core Kinematics & Graphs',
            points: [
              '<strong>Distance:</strong> Total path length (scalar, always ≥ 0). <strong>Displacement:</strong> Shortest straight-line distance from start to end (vector, can be 0 or negative).',
              'Slope of Distance–Time graph = <strong>Speed</strong>.',
              'Slope of Velocity–Time graph = <strong>Acceleration</strong>; Area under Velocity–Time graph = <strong>Displacement / Distance</strong>.'
            ],
            formula: 'v = u + at  |  s = ut + ½at²  |  v² − u² = 2as\nUniform Circular Motion: v = 2πr / t (accelerated motion because direction changes!)',
            tip: 'If a body starts from rest, u = 0. If it comes to rest (brakes applied), v = 0 and acceleration a is negative (retardation).'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 7 • Q1',
            question: 'An athlete completes one round of a circular track of diameter 200 m in 40 s. What will be the distance covered and the displacement at the end of 2 minutes 20 s?',
            hint: '2 min 20 s = 140 s. Find number of rounds = 140 / 40 = 3.5 rounds.',
            steps: [
              'Diameter d = 200 m ⇒ Radius r = 100 m.',
              'Total time t = 2 × 60 + 20 = 140 s.',
              'Number of rounds = 140 / 40 = 3.5 rounds.',
              'Distance = 3.5 × (2πr) = 3.5 × 2 × (22/7) × 100 = 2200 m.',
              'After 3.5 rounds, the athlete is diametrically opposite to the starting point, so Displacement = diameter = 200 m.'
            ],
            answer: 'Distance = 2200 m, Displacement = 200 m'
          }
        ],
        quiz: [
          {
            q: 'The area under a velocity–time graph represents:',
            options: ['Acceleration', 'Speed', 'Displacement', 'Force'],
            correct: 2,
            explanation: 'Area = velocity × time = displacement (distance in straight-line motion without reversal).'
          },
          {
            q: 'A train starting from rest attains a velocity of 72 km/h in 5 minutes. Assuming uniform acceleration, the acceleration is:',
            options: ['1/15 m/s²', '1/10 m/s²', '2/15 m/s²', '4 m/s²'],
            correct: 0,
            explanation: 'u = 0, v = 72 × (5/18) = 20 m/s, t = 5 × 60 = 300 s. a = (20 − 0)/300 = 1/15 m/s².'
          },
          {
            q: 'Uniform circular motion is an example of accelerated motion because:',
            options: ['Speed increases', 'Direction of velocity changes continuously', 'Radius changes', 'Mass changes'],
            correct: 1,
            explanation: 'Velocity has both magnitude and direction; changing direction means velocity changes, hence accelerated.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'A car accelerates uniformly from 18 km/h to 36 km/h in 5 s. Calculate (i) acceleration and (ii) distance covered.', a: 'u = 5 m/s, v = 10 m/s, t = 5 s. (i) a = (10−5)/5 = 1 m/s². (ii) s = ut + ½at² = 5(5) + ½(1)(25) = 37.5 m.' }
        ]
      },
      {
        id: 'sci-ch8',
        number: 'Ch 8',
        title: 'Force and Laws of Motion',
        readTime: '8 min',
        summary: 'Newton’s First, Second, and Third Laws of Motion, inertia, momentum, and real-life applications.',
        notes: [
          {
            heading: '1. Newton’s Three Laws',
            points: [
              '<strong>1st Law (Law of Inertia):</strong> An object remains at rest or uniform motion unless acted upon by an unbalanced force. Mass is the measure of inertia.',
              '<strong>2nd Law:</strong> Rate of change of momentum is directly proportional to the applied unbalanced force (F = ma).',
              '<strong>3rd Law:</strong> To every action, there is an equal and opposite reaction acting on two <em>different</em> bodies.'
            ],
            formula: 'Momentum p = mv (kg·m/s)  |  F = m(v − u)/t = ma (1 N = 1 kg·m/s²)',
            tip: 'Why does a cricketer pull hands back while catching a ball? Increasing time Δt reduces rate of change of momentum F = Δp/Δt, preventing injury!'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 8 • Q7',
            question: 'A 8000 kg engine pulls a train of 5 wagons, each of 2000 kg, along a horizontal track. If the engine exerts a force of 40000 N and the track offers a friction force of 5000 N, calculate the net accelerating force and the acceleration of the train.',
            hint: 'Net force = Applied force − Friction. Total mass = Engine + 5 wagons.',
            steps: [
              'Net accelerating force F_net = 40000 N − 5000 N = 35000 N.',
              'Total mass M = 8000 + (5 × 2000) = 18000 kg.',
              'Acceleration a = F_net / M = 35000 / 18000 = 35/18 ≈ 1.94 m/s².'
            ],
            answer: 'Net Force = 35000 N, Acceleration = 1.94 m/s²'
          }
        ],
        quiz: [
          {
            q: 'Which has greater inertia: a 5-rupee coin or a 1-rupee coin?',
            options: ['1-rupee coin', '5-rupee coin', 'Both have equal inertia', 'Cannot be determined'],
            correct: 1,
            explanation: 'Inertia is directly proportional to mass; the 5-rupee coin has more mass, hence greater inertia.'
          },
          {
            q: 'SI unit of momentum is:',
            options: ['kg·m/s²', 'kg·m/s', 'N·m', 'm/s²'],
            correct: 1,
            explanation: 'p = m × v ⇒ kg × m/s.'
          }
        ],
        importantQuestions: [
          { marks: 2, q: 'Why do passengers fall forward when a moving bus suddenly stops?', a: 'Due to inertia of motion, the upper body tends to stay in motion while the feet come to rest with the bus floor.' }
        ]
      },
      {
        id: 'sci-ch9',
        number: 'Ch 9',
        title: 'Gravitation',
        readTime: '8 min',
        summary: 'Universal Law of Gravitation, acceleration due to gravity g, mass vs weight, thrust, pressure, and Archimedes’ principle.',
        notes: [
          {
            heading: '1. Universal Law & Free Fall',
            points: [
              '<strong>Universal Law:</strong> F = G M m / d², where G = 6.67 × 10⁻¹¹ N·m²/kg².',
              '<strong>Mass vs Weight:</strong> Mass is constant everywhere (kg); Weight W = m × g (Newton), and on the Moon W_moon = (1/6) W_earth.',
              '<strong>Archimedes’ Principle:</strong> Upward buoyant force = weight of fluid displaced by the body.'
            ],
            formula: 'g = GM / R² ≈ 9.8 m/s²  |  Pressure = Thrust / Area (Pa = N/m²)'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 9 • Q12',
            question: 'Gravitational force on the surface of the moon is only 1/6 as strong as gravitational force on the earth. What is the weight in newtons of a 10 kg object on the moon and on the earth?',
            hint: 'First find weight on Earth using W = m × g (g = 9.8 m/s²).',
            steps: [
              'Mass m = 10 kg, g_earth = 9.8 m/s².',
              'Weight on Earth = 10 × 9.8 = 98 N.',
              'Weight on Moon = (1/6) × 98 = 16.33 N.'
            ],
            answer: 'Earth: 98 N, Moon: 16.33 N'
          }
        ],
        quiz: [
          {
            q: 'If the distance between two masses is halved, the gravitational force between them becomes:',
            options: ['Half', 'Double', 'Four times', 'One-fourth'],
            correct: 2,
            explanation: 'F ∝ 1/d². Halving d makes denominator (1/2)² = 1/4, so F becomes 4 times.'
          },
          {
            q: 'An object floats in water when:',
            options: ['Its density > density of water', 'Its density ≤ density of water', 'Its mass is zero', 'g = 0'],
            correct: 1,
            explanation: 'When object density is less than or equal to water, buoyant force supports its weight.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Why does a sharp knife cut better than a blunt knife?', a: 'Pressure = Thrust / Area. A sharp edge has smaller contact area, producing higher pressure for the same applied force.' }
        ]
      },
      {
        id: 'sci-ch10',
        number: 'Ch 10',
        title: 'Work and Energy',
        readTime: '7 min',
        summary: 'Scientific definition of work, kinetic & potential energy, conservation of energy, and commercial unit of energy.',
        notes: [
          {
            heading: '1. Work, Energy & Power',
            points: [
              '<strong>Work (W):</strong> Done only when a force causes displacement in the direction of force (W = F × s). If force and displacement are perpendicular (90°), W = 0.',
              '<strong>Law of Conservation of Energy:</strong> Energy can neither be created nor destroyed; total mechanical energy (KE + PE) remains constant.'
            ],
            formula: 'W = F·s (Joule)  |  KE = ½mv²  |  PE = mgh  |  Power P = W / t (Watt)\n1 kWh (1 commercial unit) = 3.6 × 10⁶ J'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Ex 10 • Q14',
            question: 'An electric heater is rated 1500 W. How much energy does it use in 10 hours?',
            hint: 'Convert 1500 W to kW first, then multiply by hours.',
            steps: [
              'Power P = 1500 W = 1.5 kW.',
              'Time t = 10 hours.',
              'Energy E = P × t = 1.5 kW × 10 h = 15 kWh (or 15 units).'
            ],
            answer: '15 kWh (15 units)'
          }
        ],
        quiz: [
          {
            q: 'A porter carries a load of 20 kg on his head and walks 10 m on a level road. The work done against gravity is:',
            options: ['200 J', '2000 J', '0 J', '20 J'],
            correct: 2,
            explanation: 'Gravitational force acts vertically downward while displacement is horizontal (90°), so work done against gravity is 0 J.'
          },
          {
            q: '1 kWh is equal to:',
            options: ['3.6 × 10⁵ J', '3.6 × 10⁶ J', '3600 J', '1000 J'],
            correct: 1,
            explanation: '1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Certain force acting on a 20 kg mass changes its velocity from 5 m/s to 2 m/s. Calculate the work done by the force.', a: 'W = Change in KE = ½m(v² − u²) = ½(20)(4 − 25) = 10 × (−21) = −210 J.' }
        ]
      }
    ]
  }
};
