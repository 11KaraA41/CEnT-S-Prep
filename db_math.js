window.DB_MATH = [
    {
        "id": "math-arch-01-exponent-identities",
        "title": "Exponent Identities & Algebraic Laws",
        "q": "Consider the following statements, valid for all real numbers x > 0 and y > 0:\nI. x<sup>0</sup> = 0\nII. x<sup>−2</sup> = −2x\nIII. (x − y)<sup>2</sup> = x<sup>2</sup> − y<sup>2</sup>\nIV. x<sup>−2</sup> = 1 / x<sup>2</sup>\nV. (x<sup>m</sup>)<sup>n</sup> = x<sup>m+n</sup> for all real numbers m and n\nWhich of the statements is true?",
        "options": [
            "Only statement I",
            "Only statement II",
            "Only statement III",
            "Only statement IV",
            "Only statement V"
        ],
        "ans": 3,
        "expEn": "Step 1: Recall the definition of a negative exponent: for any nonzero real number x, x<sup>−n</sup> = 1 / x<sup>n</sup>. Thus x<sup>−2</sup> = 1 / x<sup>2</sup> is always true for x > 0 (Statement IV).\nStep 2: Check why every other statement fails:\n• I is false because x<sup>0</sup> = 1 for all x ≠ 0, not 0.\n• II is false because a negative exponent means taking the reciprocal, not multiplying by −2.\n• III is false because (x − y)<sup>2</sup> = x<sup>2</sup> − 2xy + y<sup>2</sup> (missing −2xy).\n• V is false because (x<sup>m</sup>)<sup>n</sup> = x<sup>m·n</sup>, not x<sup>m+n</sup>.",
        "expRu": "Шаг 1: Вспомним определение отрицательной степени: для любого x ≠ 0 выполняется x<sup>−n</sup> = 1 / x<sup>n</sup>. Поэтому x<sup>−2</sup> = 1 / x<sup>2</sup> всегда верно при x > 0 (утверждение IV).\nШаг 2: Проверим, почему остальные неверны:\n• I неверно: любое ненулевое число в нулевой степени равно 1, а не 0.\n• II неверно: отрицательный показатель означает обратную величину, а не умножение на −2.\n• III неверно: (x − y)<sup>2</sup> = x<sup>2</sup> − 2xy + y<sup>2</sup> (потеряно удвоенное произведение −2xy).\n• V неверно: при возведении степени в степень показатели перемножаются: (x<sup>m</sup>)<sup>n</sup> = x<sup>m·n</sup>.",
        "expIt": "Passaggio 1: Ricordiamo la definizione di esponente negativo: per ogni numero reale x ≠ 0 vale x<sup>−n</sup> = 1 / x<sup>n</sup>. Dunque x<sup>−2</sup> = 1 / x<sup>2</sup> è sempre vera per x > 0 (affermazione IV).\nPassaggio 2: Verifichiamo perché le altre sono false:\n• I è falsa perché x<sup>0</sup> = 1 per ogni x ≠ 0, non 0.\n• II è falsa perché l'esponente negativo indica il reciproco, non il prodotto per −2.\n• III è falsa perché (x − y)<sup>2</sup> = x<sup>2</sup> − 2xy + y<sup>2</sup> (manca il doppio prodotto −2xy).\n• V è falsa perché nella potenza di potenza gli esponenti si moltiplicano: (x<sup>m</sup>)<sup>n</sup> = x<sup>m·n</sup>."
    },
    {
        "id": "math-arch-02-fractional-power-product",
        "title": "Product of Monomials with Fractional Exponents",
        "q": "For a positive real number b, the expression 4b<sup>1/3</sup> × 3b is equal to:",
        "options": [
            "12b<sup>1/3</sup>",
            "7b<sup>4/3</sup>",
            "12b<sup>−2/3</sup>",
            "12b<sup>2</sup>",
            "12b<sup>4/3</sup>"
        ],
        "ans": 4,
        "expEn": "Step 1: Separate numerical coefficients and powers of b: (4 × 3) · (b<sup>1/3</sup> · b<sup>1</sup>).\nStep 2: Multiply coefficients: 4 × 3 = 12.\nStep 3: When multiplying powers with the same base, add the exponents: 1/3 + 1 = 1/3 + 3/3 = 4/3. Therefore the result is 12b<sup>4/3</sup>.",
        "expRu": "Шаг 1: Сгруппируем отдельно числовые коэффициенты и степени с основанием b: (4 × 3) · (b<sup>1/3</sup> · b<sup>1</sup>).\nШаг 2: Перемножим коэффициенты: 4 × 3 = 12.\nШаг 3: При умножении степеней с одинаковым основанием показатели складываются: 1/3 + 1 = 1/3 + 3/3 = 4/3. Итого: 12b<sup>4/3</sup>.",
        "expIt": "Passaggio 1: Separiamo i coefficienti numerici e le potenze di b: (4 × 3) · (b<sup>1/3</sup> · b<sup>1</sup>).\nPassaggio 2: Moltiplichiamo i coefficienti: 4 × 3 = 12.\nPassaggio 3: Nel prodotto di potenze con la stessa base si sommano gli esponenti: 1/3 + 1 = 1/3 + 3/3 = 4/3. Il risultato è 12b<sup>4/3</sup>."
    },
    {
        "id": "math-arch-03-fractional-power-quotient",
        "title": "Quotient of Monomials with Fractional Exponents",
        "q": "For a positive real number c, which expression is equivalent to (10c<sup>5/3</sup>) / (2c)?",
        "options": [
            "5c<sup>8/3</sup>",
            "5c<sup>2/3</sup>",
            "5c<sup>−2/3</sup>",
            "8c<sup>2/3</sup>",
            "5c<sup>5/3</sup>"
        ],
        "ans": 1,
        "expEn": "Step 1: Divide the numerical coefficients: 10 / 2 = 5.\nStep 2: Note that c = c<sup>1</sup>. When dividing powers with the same base, subtract the denominator's exponent from the numerator's exponent: 5/3 − 1 = 5/3 − 3/3 = 2/3.\nStep 3: Combine both parts to get 5c<sup>2/3</sup>.",
        "expRu": "Шаг 1: Разделим числовые коэффициенты: 10 / 2 = 5.\nШаг 2: Помним, что c = c<sup>1</sup>. При делении степеней с одинаковым основанием показатели вычитаются: 5/3 − 1 = 5/3 − 3/3 = 2/3.\nШаг 3: Объединяем результат: 5c<sup>2/3</sup>.",
        "expIt": "Passaggio 1: Dividiamo i coefficienti numerici: 10 / 2 = 5.\nPassaggio 2: Ricordando che c = c<sup>1</sup>, nel quoziente di potenze con la stessa base sottraiamo gli esponenti: 5/3 − 1 = 5/3 − 3/3 = 2/3.\nPassaggio 3: Otteniamo 5c<sup>2/3</sup>."
    },
    {
        "id": "math-arch-04-power-of-monomial",
        "title": "Raising a Fractional-Power Monomial to a Power",
        "q": "For a positive real number k, the expression (3k<sup>2/3</sup>)<sup>2</sup> is equal to:",
        "options": [
            "6k<sup>4/3</sup>",
            "9k<sup>2/3</sup>",
            "9k<sup>4/3</sup>",
            "9k<sup>8/3</sup>",
            "6k<sup>2/3</sup>"
        ],
        "ans": 2,
        "expEn": "Step 1: Apply the power of a product rule (ab)<sup>n</sup> = a<sup>n</sup> b<sup>n</sup>: (3k<sup>2/3</sup>)<sup>2</sup> = 3<sup>2</sup> · (k<sup>2/3</sup>)<sup>2</sup>.\nStep 2: Compute 3<sup>2</sup> = 9 (avoid the common mistake of multiplying 3 × 2 = 6).\nStep 3: Multiply the exponents of k: (2/3) × 2 = 4/3, giving 9k<sup>4/3</sup>.",
        "expRu": "Шаг 1: Применим правило степени произведения (ab)<sup>n</sup> = a<sup>n</sup> b<sup>n</sup>: (3k<sup>2/3</sup>)<sup>2</sup> = 3<sup>2</sup> · (k<sup>2/3</sup>)<sup>2</sup>.\nШаг 2: Возводим коэффициент в квадрат: 3<sup>2</sup> = 9 (частая ловушка — умножить 3 на 2 и получить 6).\nШаг 3: Перемножаем показатели степени k: (2/3) × 2 = 4/3. Итог: 9k<sup>4/3</sup>.",
        "expIt": "Passaggio 1: Applichiamo la proprietà della potenza di un prodotto (ab)<sup>n</sup> = a<sup>n</sup> b<sup>n</sup>: (3k<sup>2/3</sup>)<sup>2</sup> = 3<sup>2</sup> · (k<sup>2/3</sup>)<sup>2</sup>.\nPassaggio 2: Calcoliamo 3<sup>2</sup> = 9 (attenzione a non fare 3 × 2 = 6).\nPassaggio 3: Moltiplichiamo gli esponenti di k: (2/3) × 2 = 4/3, ottenendo 9k<sup>4/3</sup>."
    },
    {
        "id": "math-arch-05-nested-power-quotient",
        "title": "Nested Powers & Quotient Simplification",
        "q": "For every real number m > 0, the expression (m<sup>4/3</sup>)<sup>3</sup> / m<sup>6</sup> is equal to:",
        "options": [
            "m<sup>−2/3</sup>",
            "m<sup>−2</sup>",
            "m<sup>2</sup>",
            "m<sup>−10/3</sup>",
            "m<sup>10/3</sup>"
        ],
        "ans": 1,
        "expEn": "Step 1: Simplify the numerator using (m<sup>a</sup>)<sup>b</sup> = m<sup>ab</sup>: (m<sup>4/3</sup>)<sup>3</sup> = m<sup>(4/3) × 3</sup> = m<sup>4</sup>.\nStep 2: Divide by m<sup>6</sup> by subtracting exponents: m<sup>4</sup> / m<sup>6</sup> = m<sup>4 − 6</sup> = m<sup>−2</sup>.",
        "expRu": "Шаг 1: Упростим числитель по правилу (m<sup>a</sup>)<sup>b</sup> = m<sup>ab</sup>: (m<sup>4/3</sup>)<sup>3</sup> = m<sup>(4/3) × 3</sup> = m<sup>4</sup>.\nШаг 2: Разделим на m<sup>6</sup>, вычитая показатели: m<sup>4</sup> / m<sup>6</sup> = m<sup>4 − 6</sup> = m<sup>−2</sup>.",
        "expIt": "Passaggio 1: Semplifichiamo il numeratore con la regola (m<sup>a</sup>)<sup>b</sup> = m<sup>ab</sup>: (m<sup>4/3</sup>)<sup>3</sup> = m<sup>(4/3) × 3</sup> = m<sup>4</sup>.\nPassaggio 2: Dividiamo per m<sup>6</sup> sottraendo gli esponenti: m<sup>4</sup> / m<sup>6</sup> = m<sup>4 − 6</sup> = m<sup>−2</sup>."
    },
    {
        "id": "math-arch-06-product-sign-parity",
        "title": "Sign of Products with Opposite-Sign Variables",
        "q": "Let u < 0 < v. Which of the following expressions is certainly negative?",
        "options": [
            "u<sup>2</sup>v<sup>5</sup>",
            "u<sup>5</sup>v<sup>4</sup>",
            "(−u)<sup>3</sup>v<sup>2</sup>",
            "u<sup>4</sup>v<sup>3</sup>",
            "(−u)<sup>2</sup>v"
        ],
        "ans": 1,
        "expEn": "Step 1: Since v > 0, every power of v is strictly positive.\nStep 2: Since u < 0, −u > 0, and any even power of u is positive (u<sup>2</sup> > 0, u<sup>4</sup> > 0), while any odd power of u is negative (u<sup>5</sup> < 0).\nStep 3: Therefore u<sup>5</sup> v<sup>4</sup> = (negative) × (positive) < 0, whereas all other options are products of positive factors.",
        "expRu": "Шаг 1: Так как v > 0, любая степень числа v строго положительна.\nШаг 2: Так как u < 0, число −u положительно, и любая чётная степень u положительна (u<sup>2</sup> > 0, u<sup>4</sup> > 0), а нечётная степень отрицательна (u<sup>5</sup> < 0).\nШаг 3: Значит u<sup>5</sup> v<sup>4</sup> = (−) × (+) < 0 — единственный гарантированно отрицательный вариант.",
        "expIt": "Passaggio 1: Poiché v > 0, ogni potenza di v è strettamente positiva.\nPassaggio 2: Poiché u < 0, abbiamo −u > 0 e ogni potenza pari di u è positiva (u<sup>2</sup> > 0, u<sup>4</sup> > 0), mentre una potenza dispari è negativa (u<sup>5</sup> < 0).\nPassaggio 3: Dunque u<sup>5</sup> v<sup>4</sup> = (negativo) × (positivo) < 0 è l'unica espressione certamente negativa."
    },
    {
        "id": "math-arch-07-negative-base-parity",
        "title": "Parity & Sign of Integer Powers of a Negative Base",
        "q": "Let z be a negative real number and let k be a positive integer. Which statement is always true?",
        "options": [
            "z<sup>k</sup> > 0 exactly when k is even",
            "z<sup>k</sup> < 0 exactly when k is even",
            "z<sup>k</sup> < 0 for every positive integer k",
            "z<sup>k</sup> > 0 for every positive integer k",
            "z<sup>k</sup> = 0 whenever k is odd"
        ],
        "ans": 0,
        "expEn": "Step 1: Write z = −|z| with |z| > 0, so z<sup>k</sup> = (−1)<sup>k</sup> |z|<sup>k</sup>.\nStep 2: Since |z|<sup>k</sup> > 0 always, the sign of z<sup>k</sup> is determined solely by (−1)<sup>k</sup>: it equals +1 when k is even and −1 when k is odd.\nStep 3: Hence z<sup>k</sup> > 0 holds if and only if k is even.",
        "expRu": "Шаг 1: Представим z = −|z|, где |z| > 0. Тогда z<sup>k</sup> = (−1)<sup>k</sup> · |z|<sup>k</sup>.\nШаг 2: Множитель |z|<sup>k</sup> всегда положителен, поэтому знак целиком зависит от (−1)<sup>k</sup>: при чётном k это +1, при нечётном — −1.\nШаг 3: Следовательно, z<sup>k</sup> > 0 выполняется тогда и только тогда, когда k — чётное.",
        "expIt": "Passaggio 1: Scriviamo z = −|z| con |z| > 0, quindi z<sup>k</sup> = (−1)<sup>k</sup> · |z|<sup>k</sup>.\nPassaggio 2: Poiché |z|<sup>k</sup> > 0 sempre, il segno di z<sup>k</sup> dipende solo da (−1)<sup>k</sup>, che vale +1 se k è pari e −1 se k è dispari.\nPassaggio 3: Dunque z<sup>k</sup> > 0 vale esattamente quando k è pari."
    },
    {
        "id": "math-arch-08-parentheses-negative-eval",
        "title": "Parentheses & Sign Order with Negative Substitution",
        "q": "Let p = −4. The value of (−p)<sup>2</sup> − (−p<sup>2</sup>) is:",
        "options": [
            "−32",
            "−16",
            "0",
            "16",
            "32"
        ],
        "ans": 4,
        "expEn": "Step 1: Compute the first term carefully: −p = −(−4) = 4, so (−p)<sup>2</sup> = 4<sup>2</sup> = 16.\nStep 2: Compute the second term respecting order of operations (exponent before unary minus): p<sup>2</sup> = (−4)<sup>2</sup> = 16, so −p<sup>2</sup> = −16, and −(−p<sup>2</sup>) = −(−16) = +16.\nStep 3: Add the two results: 16 + 16 = 32.",
        "expRu": "Шаг 1: Аккуратно вычислим первое слагаемое: −p = −(−4) = 4, значит (−p)<sup>2</sup> = 4<sup>2</sup> = 16.\nШаг 2: Вычислим второе с учётом приоритета операций (сначала степень, потом минус): p<sup>2</sup> = (−4)<sup>2</sup> = 16, значит −p<sup>2</sup> = −16, а −(−p<sup>2</sup>) = −(−16) = +16.\nШаг 3: Складываем: 16 + 16 = 32.",
        "expIt": "Passaggio 1: Calcoliamo il primo termine: −p = −(−4) = 4, quindi (−p)<sup>2</sup> = 4<sup>2</sup> = 16.\nPassaggio 2: Calcoliamo il secondo rispettando la priorità delle operazioni (prima la potenza, poi il segno meno): p<sup>2</sup> = (−4)<sup>2</sup> = 16, quindi −p<sup>2</sup> = −16 e −(−p<sup>2</sup>) = +16.\nPassaggio 3: Sommiamo i due valori: 16 + 16 = 32."
    },
    {
        "id": "math-arch-09-quotient-sign-exception",
        "title": "Sign of Rational Monomials (Exception Format)",
        "q": "Let u and v be real numbers satisfying u < 0 < v. All of the following inequalities are true EXCEPT one. Which one?",
        "options": [
            "u<sup>2</sup> / v<sup>3</sup> > 0",
            "u<sup>3</sup> / v<sup>4</sup> < 0",
            "u<sup>6</sup> / v<sup>5</sup> < 0",
            "u<sup>5</sup> / v<sup>2</sup> < 0",
            "u / v<sup>3</sup> < 0"
        ],
        "ans": 2,
        "expEn": "Step 1: Since v > 0, every power of v in the denominators is strictly positive, so the sign of each fraction matches the sign of its numerator.\nStep 2: Since u < 0, odd powers of u (u, u<sup>3</sup>, u<sup>5</sup>) are negative and even powers (u<sup>2</sup>, u<sup>6</sup>) are positive.\nStep 3: Thus u<sup>6</sup> / v<sup>5</sup> > 0, which makes the inequality u<sup>6</sup> / v<sup>5</sup> < 0 false.",
        "expRu": "Шаг 1: Так как v > 0, все знаменатели положительны, поэтому знак каждой дроби совпадает со знаком числителя.\nШаг 2: При u < 0 нечётные степени (u, u<sup>3</sup>, u<sup>5</sup>) отрицательны, а чётные (u<sup>2</sup>, u<sup>6</sup>) положительны.\nШаг 3: Значит u<sup>6</sup> / v<sup>5</sup> > 0, поэтому утверждение u<sup>6</sup> / v<sup>5</sup> < 0 неверно (это и есть исключение).",
        "expIt": "Passaggio 1: Poiché v > 0, tutti i denominatori sono positivi e il segno di ciascuna frazione coincide con quello del numeratore.\nPassaggio 2: Essendo u < 0, le potenze dispari (u, u<sup>3</sup>, u<sup>5</sup>) sono negative mentre quelle pari (u<sup>2</sup>, u<sup>6</sup>) sono positive.\nPassaggio 3: Quindi u<sup>6</sup> / v<sup>5</sup> > 0, il che rende falsa la disuguaglianza u<sup>6</sup> / v<sup>5</sup> < 0."
    },
    {
        "id": "math-arch-10-exponential-base-match",
        "title": "Exponential Base Matching & Parameter Equation",
        "q": "Let x be real and let s = 16<sup>x</sup>. Which value of k makes the identity 2<sup>12x</sup> = s<sup>k</sup> true for every real number x?",
        "options": [
            "2",
            "4",
            "3",
            "6",
            "8"
        ],
        "ans": 2,
        "expEn": "Step 1: Express s using base 2: since 16 = 2<sup>4</sup>, we have s = 16<sup>x</sup> = (2<sup>4</sup>)<sup>x</sup> = 2<sup>4x</sup>.\nStep 2: Raise both sides to the power k: s<sup>k</sup> = (2<sup>4x</sup>)<sup>k</sup> = 2<sup>4kx</sup>.\nStep 3: For 2<sup>12x</sup> = 2<sup>4kx</sup> to hold for every real x, the exponents must be identical: 4k = 12, so k = 3.",
        "expRu": "Шаг 1: Переведём s к основанию 2: так как 16 = 2<sup>4</sup>, имеем s = 16<sup>x</sup> = (2<sup>4</sup>)<sup>x</sup> = 2<sup>4x</sup>.\nШаг 2: Возведём обе части в степень k: s<sup>k</sup> = (2<sup>4x</sup>)<sup>k</sup> = 2<sup>4kx</sup>.\nШаг 3: Чтобы равенство 2<sup>12x</sup> = 2<sup>4kx</sup> выполнялось для всех x, приравниваем показатели: 4k = 12, откуда k = 3.",
        "expIt": "Passaggio 1: Esprimiamo s in base 2: poiché 16 = 2<sup>4</sup>, si ha s = 16<sup>x</sup> = (2<sup>4</sup>)<sup>x</sup> = 2<sup>4x</sup>.\nPassaggio 2: Eleviamo alla potenza k: s<sup>k</sup> = (2<sup>4x</sup>)<sup>k</sup> = 2<sup>4kx</sup>.\nPassaggio 3: Affinché 2<sup>12x</sup> = 2<sup>4kx</sup> valga per ogni x reale, deve essere 4k = 12, quindi k = 3."
    },
    {
        "id": "math-arch-11-zero-exponent-fraction",
        "title": "Zero-Exponent & Rational Fraction Arithmetic",
        "q": "What is the value of (4 + 3(−5)<sup>0</sup>) / 7 + 2 / 3?",
        "options": [
            "11/21",
            "5/3",
            "13/21",
            "1/3",
            "7/3"
        ],
        "ans": 1,
        "expEn": "Step 1: Any nonzero number raised to the power 0 equals 1, so (−5)<sup>0</sup> = 1.\nStep 2: Evaluate the first fraction: (4 + 3 × 1) / 7 = 7 / 7 = 1.\nStep 3: Add 2/3: 1 + 2/3 = 3/3 + 2/3 = 5/3.",
        "expRu": "Шаг 1: Любое ненулевое число в нулевой степени равно 1, поэтому (−5)<sup>0</sup> = 1.\nШаг 2: Вычислим первую дробь: (4 + 3 × 1) / 7 = 7 / 7 = 1.\nШаг 3: Прибавим 2/3: 1 + 2/3 = 3/3 + 2/3 = 5/3.",
        "expIt": "Passaggio 1: Qualsiasi numero diverso da zero elevato a 0 vale 1, quindi (−5)<sup>0</sup> = 1.\nPassaggio 2: Calcoliamo la prima frazione: (4 + 3 × 1) / 7 = 7 / 7 = 1.\nPassaggio 3: Sommiamo 2/3: 1 + 2/3 = 3/3 + 2/3 = 5/3."
    },
    {
        "id": "math-arch-12-zero-over-negative-power",
        "title": "Ratio of Zero Exponent to Negative Exponent",
        "q": "The expression (−7)<sup>0</sup> / 5<sup>−1</sup> is equal to:",
        "options": [
            "−5",
            "1/5",
            "0",
            "5",
            "−1/5"
        ],
        "ans": 3,
        "expEn": "Step 1: Evaluate the numerator: (−7)<sup>0</sup> = 1 (note the parentheses include the minus sign).\nStep 2: Evaluate the denominator: 5<sup>−1</sup> = 1/5.\nStep 3: Divide 1 by 1/5: 1 / (1/5) = 5.",
        "expRu": "Шаг 1: Вычислим числитель: (−7)<sup>0</sup> = 1 (минус стоит внутри скобок, поэтому в нулевой степени даёт +1).\nШаг 2: Вычислим знаменатель: 5<sup>−1</sup> = 1/5.\nШаг 3: Делим 1 на 1/5 и получаем 5.",
        "expIt": "Passaggio 1: Calcoliamo il numeratore: (−7)<sup>0</sup> = 1 (il segno meno è dentro le parentesi).\nPassaggio 2: Calcoliamo il denominatore: 5<sup>−1</sup> = 1/5.\nPassaggio 3: Dividendo 1 per 1/5 otteniamo 5."
    },
    {
        "id": "math-arch-13-ordered-pair-exponents",
        "title": "Ordered Pair Evaluation with Negative & Zero Exponents",
        "q": "Let p = (1 / 3)<sup>−2</sup> and q = (−9)<sup>0</sup>. Which ordered pair gives the values of (p, q)?",
        "options": [
            "(1/9, 1)",
            "(9, 0)",
            "(−9, 1)",
            "(9, 1)",
            "(6, 1)"
        ],
        "ans": 3,
        "expEn": "Step 1: For p, a negative exponent flips the fraction: (1/3)<sup>−2</sup> = 3<sup>2</sup> = 9.\nStep 2: For q, any nonzero base in parentheses to the 0th power is 1: (−9)<sup>0</sup> = 1.\nStep 3: Therefore (p, q) = (9, 1).",
        "expRu": "Шаг 1: Для p отрицательная степень переворачивает дробь: (1/3)<sup>−2</sup> = 3<sup>2</sup> = 9.\nШаг 2: Для q любое ненулевое число в скобках в степени 0 равно 1: (−9)<sup>0</sup> = 1.\nШаг 3: Получаем пару (p, q) = (9, 1).",
        "expIt": "Passaggio 1: Per p, l'esponente negativo inverte la frazione: (1/3)<sup>−2</sup> = 3<sup>2</sup> = 9.\nPassaggio 2: Per q, qualsiasi base non nulla elevata a 0 vale 1: (−9)<sup>0</sup> = 1.\nPassaggio 3: La coppia ordinata è quindi (9, 1)."
    },
    {
        "id": "math-arch-14-powers-of-ten-fraction",
        "title": "Simplifying Products & Quotients of Powers of 10",
        "q": "The value of ((9 · 10<sup>6</sup>)(4 · 10<sup>−4</sup>)) / (12 · 10<sup>1</sup>) is:",
        "options": [
            "3 · 10<sup>1</sup>",
            "3 · 10<sup>2</sup>",
            "36 · 10<sup>1</sup>",
            "3 · 10<sup>3</sup>",
            "0.3 · 10<sup>1</sup>"
        ],
        "ans": 0,
        "expEn": "Step 1: Separate the numerical coefficients from the powers of 10: ((9 × 4) / 12) · (10<sup>6</sup> · 10<sup>−4</sup> / 10<sup>1</sup>).\nStep 2: Simplify the coefficient: 36 / 12 = 3.\nStep 3: Combine the exponents of 10: 6 + (−4) − 1 = 1. The final value is 3 · 10<sup>1</sup>.",
        "expRu": "Шаг 1: Разделим коэффициенты и степени десятки: ((9 × 4) / 12) · (10<sup>6</sup> · 10<sup>−4</sup> / 10<sup>1</sup>).\nШаг 2: Посчитаем коэффициент: 36 / 12 = 3.\nШаг 3: Соберём показатель степени 10: 6 − 4 − 1 = 1. Получаем 3 · 10<sup>1</sup>.",
        "expIt": "Passaggio 1: Separiamo i coefficienti numerici dalle potenze di 10: ((9 × 4) / 12) · (10<sup>6</sup> · 10<sup>−4</sup> / 10<sup>1</sup>).\nPassaggio 2: Semplifichiamo il coefficiente: 36 / 12 = 3.\nPassaggio 3: Combiniamo gli esponenti di 10: 6 − 4 − 1 = 1. Otteniamo 3 · 10<sup>1</sup>."
    },
    {
        "id": "math-arch-15-quartic-root-count",
        "title": "Number of Real Solutions via Scientific Notation",
        "q": "How many distinct real numbers x satisfy (x<sup>2</sup> − 7)<sup>2</sup> = (5 · 10<sup>2</sup>)(8 · 10<sup>−2</sup>)(1 · 10<sup>−1</sup>)?",
        "options": [
            "Zero",
            "One",
            "Two",
            "Four",
            "Infinite"
        ],
        "ans": 3,
        "expEn": "Step 1: Simplify the right-hand side: (5 × 8 × 1) · 10<sup>2 − 2 − 1</sup> = 40 · 10<sup>−1</sup> = 4.\nStep 2: Take the square root of both sides: x<sup>2</sup> − 7 = 2 or x<sup>2</sup> − 7 = −2.\nStep 3: Solve both cases: x<sup>2</sup> = 9 gives x = ±3 (2 roots), and x<sup>2</sup> = 5 gives x = ±√5 (2 more roots). All four are distinct, so there are Four real solutions.",
        "expRu": "Шаг 1: Упростим правую часть: (5 × 8 × 1) · 10<sup>2 − 2 − 1</sup> = 40 · 10<sup>−1</sup> = 4.\nШаг 2: Извлечём квадратный корень: x<sup>2</sup> − 7 = 2 или x<sup>2</sup> − 7 = −2.\nШаг 3: Решим оба случая: x<sup>2</sup> = 9 даёт x = ±3, а x<sup>2</sup> = 5 даёт x = ±√5. Все четыре корня различны — ответ Four (четыре).",
        "expIt": "Passaggio 1: Semplifichiamo il secondo membro: (5 × 8 × 1) · 10<sup>2 − 2 − 1</sup> = 40 · 10<sup>−1</sup> = 4.\nPassaggio 2: Estraiamo la radice quadrata: x<sup>2</sup> − 7 = 2 oppure x<sup>2</sup> − 7 = −2.\nPassaggio 3: Otteniamo x<sup>2</sup> = 9 (x = ±3) e x<sup>2</sup> = 5 (x = ±√5). Sono tutte distinte, quindi le soluzioni reali sono Four (quattro)."
    },
    {
        "id": "math-arch-16-negative-powers-ten-ratio",
        "title": "Dividing Numbers with Negative Powers of 10",
        "q": "Which proposed value is equal to (15 · 10<sup>−3</sup>) / (5 · 10<sup>−7</sup>)?",
        "options": [
            "3 · 10<sup>−10</sup>",
            "3 · 10<sup>4</sup>",
            "3 · 10<sup>−4</sup>",
            "10 · 10<sup>4</sup>",
            "3 · 10<sup>10</sup>"
        ],
        "ans": 1,
        "expEn": "Step 1: Divide the coefficients: 15 / 5 = 3.\nStep 2: Subtract the denominator's exponent from the numerator's exponent, watching the double minus: −3 − (−7) = −3 + 7 = 4.\nStep 3: Combine to get 3 · 10<sup>4</sup>.",
        "expRu": "Шаг 1: Разделим коэффициенты: 15 / 5 = 3.\nШаг 2: Вычтем показатели степени десятки, внимательно следя за двойным минусом: −3 − (−7) = −3 + 7 = 4.\nШаг 3: Получаем 3 · 10<sup>4</sup>.",
        "expIt": "Passaggio 1: Dividiamo i coefficienti: 15 / 5 = 3.\nPassaggio 2: Sottraiamo gli esponenti di 10 prestando attenzione al doppio segno meno: −3 − (−7) = −3 + 7 = 4.\nPassaggio 3: Il risultato è 3 · 10<sup>4</sup>."
    },
    {
        "id": "math-arch-17-normalized-scientific-notation",
        "title": "Normalized Scientific-Notation Conversion",
        "q": "A number is known to be equal to 48 · 10<sup>−5</sup>. Which option gives its normalized scientific-notation form?",
        "options": [
            "4.8 · 10<sup>−4</sup>",
            "48 · 10<sup>−5</sup>",
            "4.8 · 10<sup>−5</sup>",
            "0.48 · 10<sup>−3</sup>",
            "4.8 · 10<sup>−6</sup>"
        ],
        "ans": 0,
        "expEn": "Step 1: Normalized scientific notation has the form a · 10<sup>n</sup> where 1 ≤ a < 10.\nStep 2: Rewrite 48 as 4.8 · 10<sup>1</sup>.\nStep 3: Multiply by 10<sup>−5</sup>: 4.8 · 10<sup>1</sup> · 10<sup>−5</sup> = 4.8 · 10<sup>−4</sup>.",
        "expRu": "Шаг 1: В стандартном виде число записывается как a · 10<sup>n</sup>, где мантисса 1 ≤ a < 10.\nШаг 2: Представим 48 как 4,8 · 10<sup>1</sup>.\nШаг 3: Умножим на 10<sup>−5</sup>: 4,8 · 10<sup>1 − 5</sup> = 4,8 · 10<sup>−4</sup>.",
        "expIt": "Passaggio 1: La notazione scientifica normalizzata ha la forma a · 10<sup>n</sup> con 1 ≤ a < 10.\nPassaggio 2: Scriviamo 48 = 4,8 · 10<sup>1</sup>.\nPassaggio 3: Moltiplichiamo per 10<sup>−5</sup>: 4,8 · 10<sup>1 − 5</sup> = 4,8 · 10<sup>−4</sup>."
    },
    {
        "id": "math-arch-18-shifted-exponent-substitution",
        "title": "Shifted Exponents & Parameter Substitution",
        "q": "Let x be real and suppose that 9<sup>x</sup> = t. The expression 27<sup>x + 1</sup> / 3<sup>x − 1</sup> is equal to:",
        "options": [
            "9t",
            "81t",
            "3t",
            "27t",
            "243t"
        ],
        "ans": 1,
        "expEn": "Step 1: Rewrite everything in base 3: 27<sup>x + 1</sup> = (3<sup>3</sup>)<sup>x + 1</sup> = 3<sup>3x + 3</sup>.\nStep 2: Divide by 3<sup>x − 1</sup>: 3<sup>(3x + 3) − (x − 1)</sup> = 3<sup>2x + 4</sup>.\nStep 3: Split the exponent: 3<sup>2x</sup> · 3<sup>4</sup> = (3<sup>2</sup>)<sup>x</sup> · 81 = 81 · 9<sup>x</sup> = 81t.",
        "expRu": "Шаг 1: Перейдём к основанию 3: 27<sup>x + 1</sup> = (3<sup>3</sup>)<sup>x + 1</sup> = 3<sup>3x + 3</sup>.\nШаг 2: Разделим на 3<sup>x − 1</sup>: 3<sup>(3x + 3) − (x − 1)</sup> = 3<sup>2x + 4</sup>.\nШаг 3: Разделим показатель: 3<sup>2x</sup> · 3<sup>4</sup> = (3<sup>2</sup>)<sup>x</sup> · 81 = 81 · 9<sup>x</sup> = 81t.",
        "expIt": "Passaggio 1: Portiamo tutto in base 3: 27<sup>x + 1</sup> = (3<sup>3</sup>)<sup>x + 1</sup> = 3<sup>3x + 3</sup>.\nPassaggio 2: Dividiamo per 3<sup>x − 1</sup>: 3<sup>(3x + 3) − (x − 1)</sup> = 3<sup>2x + 4</sup>.\nPassaggio 3: Separiamo l'esponente: 3<sup>2x</sup> · 3<sup>4</sup> = (3<sup>2</sup>)<sup>x</sup> · 81 = 81 · 9<sup>x</sup> = 81t."
    },
    {
        "id": "math-arch-19-prime-factor-cancellation",
        "title": "Composite Base Prime Factorization",
        "q": "The number (12<sup>3</sup> · 9<sup>2</sup>) / 36<sup>3</sup> is equal to:",
        "options": [
            "9",
            "3",
            "1/3",
            "1",
            "27"
        ],
        "ans": 1,
        "expEn": "Step 1: Factor every base into primes 2 and 3:\n• 12<sup>3</sup> = (2<sup>2</sup> · 3)<sup>3</sup> = 2<sup>6</sup> · 3<sup>3</sup>\n• 9<sup>2</sup> = (3<sup>2</sup>)<sup>2</sup> = 3<sup>4</sup>\n• 36<sup>3</sup> = (2<sup>2</sup> · 3<sup>2</sup>)<sup>3</sup> = 2<sup>6</sup> · 3<sup>6</sup>.\nStep 2: Substitute into the fraction: (2<sup>6</sup> · 3<sup>7</sup>) / (2<sup>6</sup> · 3<sup>6</sup>) = 3<sup>7 − 6</sup> = 3.",
        "expRu": "Шаг 1: Разложим все основания на простые множители 2 и 3:\n• 12<sup>3</sup> = (2<sup>2</sup> · 3)<sup>3</sup> = 2<sup>6</sup> · 3<sup>3</sup>\n• 9<sup>2</sup> = (3<sup>2</sup>)<sup>2</sup> = 3<sup>4</sup>\n• 36<sup>3</sup> = (2<sup>2</sup> · 3<sup>2</sup>)<sup>3</sup> = 2<sup>6</sup> · 3<sup>6</sup>.\nШаг 2: Подставим в дробь: (2<sup>6</sup> · 3<sup>7</sup>) / (2<sup>6</sup> · 3<sup>6</sup>) = 3<sup>7 − 6</sup> = 3.",
        "expIt": "Passaggio 1: Scomponiamo tutte le basi in fattori primi 2 e 3:\n• 12<sup>3</sup> = (2<sup>2</sup> · 3)<sup>3</sup> = 2<sup>6</sup> · 3<sup>3</sup>\n• 9<sup>2</sup> = (3<sup>2</sup>)<sup>2</sup> = 3<sup>4</sup>\n• 36<sup>3</sup> = (2<sup>2</sup> · 3<sup>2</sup>)<sup>3</sup> = 2<sup>6</sup> · 3<sup>6</sup>.\nPassaggio 2: Semplifichiamo la frazione: (2<sup>6</sup> · 3<sup>7</sup>) / (2<sup>6</sup> · 3<sup>6</sup>) = 3<sup>7 − 6</sup> = 3."
    },
    {
        "id": "math-arch-20-compound-base-decomposition",
        "title": "Compound Exponential Base Decomposition",
        "q": "Let x be real, and suppose that 2<sup>x</sup> = p and 5<sup>x</sup> = q. The expression 200<sup>x</sup> is equal to:",
        "options": [
            "p<sup>3</sup>q<sup>2</sup>",
            "p<sup>2</sup>q<sup>3</sup>",
            "p<sup>3</sup> / q<sup>2</sup>",
            "(pq)<sup>5</sup>",
            "3p + 2q"
        ],
        "ans": 0,
        "expEn": "Step 1: Factor 200 into primes: 200 = 8 × 25 = 2<sup>3</sup> · 5<sup>2</sup>.\nStep 2: Raise both sides to x: 200<sup>x</sup> = (2<sup>3</sup> · 5<sup>2</sup>)<sup>x</sup> = (2<sup>x</sup>)<sup>3</sup> · (5<sup>x</sup>)<sup>2</sup>.\nStep 3: Substitute 2<sup>x</sup> = p and 5<sup>x</sup> = q to obtain p<sup>3</sup> q<sup>2</sup>.",
        "expRu": "Шаг 1: Разложим 200 на простые множители: 200 = 8 × 25 = 2<sup>3</sup> · 5<sup>2</sup>.\nШаг 2: Возведём в степень x: 200<sup>x</sup> = (2<sup>3</sup> · 5<sup>2</sup>)<sup>x</sup> = (2<sup>x</sup>)<sup>3</sup> · (5<sup>x</sup>)<sup>2</sup>.\nШаг 3: Подставляем 2<sup>x</sup> = p и 5<sup>x</sup> = q и получаем p<sup>3</sup> q<sup>2</sup>.",
        "expIt": "Passaggio 1: Scomponiamo 200 in fattori primi: 200 = 8 × 25 = 2<sup>3</sup> · 5<sup>2</sup>.\nPassaggio 2: Eleviamo alla potenza x: 200<sup>x</sup> = (2<sup>3</sup> · 5<sup>2</sup>)<sup>x</sup> = (2<sup>x</sup>)<sup>3</sup> · (5<sup>x</sup>)<sup>2</sup>.\nPassaggio 3: Sostituendo 2<sup>x</sup> = p e 5<sup>x</sup> = q otteniamo p<sup>3</sup> q<sup>2</sup>."
    },
    {
        "id": "math-arch-21-rational-negative-exponent-split",
        "title": "Term-by-Term Division with Negative Exponents",
        "q": "For x ≠ 0, which expression is equivalent to (x<sup>−3</sup> + x<sup>0</sup>) / x<sup>−2</sup>?",
        "options": [
            "x<sup>−1</sup> + x<sup>2</sup>",
            "x<sup>−5</sup> + x<sup>−2</sup>",
            "x<sup>−1</sup>",
            "x<sup>−1</sup> + x",
            "x<sup>−3</sup> + 1"
        ],
        "ans": 0,
        "expEn": "Step 1: Divide each term of the numerator separately by x<sup>−2</sup>: x<sup>−3</sup> / x<sup>−2</sup> + x<sup>0</sup> / x<sup>−2</sup>.\nStep 2: Subtract exponents carefully:\n• −3 − (−2) = −3 + 2 = −1 -> x<sup>−1</sup>\n• 0 − (−2) = +2 -> x<sup>2</sup>.\nStep 3: Combine to get x<sup>−1</sup> + x<sup>2</sup>.",
        "expRu": "Шаг 1: Разделим каждое слагаемое числителя отдельно на x<sup>−2</sup>: x<sup>−3</sup> / x<sup>−2</sup> + x<sup>0</sup> / x<sup>−2</sup>.\nШаг 2: Аккуратно вычтем показатели:\n• −3 − (−2) = −1 -> x<sup>−1</sup>\n• 0 − (−2) = +2 -> x<sup>2</sup>.\nШаг 3: Итого: x<sup>−1</sup> + x<sup>2</sup>.",
        "expIt": "Passaggio 1: Dividiamo ciascun termine del numeratore per x<sup>−2</sup>: x<sup>−3</sup> / x<sup>−2</sup> + x<sup>0</sup> / x<sup>−2</sup>.\nPassaggio 2: Sottraiamo gli esponenti:\n• −3 − (−2) = −1 -> x<sup>−1</sup>\n• 0 − (−2) = +2 -> x<sup>2</sup>.\nPassaggio 3: Il risultato è x<sup>−1</sup> + x<sup>2</sup>."
    },
    {
        "id": "math-arch-22-zero-negative-exponent-equation",
        "title": "Equations with Zero & Negative Exponents",
        "q": "The nonzero real number x satisfies (x / 5)<sup>0</sup> + (3x)<sup>−1</sup> = 5 / 4. Which proposed value is x?",
        "options": [
            "−4/3",
            "12",
            "3/4",
            "4/3",
            "1/12"
        ],
        "ans": 3,
        "expEn": "Step 1: Since x ≠ 0, we have (x/5)<sup>0</sup> = 1 and (3x)<sup>−1</sup> = 1 / (3x).\nStep 2: The equation becomes 1 + 1/(3x) = 5/4.\nStep 3: Subtract 1 from both sides: 1/(3x) = 1/4, so 3x = 4 and x = 4/3.",
        "expRu": "Шаг 1: Так как x ≠ 0, имеем (x/5)<sup>0</sup> = 1 и (3x)<sup>−1</sup> = 1 / (3x).\nШаг 2: Уравнение принимает вид 1 + 1/(3x) = 5/4.\nШаг 3: Вычитаем 1: 1/(3x) = 1/4, откуда 3x = 4 и x = 4/3.",
        "expIt": "Passaggio 1: Poiché x ≠ 0, vale (x/5)<sup>0</sup> = 1 e (3x)<sup>−1</sup> = 1 / (3x).\nPassaggio 2: L'equazione diventa 1 + 1/(3x) = 5/4.\nPassaggio 3: Sottraendo 1 otteniamo 1/(3x) = 1/4, cioè 3x = 4 e quindi x = 4/3."
    },
    {
        "id": "math-arch-23-equilateral-rhombus-area",
        "title": "Equilateral Triangle Midpoints & Rhombus Area",
        "q": "Consider an equilateral triangle ABC whose side is 2 cm long. Let D, E, and F be the midpoints of AB, BC, and AC respectively. Find the area of the rhombus DECF.",
        "options": [
            "√3 cm<sup>2</sup>",
            "√2 cm<sup>2</sup>",
            "2 cm<sup>2</sup>",
            "1 / √3 cm<sup>2</sup>",
            "√3 / 2 cm<sup>2</sup>"
        ],
        "ans": 4,
        "expEn": "Step 1: Compute the area of equilateral triangle ABC with side s = 2: Area(ABC) = (√3 / 4) · s<sup>2</sup> = (√3 / 4) · 4 = √3 cm<sup>2</sup>.\nStep 2: The midsegments DE, EF, DF divide ABC into 4 congruent smaller equilateral triangles, each having area (1/4) · √3 = √3 / 4 cm<sup>2</sup>.\nStep 3: Rhombus DECF is made of exactly 2 of these smaller triangles (DEF and CEF), so Area(DECF) = 2 · (√3 / 4) = √3 / 2 cm<sup>2</sup>.",
        "expRu": "Шаг 1: Найдём площадь равностороннего треугольника ABC со стороной 2: S(ABC) = (√3 / 4) · 2<sup>2</sup> = √3 см<sup>2</sup>.\nШаг 2: Средние линии DE, EF, DF разбивают ABC на 4 равных малых равносторонних треугольника площадью √3 / 4 см<sup>2</sup> каждый.\nШаг 3: Ромб DECF состоит ровно из 2 таких треугольников (DEF и CEF), поэтому его площадь равна 2 · (√3 / 4) = √3 / 2 см<sup>2</sup>.",
        "expIt": "Passaggio 1: Calcoliamo l'area del triangolo equilatero ABC di lato s = 2: Area(ABC) = (√3 / 4) · 2<sup>2</sup> = √3 cm<sup>2</sup>.\nPassaggio 2: I segmenti che uniscono i punti medi D, E, F dividono ABC in 4 triangoli equilateri congruenti, ciascuno di area √3 / 4 cm<sup>2</sup>.\nPassaggio 3: Il rombo DECF è formato da 2 di questi triangolini (DEF e CEF), quindi la sua area è 2 · (√3 / 4) = √3 / 2 cm<sup>2</sup>."
    },
    {
        "id": "math-arch-24-cartesian-system-points",
        "title": "Counting Points on the Cartesian Plane",
        "q": "How many points P(x; y) of the Cartesian plane satisfy the following conditions?\n(x + y)<sup>2</sup> = 1, x<sup>2</sup> + y<sup>2</sup> = 1, x + y ≤ 0",
        "options": [
            "One",
            "Zero",
            "Four",
            "Two",
            "Infinite"
        ],
        "ans": 3,
        "expEn": "Step 1: From (x + y)<sup>2</sup> = 1 we get x + y = ±1. The third condition x + y ≤ 0 forces x + y = −1.\nStep 2: Expand (x + y)<sup>2</sup> = x<sup>2</sup> + 2xy + y<sup>2</sup> = 1. Substituting x<sup>2</sup> + y<sup>2</sup> = 1 gives 1 + 2xy = 1 -> xy = 0.\nStep 3: Since xy = 0, either x = 0 (giving y = −1) or y = 0 (giving x = −1). That yields exactly Two points: (0; −1) and (−1; 0).",
        "expRu": "Шаг 1: Из (x + y)<sup>2</sup> = 1 следует x + y = ±1, а условие x + y ≤ 0 оставляет только x + y = −1.\nШаг 2: Раскроем квадрат: x<sup>2</sup> + 2xy + y<sup>2</sup> = 1. Подставим x<sup>2</sup> + y<sup>2</sup> = 1 и получим 1 + 2xy = 1 -> xy = 0.\nШаг 3: Значит либо x = 0 (тогда y = −1), либо y = 0 (тогда x = −1). Получаем ровно Two (две) точки: (0; −1) и (−1; 0).",
        "expIt": "Passaggio 1: Da (x + y)<sup>2</sup> = 1 segue x + y = ±1; la condizione x + y ≤ 0 impone x + y = −1.\nPassaggio 2: Sviluppando il quadrato abbiamo x<sup>2</sup> + 2xy + y<sup>2</sup> = 1. Sostituendo x<sup>2</sup> + y<sup>2</sup> = 1 si ottiene 1 + 2xy = 1 -> xy = 0.\nPassaggio 3: Quindi o x = 0 (con y = −1) oppure y = 0 (con x = −1): esistono esattamente Two (due) punti, (0; −1) e (−1; 0)."
    },
    {
        "id": "math-arch-25-polynomial-degree-sum-product",
        "title": "Degree of Sum and Product of Polynomials",
        "q": "Consider two distinct polynomials p(x) and q(x) of degree 3 with real coefficients. Which of the proposed statements is certainly correct?",
        "options": [
            "The degree of p(x) + q(x) is 3 and the degree of p(x) · q(x) is 3",
            "The degree of p(x) + q(x) is 3 and the degree of p(x) · q(x) is ≤ 6",
            "The degree of p(x) + q(x) is 6 and the degree of p(x) · q(x) is ≤ 6",
            "The degree of p(x) + q(x) is 6 and the degree of p(x) · q(x) is ≤ 9",
            "The degree of p(x) + q(x) is ≤ 3 and the degree of p(x) · q(x) is 6"
        ],
        "ans": 4,
        "expEn": "Step 1: Sum of two degree-3 polynomials: if p(x) = x<sup>3</sup> + x and q(x) = −x<sup>3</sup> + 2, their x<sup>3</sup> terms cancel and p(x) + q(x) = x + 2 has degree 1. Thus we can only guarantee deg(p + q) ≤ 3.\nStep 2: Product of two degree-3 polynomials over ℝ: the leading term of p(x)·q(x) is a_3 b_3 x<sup>6</sup> with a_3 ≠ 0 and b_3 ≠ 0, so a_3 b_3 ≠ 0 and deg(p · q) is ALWAYS exactly 3 + 3 = 6.",
        "expRu": "Шаг 1: Степень суммы: старшие члены с x<sup>3</sup> могут взаимно уничтожиться (например, p(x) = x<sup>3</sup> + x и q(x) = −x<sup>3</sup> + 2 дают сумму степени 1). Поэтому гарантировать можно только deg(p + q) ≤ 3.\nШаг 2: Степень произведения: старший коэффициент произведения равен произведению двух ненулевых старших коэффициентов (a_3 · b_3 ≠ 0), поэтому степень p(x)·q(x) ВСЕГДА равна 3 + 3 = 6.",
        "expIt": "Passaggio 1: Grado della somma: i termini di grado 3 possono elidersi se hanno coefficienti opposti (es. p(x) = x<sup>3</sup> + x e q(x) = −x<sup>3</sup> + 2), quindi possiamo garantire solo deg(p + q) ≤ 3.\nPassaggio 2: Grado del prodotto: in ℝ il prodotto di due coefficienti direttivi non nulli è sempre diverso da zero, perciò deg(p · q) è sempre esattamente 3 + 3 = 6."
    },
    {
        "id": "math-arch-26-decimal-linear-ratio",
        "title": "Expressing One Variable in Terms of Another",
        "q": "If a and b are two real numbers such that 0.35a = 0.2b, what is the value of b expressed in terms of a?",
        "options": [
            "0.0175a",
            "175a",
            "1.75a",
            "17.5a",
            "0.175a"
        ],
        "ans": 2,
        "expEn": "Step 1: Isolate b by dividing both sides by 0.2: b = (0.35 / 0.2)a.\nStep 2: Multiply numerator and denominator by 100 to clear decimals: 35 / 20 = 7 / 4 = 1.75.\nStep 3: Thus b = 1.75a.",
        "expRu": "Шаг 1: Выразим b, разделив обе части на 0,2: b = (0,35 / 0,2)a.\nШаг 2: Умножим числитель и знаменатель на 100: 35 / 20 = 7 / 4 = 1,75.\nШаг 3: Получаем b = 1,75a.",
        "expIt": "Passaggio 1: Isoliamo b dividendo entrambi i membri per 0,2: b = (0,35 / 0,2)a.\nPassaggio 2: Moltiplichiamo numeratore e denominatore per 100: 35 / 20 = 7 / 4 = 1,75.\nPassaggio 3: Otteniamo b = 1,75a."
    },
    {
        "id": "math-arch-27-logarithm-prime-decomposition",
        "title": "Logarithm Decomposition via Prime Factors",
        "q": "If log<sub>4</sub> 2 = a and log<sub>4</sub> 3 = b, then log<sub>4</sub> 24 is equal to:",
        "options": [
            "3a + b",
            "4ab",
            "3ab",
            "1 + 2b",
            "b / (3a)"
        ],
        "ans": 0,
        "expEn": "Step 1: Factor 24 into powers of 2 and 3: 24 = 8 × 3 = 2<sup>3</sup> · 3.\nStep 2: Apply the product and power rules of logarithms: log_4(24) = log_4(2<sup>3</sup> · 3) = log_4(2<sup>3</sup>) + log_4(3) = 3 log_4(2) + log_4(3).\nStep 3: Substitute a and b to get 3a + b.",
        "expRu": "Шаг 1: Разложим 24 на множители 2 и 3: 24 = 8 × 3 = 2<sup>3</sup> · 3.\nШаг 2: Применим свойства логарифма произведения и степени: log_4(24) = log_4(2<sup>3</sup> · 3) = log_4(2<sup>3</sup>) + log_4(3) = 3 log_4(2) + log_4(3).\nШаг 3: Подставляем a и b: получаем 3a + b.",
        "expIt": "Passaggio 1: Scomponiamo 24 in fattori di 2 e 3: 24 = 8 × 3 = 2<sup>3</sup> · 3.\nPassaggio 2: Applichiamo le proprietà dei logaritmi: log_4(24) = log_4(2<sup>3</sup> · 3) = log_4(2<sup>3</sup>) + log_4(3) = 3 log_4(2) + log_4(3).\nPassaggio 3: Sostituendo a e b otteniamo 3a + b."
    },
    {
        "id": "math-arch-28-log-function-transformation",
        "title": "Logarithmic Function Transformation",
        "q": "Let x be a positive real number and f(x) = log<sub>10</sub> x. Then f(10 · x<sup>−2</sup>) is equal to:",
        "options": [
            "−2f(x)",
            "2 − 2f(x)",
            "1 / f(x)",
            "1 − 2f(x)",
            "1 / (2f(x))"
        ],
        "ans": 3,
        "expEn": "Step 1: Substitute 10 · x<sup>−2</sup> into f: f(10 · x<sup>−2</sup>) = log_10(10 · x<sup>−2</sup>).\nStep 2: Split the product using log(AB) = log A + log B: log_10(10) + log_10(x<sup>−2</sup>).\nStep 3: Since log_10(10) = 1 and log_10(x<sup>−2</sup>) = −2 log_10(x) = −2f(x), the result is 1 − 2f(x).",
        "expRu": "Шаг 1: Подставим аргумент 10 · x<sup>−2</sup> в функцию: f(10 · x<sup>−2</sup>) = log_10(10 · x<sup>−2</sup>).\nШаг 2: Разложим логарифм произведения: log_10(10) + log_10(x<sup>−2</sup>).\nШаг 3: Так как log_10(10) = 1 и log_10(x<sup>−2</sup>) = −2 log_10(x) = −2f(x), получаем 1 − 2f(x).",
        "expIt": "Passaggio 1: Sostituiamo 10 · x<sup>−2</sup> in f: f(10 · x<sup>−2</sup>) = log_10(10 · x<sup>−2</sup>).\nPassaggio 2: Scomponiamo il logaritmo del prodotto: log_10(10) + log_10(x<sup>−2</sup>).\nPassaggio 3: Poiché log_10(10) = 1 e log_10(x<sup>−2</sup>) = −2 log_10(x) = −2f(x), otteniamo 1 − 2f(x)."
    },
    {
        "id": "math-arch-29-linear-system-parameter-no-solution",
        "title": "Linear System with Parameter (No Solutions)",
        "q": "Consider the following system of equations in the real variables x and y:\nx + 2y = 3\n2x + ay = 4\nwhere a is a real parameter. For what values of a does the system have no real solutions?",
        "options": [
            "Only for a = 2",
            "For every value of a",
            "Only for a = 4",
            "Only for a = 0",
            "For a ≠ 0"
        ],
        "ans": 2,
        "expEn": "Step 1: A 2×2 linear system has no solution when the two lines are parallel and distinct (same ratio of x and y coefficients, different ratio of constants).\nStep 2: Multiply the first equation by 2: 2x + 4y = 6.\nStep 3: Compare with 2x + ay = 4: when a = 4, we get 2x + 4y = 6 and 2x + 4y = 4, which is impossible (0 = 2). For any a ≠ 4, the determinant is a − 4 ≠ 0 and there is a unique solution.",
        "expRu": "Шаг 1: Система двух линейных уравнений не имеет решений, когда прямые параллельны и не совпадают (коэффициенты при x и y пропорциональны, а свободные члены — нет).\nШаг 2: Умножим первое уравнение на 2: 2x + 4y = 6.\nШаг 3: Сравнивая с 2x + ay = 4, при a = 4 получаем противоречие 6 = 4 (решений нет). При любом a ≠ 4 решение единственно.",
        "expIt": "Passaggio 1: Un sistema lineare 2×2 è impossibile quando le due rette sono parallele e distinte (coefficienti di x e y proporzionali, termini noti no).\nPassaggio 2: Moltiplichiamo la prima equazione per 2: 2x + 4y = 6.\nPassaggio 3: Confrontando con 2x + ay = 4, per a = 4 si ottiene l'assurdo 6 = 4 (nessuna soluzione), mentre per a ≠ 4 il sistema ha un'unica soluzione."
    },
    {
        "id": "math-arch-30-combinations-boat-crew",
        "title": "Combinations (Choosing a Delegation)",
        "q": "The Cambridge University Boat Club has a crew of six rowers, all equally skilled and working well together. Four of them must be chosen to represent Cambridge at The Boat Race against Oxford. How many different ways are there to choose this delegation?",
        "options": [
            "5",
            "15",
            "720",
            "4",
            "6"
        ],
        "ans": 1,
        "expEn": "Step 1: Since all 4 chosen rowers form an unordered delegation (order does not matter), we use combinations C(6, 4).\nStep 2: Compute C(6, 4) = C(6, 2) = 6! / (4! · 2!) = (6 × 5) / (2 × 1) = 15.",
        "expRu": "Шаг 1: Порядок выбора 4 гребцов в делегацию не важен, поэтому используем число сочетаний C(6, 4).\nШаг 2: Считаем: C(6, 4) = C(6, 2) = 6! / (4! · 2!) = (6 × 5) / 2 = 15.",
        "expIt": "Passaggio 1: Poiché l'ordine con cui si scelgono i 4 vogatori non conta, usiamo le combinazioni semplici C(6, 4).\nPassaggio 2: Calcoliamo C(6, 4) = C(6, 2) = 6! / (4! · 2!) = (6 × 5) / 2 = 15."
    },
    {
        "id": "math-arch-31-consecutive-percentage-decreases",
        "title": "Comparing Successive Percentage Decreases",
        "q": "The shares of three companies A, B, C had the same unit price two years ago. After one year, the price of A decreased by 10%, the price of B by 20%, and the price of C by 30%. The following year, A decreased by 30%, B by 20%, and C by 10%. Which of the three shares has the highest price today?",
        "options": [
            "A and C have the same price, which is greater than B",
            "C",
            "A",
            "B",
            "All 3 shares have the same price"
        ],
        "ans": 3,
        "expEn": "Step 1: Take the initial unit price to be 1 (or 100).\nStep 2: Multiply by the retention factors for each year:\n• A: 1 × 0.90 × 0.70 = 0.63\n• B: 1 × 0.80 × 0.80 = 0.64\n• C: 1 × 0.70 × 0.90 = 0.63.\nStep 3: Even though all three percentages sum to 40%, multiplying equal factors (0.8 × 0.8 = 0.64) beats unequal ones (0.9 × 0.7 = 0.63). Thus B has the highest price today.",
        "expRu": "Шаг 1: Примем исходную цену за 1 (или 100).\nШаг 2: Умножим на коэффициенты остатка за оба года:\n• A: 0,9 × 0,7 = 0,63\n• B: 0,8 × 0,8 = 0,64\n• C: 0,7 × 0,9 = 0,63.\nШаг 3: Хотя суммы процентов у всех одинаковы (40%), произведение равных множителей (0,8 × 0,8 = 0,64) больше, чем 0,9 × 0,7 = 0,63. Самая высокая цена у B.",
        "expIt": "Passaggio 1: Poniamo il prezzo iniziale uguale a 1.\nPassaggio 2: Moltiplichiamo per i fattori residui dei due anni:\n• A: 0,9 × 0,7 = 0,63\n• B: 0,8 × 0,8 = 0,64\n• C: 0,7 × 0,9 = 0,63.\nPassaggio 3: Anche se la somma delle percentuali è 40% per tutte, 0,64 > 0,63, quindi oggi l'azione con il prezzo più alto è B."
    },
    {
        "id": "math-arch-32-absolute-value-function-symmetry",
        "title": "Absolute-Value Function Symmetry",
        "q": "If f(x) = |5 − 3x|, then f(2) is equal to:",
        "options": [
            "f(4/3)",
            "f(0)",
            "f(−2)",
            "f(−1)",
            "f(1)"
        ],
        "ans": 0,
        "expEn": "Step 1: Evaluate f(2) = |5 − 3(2)| = |5 − 6| = |−1| = 1.\nStep 2: Find the other x where |5 − 3x| = 1: solving 5 − 3x = +1 gives 3x = 4 -> x = 4/3.\nStep 3: Check: f(4/3) = |5 − 4| = 1 = f(2). All other options give larger values (e.g. f(1) = 2, f(0) = 5).",
        "expRu": "Шаг 1: Вычислим f(2) = |5 − 3 · 2| = |−1| = 1.\nШаг 2: Найдём второе значение x, где |5 − 3x| = 1: из 5 − 3x = +1 получаем 3x = 4 -> x = 4/3.\nШаг 3: Проверка: f(4/3) = |5 − 4| = 1 = f(2). Все остальные варианты дают другие значения (например, f(1) = 2, f(0) = 5).",
        "expIt": "Passaggio 1: Calcoliamo f(2) = |5 − 3(2)| = |−1| = 1.\nPassaggio 2: Cerchiamo l'altro valore di x tale che |5 − 3x| = 1: da 5 − 3x = +1 otteniamo 3x = 4 -> x = 4/3.\nPassaggio 3: Verifica: f(4/3) = |5 − 4| = 1 = f(2)."
    },
    {
        "id": "math-arch-33-ascending-order-decimals-fractions",
        "title": "Ordering Decimals and Fractions",
        "q": "The ascending order of the numbers x = 0.75, y = 0.62, z = 13/20, and t = 7/25 is:",
        "options": [
            "t, y, z, x",
            "x, z, y, t",
            "x, y, z, t",
            "t, y, x, z",
            "y, t, z, x"
        ],
        "ans": 0,
        "expEn": "Step 1: Convert both fractions to decimals with denominator 100:\n• z = 13/20 = 65/100 = 0.65\n• t = 7/25 = 28/100 = 0.28.\nStep 2: Order all four decimals from smallest to largest: 0.28 < 0.62 < 0.65 < 0.75.\nStep 3: Replacing with the letters gives t, y, z, x.",
        "expRu": "Шаг 1: Переведём обе дроби в десятичные (приведя к знаменателю 100):\n• z = 13/20 = 65/100 = 0,65\n• t = 7/25 = 28/100 = 0,28.\nШаг 2: Расставим по возрастанию: 0,28 < 0,62 < 0,65 < 0,75.\nШаг 3: В буквах это t, y, z, x.",
        "expIt": "Passaggio 1: Convertiamo entrambe le frazioni in decimali (con denominatore 100):\n• z = 13/20 = 65/100 = 0,65\n• t = 7/25 = 28/100 = 0,28.\nPassaggio 2: Ordiniamo in modo crescente: 0,28 < 0,62 < 0,65 < 0,75, cioè t, y, z, x."
    },
    {
        "id": "math-arch-34-rational-solutions-polynomial-irrational",
        "title": "Rational Solutions of Polynomial Equations",
        "q": "Let P(x) = x<sup>2</sup> − 5x + 6. How many solutions in Q does P(x) = √2 have?",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4"
        ],
        "ans": 0,
        "expEn": "Step 1: Notice the question asks for solutions in Q (rational numbers), NOT in R! (In R there are 2 real roots, which is the trap.)\nStep 2: If x ∈ Q, then x<sup>2</sup>, −5x, and 6 are all rational, so P(x) = x<sup>2</sup> − 5x + 6 must be rational because Q is closed under addition and multiplication.\nStep 3: Since √2 is irrational, P(x) can never equal √2 for any x ∈ Q. Therefore there are 0 solutions in Q.",
        "expRu": "Шаг 1: Главная ловушка — вопрос про решения в Q (рациональных числах), а не в R (в R корней действительно 2).\nШаг 2: Если x ∈ Q, то x<sup>2</sup> − 5x + 6 обязательно будет рациональным числом, так как множество Q замкнуто относительно сложения, вычитания и умножения.\nШаг 3: Но √2 — число иррациональное, поэтому равенство P(x) = √2 невозможно ни при каком x ∈ Q. Ответ: 0.",
        "expIt": "Passaggio 1: Attenzione alla richiesta: si cercano soluzioni in Q (numeri razionali), non in R (in R ce ne sarebbero 2).\nPassaggio 2: Se x ∈ Q, allora P(x) = x<sup>2</sup> − 5x + 6 è necessariamente un numero razionale perché Q è chiuso rispetto a somma e prodotto.\nPassaggio 3: Poiché √2 è irrazionale, l'equazione P(x) = √2 non può avere alcuna soluzione in Q. Risposta: 0."
    },
    {
        "id": "math-arch-35-distributive-law-integers",
        "title": "Distributive Law & Closure in Z",
        "q": "Let a, b ∈ Z. Which statement is always true?",
        "options": [
            "a(b + 1) = ab + 1 ∈ Z",
            "a(b + 1) = a + b ∈ Z",
            "a(b + 1) = ab + b ∈ Z",
            "a(b + 1) = ab + a ∈ Z",
            "a(b + 1) = a + b + 1 ∈ Z"
        ],
        "ans": 3,
        "expEn": "Step 1: Apply the distributive law to expand the product: a(b + 1) = a · b + a · 1 = ab + a.\nStep 2: Since a, b ∈ Z and Z is closed under multiplication and addition, ab + a ∈ Z always holds.",
        "expRu": "Шаг 1: Раскроем скобки по распределительному закону: a(b + 1) = a · b + a · 1 = ab + a.\nШаг 2: Так как a и b — целые числа, их произведение и сумма также целые: ab + a ∈ Z.",
        "expIt": "Passaggio 1: Applichiamo la proprietà distributiva: a(b + 1) = a · b + a · 1 = ab + a.\nPassaggio 2: Essendo Z chiuso rispetto a prodotto e somma, ab + a ∈ Z è sempre vera."
    },
    {
        "id": "math-arch-36-signed-integer-arithmetic-brackets",
        "title": "Order of Operations with Signed Integers",
        "q": "Evaluate (−30) : (−5) − [4 − (−7)] + (−2):",
        "options": [
            "−19",
            "−7",
            "−5",
            "7",
            "15"
        ],
        "ans": 1,
        "expEn": "Step 1: Perform the division first: (−30) : (−5) = +6 (negative divided by negative is positive).\nStep 2: Evaluate the bracket: 4 − (−7) = 4 + 7 = 11.\nStep 3: Substitute back and add left to right: 6 − 11 + (−2) = −5 − 2 = −7.",
        "expRu": "Шаг 1: Сначала выполним деление: (−30) : (−5) = 6 (минус на минус даёт плюс).\nШаг 2: Посчитаем выражение в квадратных скобках: 4 − (−7) = 4 + 7 = 11.\nШаг 3: Подставляем и складываем: 6 − 11 − 2 = −7.",
        "expIt": "Passaggio 1: Eseguiamo prima la divisione: (−30) : (−5) = +6.\nPassaggio 2: Calcoliamo la parentesi quadra: 4 − (−7) = 4 + 7 = 11.\nPassaggio 3: Sommiamo i risultati: 6 − 11 + (−2) = −5 − 2 = −7."
    },
    {
        "id": "math-arch-37-smallest-number-set-irrational",
        "title": "Number Sets Classification (N, Z, Q, J, R)",
        "q": "Using N ⊂ Z ⊂ Q ⊂ R and J = R \\ Q, what is the smallest set containing −√3?",
        "options": [
            "N, the natural numbers",
            "Z, the integers",
            "Q, the rational numbers",
            "R, the real numbers",
            "J, the irrational numbers"
        ],
        "ans": 4,
        "expEn": "Step 1: Since 3 is not a perfect square, √3 cannot be written as a ratio of integers, so −√3 is irrational (−√3 ∉ Q, and hence not in N or Z).\nStep 2: Both J and R contain −√3, but J = R \\ Q is strictly smaller than R (J ⊂ R). Thus the smallest set in the list is J.",
        "expRu": "Шаг 1: Так как 3 не является полным квадратом, −√3 — иррациональное число (не принадлежит N, Z и Q).\nШаг 2: Оно принадлежит и J, и R, но множество иррациональных чисел J = R \\ Q строго меньше R. Поэтому наименьшее множество — J.",
        "expIt": "Passaggio 1: Poiché 3 non è un quadrato perfetto, −√3 è un numero irrazionale (non appartiene a N, Z, né Q).\nPassaggio 2: Appartiene sia a J sia a R, ma J = R \\ Q è strettamente più piccolo di R. Quindi il più piccolo insieme che lo contiene è J."
    },
    {
        "id": "math-arch-38-repeating-decimals-sum",
        "title": "Sum of Repeating Decimals",
        "q": "Let x = 0.27̄ (0.2777...) and y = 0.05̄ (0.0555...). What is x + y?",
        "options": [
            "13/45",
            "61/198",
            "8/25",
            "1/3",
            "82/99"
        ],
        "ans": 3,
        "expEn": "Step 1: Convert each mixed repeating decimal to a fraction (rule: (all digits − non-repeating part) / (9 per repeating digit, 0 per non-repeating decimal digit)):\n• x = 0.27̄ = (27 − 2) / 90 = 25/90\n• y = 0.05̄ = (5 − 0) / 90 = 5/90.\nStep 2: Add the fractions: x + y = 25/90 + 5/90 = 30/90 = 1/3.\n(Trap: adding 0.27 + 0.05 = 0.32 = 8/25 ignores the infinite repeating tails!)",
        "expRu": "Шаг 1: Переведём каждую смешанную периодическую дробь в обыкновенную:\n• x = 0,2(7) = (27 − 2) / 90 = 25/90\n• y = 0,0(5) = (5 − 0) / 90 = 5/90.\nШаг 2: Сложим дроби: x + y = 25/90 + 5/90 = 30/90 = 1/3.\n(Ловушка: если просто сложить 0,27 + 0,05 = 0,32 = 8/25, потеряется бесконечный хвост из периодов!)",
        "expIt": "Passaggio 1: Trasformiamo i numeri decimali periodici misti in frazioni generatrici:\n• x = 0,27̄ = (27 − 2) / 90 = 25/90\n• y = 0,05̄ = (5 − 0) / 90 = 5/90.\nPassaggio 2: Sommiamo le frazioni: x + y = 25/90 + 5/90 = 30/90 = 1/3.\n(Errore tipico: fare 0,27 + 0,05 = 0,32 = 8/25 trascurando il periodo!)"
    },
    {
        "id": "math-arch-39-radical-interval-approximation",
        "title": "Locating a Square Root on the Number Line",
        "q": "A number-line construction is used to locate √5. Which interval contains it?",
        "options": [
            "2.20 < √5 < 2.21",
            "2.21 < √5 < 2.22",
            "2.22 < √5 < 2.23",
            "2.24 < √5 < 2.25",
            "2.23 < √5 < 2.24"
        ],
        "ans": 4,
        "expEn": "Step 1: Since all bounds are positive, a < √5 < b is equivalent to a<sup>2</sup> < 5 < b<sup>2</sup>.\nStep 2: Square the candidate endpoints around 2.23 and 2.24:\n• 2.23<sup>2</sup> = 4.9729 < 5\n• 2.24<sup>2</sup> = 5.0176 > 5.\nStep 3: Since 4.9729 < 5 < 5.0176, we conclude 2.23 < √5 < 2.24.",
        "expRu": "Шаг 1: Так как границы положительны, неравенство a < √5 < b равносильно a<sup>2</sup> < 5 < b<sup>2</sup>.\nШаг 2: Возведём в квадрат 2,23 и 2,24:\n• 2,23<sup>2</sup> = 4,9729 < 5\n• 2,24<sup>2</sup> = 5,0176 > 5.\nШаг 3: Так как 4,9729 < 5 < 5,0176, верный интервал — 2,23 < √5 < 2,24.",
        "expIt": "Passaggio 1: Poiché gli estremi sono positivi, a < √5 < b equivale a a<sup>2</sup> < 5 < b<sup>2</sup>.\nPassaggio 2: Calcoliamo i quadrati di 2,23 e 2,24:\n• 2,23<sup>2</sup> = 4,9729 < 5\n• 2,24<sup>2</sup> = 5,0176 > 5.\nPassaggio 3: Dunque 2,23 < √5 < 2,24."
    },
    {
        "id": "math-arch-40-irrationality-sqrt2-and-pi",
        "title": "Common Property of √2 and π",
        "q": "Let x be either √2 or π. Which statement is always true?",
        "options": [
            "x is rational.",
            "x is irrational.",
            "x is transcendental.",
            "x has a terminating decimal expansion.",
            "x has a recurring decimal expansion."
        ],
        "ans": 1,
        "expEn": "Step 1: Neither √2 nor π can be expressed as a fraction of two integers, so both are irrational (and their decimal expansions are infinite and non-recurring).\nStep 2: Watch the distinction with option C: π is transcendental, but √2 is algebraic (it satisfies x<sup>2</sup> − 2 = 0). Thus the only statement true for both is 'x is irrational.'",
        "expRu": "Шаг 1: Ни √2, ни π нельзя представить в виде обыкновенной дроби, поэтому оба числа иррациональны (их десятичные записи бесконечны и непериодичны).\nШаг 2: Важное различие с вариантом C: π — трансцендентное число, а √2 — алгебраическое (корень x<sup>2</sup> − 2 = 0). Значит для обоих сразу верно только 'x is irrational.'",
        "expIt": "Passaggio 1: Né √2 né π possono essere scritti come rapporto di due interi, quindi entrambi sono irrazionali (con sviluppo decimale infinito e non periodico).\nPassaggio 2: Attenzione all'opzione C: π è trascendente, mentre √2 è algebrico (radice di x<sup>2</sup> − 2 = 0). L'unica affermazione valida per entrambi è 'x is irrational.'"
    },
    {
        "id": "math-arch-41-algebraic-irrational-identification",
        "title": "Identifying an Algebraic Irrational Number",
        "q": "Which of the following numbers is an algebraic irrational?",
        "options": [
            "3/2",
            "√3",
            "π",
            "√9",
            "−4"
        ],
        "ans": 1,
        "expEn": "Step 1: An algebraic irrational must satisfy two conditions: (1) it is irrational, and (2) it is a root of a nonzero polynomial with integer coefficients.\nStep 2: Check every option:\n• 3/2, √9 = 3, and −4 are rational.\n• π is irrational, but it is transcendental (not a root of any integer polynomial).\n• √3 is irrational AND satisfies x<sup>2</sup> − 3 = 0, so √3 is an algebraic irrational.",
        "expRu": "Шаг 1: Алгебраическое иррациональное число должно быть (1) иррациональным и (2) корнем ненулевого многочлена с целыми коэффициентами.\nШаг 2: Проверим варианты:\n• 3/2, √9 = 3 и −4 — рациональные.\n• π — иррациональное, но трансцендентное.\n• √3 — иррациональное и является корнем x<sup>2</sup> − 3 = 0. Ответ: √3.",
        "expIt": "Passaggio 1: Un numero irrazionale algebrico deve essere (1) irrazionale e (2) radice di un polinomio non nullo a coefficienti interi.\nPassaggio 2: Verifichiamo le opzioni:\n• 3/2, √9 = 3 e −4 sono razionali.\n• π è irrazionale ma trascendente.\n• √3 è irrazionale e soddisfa x<sup>2</sup> − 3 = 0, quindi è l'irrazionale algebrico cercato."
    },
    {
        "id": "math-arch-42-sqrt-non-square-integer",
        "title": "Square Root of a Non-Square Positive Integer",
        "q": "Let n be a positive integer that is not a perfect square. Which statement about √n is always true?",
        "options": [
            "√n is rational.",
            "−√n is rational.",
            "√n is an integer.",
            "√n is irrational.",
            "√n is transcendental."
        ],
        "ans": 3,
        "expEn": "Step 1: By a classic theorem in number theory, for any positive integer n, √n is rational if and only if n is a perfect square (in which case √n is an integer).\nStep 2: Since n is not a perfect square, √n is always irrational (and algebraic, not transcendental, because it is a root of x<sup>2</sup> − n = 0).",
        "expRu": "Шаг 1: По классической теореме теории чисел корень из натурального числа n рационален тогда и только тогда, когда n — полный квадрат.\nШаг 2: Поскольку n не является полным квадратом, √n всегда иррационально (при этом оно алгебраично, а не трансцендентно, так как удовлетворяет x<sup>2</sup> − n = 0).",
        "expIt": "Passaggio 1: Per un noto teorema di teoria dei numeri, se n è un intero positivo, √n è razionale se e solo se n è un quadrato perfetto.\nPassaggio 2: Poiché n non è un quadrato perfetto, √n è sempre irrazionale (ed è algebrico, non trascendente, perché radice di x<sup>2</sup> − n = 0)."
    },
    {
        "id": "math-arch-43-ordering-pi-fractions",
        "title": "Ordering Expressions Involving π",
        "q": "The correct ordering of the numbers a = π/2, b = 2/π, c = 2/π<sup>2</sup>, d = 3/5 is:",
        "options": [
            "b < c < d < a",
            "c < b < d < a",
            "a < b < d < c",
            "a < b < c < d",
            "c < d < b < a"
        ],
        "ans": 4,
        "expEn": "Step 1: Recall π ≈ 3.14, so π > 3 and π<sup>2</sup> ≈ 9.87 > 9.\nStep 2: Immediately identify the extremes: a = π/2 ≈ 1.57 > 1 (the largest), while c = 2/π<sup>2</sup> ≈ 0.20 is smaller than both b and d.\nStep 3: Compare d = 3/5 and b = 2/π without a calculator by cross-multiplying (both denominators are positive): 3 · π ≈ 9.42 < 10 = 5 · 2, so 3/5 < 2/π (d < b).\nStep 4: Combining all inequalities gives c < d < b < a.",
        "expRu": "Шаг 1: Помним, что π ≈ 3,14 (то есть π > 3 и π<sup>2</sup> ≈ 9,87).\nШаг 2: Сразу видны крайние значения: a = π/2 ≈ 1,57 > 1 (самое большое), а c = 2/π<sup>2</sup> ≈ 0,20 — самое маленькое.\nШаг 3: Сравним d = 3/5 и b = 2/π без калькулятора умножением крест-накрест: 3π ≈ 9,42 < 10 = 5 · 2, значит 3/5 < 2/π (d < b).\nШаг 4: Итоговая цепочка: c < d < b < a.",
        "expIt": "Passaggio 1: Ricordiamo che π ≈ 3,14, quindi π > 3 e π<sup>2</sup> ≈ 9,87.\nPassaggio 2: Gli estremi sono immediati: a = π/2 ≈ 1,57 > 1 è il più grande, mentre c = 2/π<sup>2</sup> ≈ 0,20 è il più piccolo.\nPassaggio 3: Confrontiamo d = 3/5 e b = 2/π moltiplicando a croce: 3π ≈ 9,42 < 10 = 5 · 2, quindi 3/5 < 2/π (d < b).\nPassaggio 4: L'ordine crescente corretto è c < d < b < a."
    },
    {
        "id": "math-arch-44-parameter-interval-bounds",
        "title": "Bounding a Parameter from Variable Intervals",
        "q": "Let a and b be real numbers satisfying −2 < a < −1 and −1 < b < 2. A real parameter k satisfies k(a + 3) = a<sup>2</sup> + |b|. Which is the smallest open interval in the list that is guaranteed to contain k?",
        "options": [
            "(0, 6)",
            "(1/2, 6)",
            "(1, 6)",
            "(1/2, 4)",
            "(−1/2, 6)"
        ],
        "ans": 1,
        "expEn": "Step 1: Since −2 < a < −1, adding 3 gives 1 < a + 3 < 2. Because a + 3 > 0, we can safely divide: k = (a<sup>2</sup> + |b|) / (a + 3).\nStep 2: Find the exact range of the numerator:\n• Since −2 < a < −1, squaring reverses signs and gives 1 < a<sup>2</sup> < 4.\n• Since −1 < b < 2, the absolute value satisfies 0 ≤ |b| < 2 (note: |b| can reach 0 when b = 0!).\n• Adding them gives 1 < a<sup>2</sup> + |b| < 6.\nStep 3: Bound the quotient k = numerator / denominator:\n• Lower bound: (min numerator) / (max denominator) = 1 / 2 = 1/2 (approached as a -> −1, b = 0).\n• Upper bound: (max numerator) / (min denominator) = 6 / 1 = 6 (approached as a -> −2, b -> 2).\nStep 4: Thus k is guaranteed to lie in (1/2, 6), and this is the tightest interval in the list.",
        "expRu": "Шаг 1: Из −2 < a < −1 получаем 1 < a + 3 < 2. Знаменатель строго положителен, поэтому выражаем k = (a<sup>2</sup> + |b|) / (a + 3).\nШаг 2: Оценим числитель:\n• При −2 < a < −1 квадрат лежит в интервале 1 < a<sup>2</sup> < 4.\n• При −1 < b < 2 модуль удовлетворяет 0 ≤ |b| < 2 (важно: b может равняться 0, поэтому нижняя граница |b| равна 0).\n• Складываем: 1 < a<sup>2</sup> + |b| < 6.\nШаг 3: Оценим дробь k:\n• Нижняя граница: минимум числителя делим на максимум знаменателя: 1 / 2 = 1/2 (достигается в пределе при a -> −1, b = 0).\n• Верхняя граница: максимум числителя делим на минимум знаменателя: 6 / 1 = 6 (в пределе при a -> −2, b -> 2).\nШаг 4: Наименьший гарантированный интервал — (1/2, 6).",
        "expIt": "Passaggio 1: Da −2 < a < −1 segue 1 < a + 3 < 2 > 0, quindi possiamo dividere ottenendo k = (a<sup>2</sup> + |b|) / (a + 3).\nPassaggio 2: Stimiamo il numeratore:\n• Da −2 < a < −1 si ha 1 < a<sup>2</sup> < 4.\n• Da −1 < b < 2 si ha 0 ≤ |b| < 2 (poiché b può valere 0).\n• Sommando otteniamo 1 < a<sup>2</sup> + |b| < 6.\nPassaggio 3: Stimiamo il rapporto k:\n• Estremo inferiore: 1 / 2 = 1/2 (al limite per a -> −1 e b = 0).\n• Estremo superiore: 6 / 1 = 6 (al limite per a -> −2 e b -> 2).\nPassaggio 4: L'intervallo aperto più piccolo garantito è (1/2, 6)."
    },
    {
        "id": "math-arch-45-inscribed-rectangle-area-domain",
        "title": "Area & Domain of a Rectangle Inscribed in a Triangle",
        "q": "An isosceles triangle ABC has base AB = 12 and height CH = 8. A rectangle DEFG has its side DE on AB, vertex F on BC, and vertex G on AC. Let DE = x. Which option gives the area S of the rectangle in terms of x, together with the set of all values of x for which such a rectangle exists?",
        "options": [
            "S(x) = x(8 − (4/3)x), 0 < x < 6",
            "S(x) = (2/3)x<sup>2</sup>, 0 < x < 12",
            "S(x) = x(8 − (2/3)x), 0 < x < 8",
            "S(x) = x(12 − (3/2)x), 0 < x < 8",
            "S(x) = x(8 − (2/3)x), 0 < x < 12"
        ],
        "ans": 4,
        "expEn": "Step 1: Let h be the height of rectangle DEFG (so h = DG = EF). Since GF is parallel to AB, the upper triangle CGF is similar to the whole triangle CAB.\nStep 2: By similarity, the ratio of their heights equals the ratio of their bases: (8 − h) / 8 = x / 12.\nStep 3: Solve for h: 8 − h = (8/12)x = (2/3)x -> h = 8 − (2/3)x.\nStep 4: The area is S(x) = base × height = x(8 − (2/3)x).\nStep 5: Watch the domain trap! Since DE = x lies strictly inside base AB = 12 (and h > 0 requires 8 − (2/3)x > 0 -> x < 12), the valid domain is 0 < x < 12 (not 0 < x < 8!).",
        "expRu": "Шаг 1: Обозначим высоту прямоугольника DEFG через h (h = DG = EF). Так как сторона GF параллельна основанию AB, верхний треугольник CGF подобен большому треугольнику CAB.\nШаг 2: Из подобия отношение высот равно отношению оснований: (8 − h) / 8 = x / 12.\nШаг 3: Выразим h: 8 − h = (8/12)x = (2/3)x, откуда h = 8 − (2/3)x.\nШаг 4: Площадь прямоугольника: S(x) = x · h = x(8 − (2/3)x).\nШаг 5: Внимание на ловушку с областью определения: сторона DE = x лежит на основании AB = 12 (и h > 0 даёт x < 12), поэтому 0 < x < 12, а не 0 < x < 8.",
        "expIt": "Passaggio 1: Indichiamo con h l'altezza del rettangolo DEFG. Poiché GF ∥ AB, il triangolo superiore CGF è simile al triangolo CAB.\nPassaggio 2: Per similitudine il rapporto delle altezze uguaglia quello delle basi: (8 − h) / 8 = x / 12.\nPassaggio 3: Ricaviamo h: 8 − h = (2/3)x -> h = 8 − (2/3)x.\nPassaggio 4: L'area è quindi S(x) = x(8 − (2/3)x).\nPassaggio 5: Attenzione al dominio: x è la base DE sul lato AB = 12 (e h > 0 impone x < 12), quindi 0 < x < 12."
    },
    {
        "id": "math-arch-46-fund-spending-order-invariance",
        "title": "Order Invariance of Sequential Fractional Spending",
        "q": "A fund has €2400. Before any spending, its value is increased by 25%. The trustees consider two plans:\nPlan I: Spend 2/5 of the current balance on equipment, then spend 1/4 of the amount remaining on transport.\nPlan II: Spend 1/4 of the current balance on transport, then spend 2/5 of the amount remaining on equipment.\nWhich statement is correct?",
        "options": [
            "Both plans leave €1350.",
            "Both plans leave €1080.",
            "Both plans leave €1050.",
            "Plan I leaves €450 more than Plan II.",
            "Plan II leaves €450 more than Plan I."
        ],
        "ans": 0,
        "expEn": "Step 1: Increase €2400 by 25%: 2400 × 1.25 = €3000.\nStep 2: Spending 2/5 leaves 1 − 2/5 = 3/5 of the balance; spending 1/4 leaves 1 − 1/4 = 3/4 of the balance.\nStep 3: Because multiplication is commutative, both plans multiply €3000 by (3/5) × (3/4) = 9/20:\n• Remaining balance = 3000 × (9/20) = 150 × 9 = €1350.\nStep 4: Thus both plans leave exactly €1350.",
        "expRu": "Шаг 1: Увеличим €2400 на 25%: 2400 × 1,25 = €3000.\nШаг 2: Трата 2/5 оставляет 3/5 суммы; трата 1/4 оставляет 3/4 суммы.\nШаг 3: От перестановки множителей произведение не меняется, поэтому оба плана умножают €3000 на (3/5) × (3/4) = 9/20:\n• Остаток = 3000 × 9 / 20 = 150 × 9 = €1350.\nШаг 4: Оба плана оставляют ровно €1350.",
        "expIt": "Passaggio 1: Aumentiamo €2400 del 25%: 2400 × 1,25 = €3000.\nPassaggio 2: Spendere 2/5 lascia 3/5 del saldo; spendere 1/4 lascia 3/4 del saldo.\nPassaggio 3: Per la proprietà commutativa della moltiplicazione entrambi i piani moltiplicano €3000 per (3/5) × (3/4) = 9/20:\n• Residuo = 3000 × (9/20) = 150 × 9 = €1350.\nPassaggio 4: Entrambi i piani lasciano €1350."
    },
    {
        "id": "math-arch-47-circle-halfplane-area-estimate",
        "title": "Area of a Disk Cut by a Half-Plane",
        "q": "In the Cartesian plane, a set is defined by (x − 2)<sup>2</sup> + (y + 1)<sup>2</sup> ≤ 9 and y ≥ x − 5. If S is its area, which statement is true?",
        "options": [
            "0 < S < 9π/2",
            "S = 0",
            "S = 9π/2",
            "9π/2 < S < 9π",
            "S = 9π"
        ],
        "ans": 3,
        "expEn": "Step 1: Identify the disk: center C = (2, −1), radius r = √9 = 3, so total disk area is πr<sup>2</sup> = 9π (half-disk area is 9π/2).\nStep 2: Check whether center C = (2, −1) satisfies y ≥ x − 5: plugging in gives −1 ≥ 2 − 5 = −3, which is STRICTLY true (−1 > −3). So the center lies strictly inside the kept half-plane, meaning S > 9π/2.\nStep 3: Check whether the line x − y − 5 = 0 actually cuts the disk by finding the distance from C = (2, −1) to the line:\n• d = |2 − (−1) − 5| / √(1<sup>2</sup> + (−1)<sup>2</sup>) = |−2| / √2 = √2 ≈ 1.41.\nStep 4: Since 0 < d < 3 = r, the line cuts off a strictly positive smaller circular segment, so S < 9π. Therefore 9π/2 < S < 9π.",
        "expRu": "Шаг 1: Определим круг: центр C = (2, −1), радиус r = √9 = 3, значит полная площадь круга равна 9π, а половина круга — 9π/2.\nШаг 2: Проверим, лежит ли центр C = (2, −1) в полуплоскости y ≥ x − 5: подставляем и получаем −1 > 2 − 5 = −3 — центр лежит строго внутри нужной полуплоскости, значит площадь S строго больше половины круга (S > 9π/2).\nШаг 3: Найдём расстояние от центра C = (2, −1) до прямой x − y − 5 = 0:\n• d = |2 − (−1) − 5| / √(1<sup>2</sup> + (−1)<sup>2</sup>) = 2 / √2 = √2 ≈ 1,41.\nШаг 4: Так как 0 < √2 < 3, прямая пересекает круг и отсекает от него ненулевой сегмент, значит S < 9π. Итог: 9π/2 < S < 9π.",
        "expIt": "Passaggio 1: Il cerchio ha centro C = (2, −1) e raggio r = 3, quindi area totale 9π e area del semicerchio 9π/2.\nPassaggio 2: Verifichiamo se il centro C = (2, −1) appartiene al semipiano y ≥ x − 5: −1 > 2 − 5 = −3 è strettamente vera, quindi C è interno al semipiano e S > 9π/2.\nPassaggio 3: Calcoliamo la distanza di C = (2, −1) dalla retta x − y − 5 = 0:\n• d = |2 − (−1) − 5| / √2 = 2 / √2 = √2 ≈ 1,41.\nPassaggio 4: Poiché 0 < √2 < 3 = r, la retta taglia il cerchio asportando un segmento circolare di area positiva, dunque S < 9π. Conclusione: 9π/2 < S < 9π."
    },
    {
        "id": "math-arch-48-divisibility-linear-combination",
        "title": "Guaranteed Divisibility of a Linear Combination",
        "q": "Let a and b be two integers. If a is divisible by 10 and b is divisible by 12, which of the following values of k makes a + kb certainly divisible by 5?",
        "options": [
            "k = 1",
            "k = 2",
            "k = 3",
            "k = 4",
            "k = 5"
        ],
        "ans": 4,
        "expEn": "Step 1: Since a is divisible by 10, a is automatically divisible by 5 (a = 10m = 5(2m)).\nStep 2: Therefore a + kb is divisible by 5 if and only if kb is divisible by 5.\nStep 3: We only know b is a multiple of 12 (for example, b = 12, which is NOT divisible by 5 since gcd(12, 5) = 1). For kb to be guaranteed divisible by 5 for every valid b, k itself must be divisible by 5.\nStep 4: Among the choices, only k = 5 satisfies this.",
        "expRu": "Шаг 1: Так как a делится на 10, оно автоматически делится на 5.\nШаг 2: Значит сумма a + kb делится на 5 тогда и только тогда, когда на 5 делится произведение kb.\nШаг 3: Про b известно только, что оно кратно 12 (например, b = 12 на 5 не делится, так как НОД(12, 5) = 1). Чтобы kb гарантированно делилось на 5 при любом допустимом b, само k обязано делиться на 5.\nШаг 4: Из вариантов подходит только k = 5.",
        "expIt": "Passaggio 1: Poiché a è divisibile per 10, è automaticamente divisibile per 5.\nPassaggio 2: Quindi a + kb è divisibile per 5 se e solo se kb è divisibile per 5.\nPassaggio 3: Di b sappiamo solo che è multiplo di 12 (ad esempio b = 12 non è divisibile per 5 perché MCD(12, 5) = 1). Affinché kb sia certamente divisibile per 5, k stesso deve essere multiplo di 5.\nPassaggio 4: L'unico valore valido è k = 5."
    },
    {
        "id": "math-arch-49-warehouse-percentage-decrease",
        "title": "Calculating Percentage Decrease",
        "q": "A warehouse initially has 250 units of a component. It removes 50 units. What was the percentage decrease in the number of units?",
        "options": [
            "20%",
            "25%",
            "50%",
            "80%",
            "125%"
        ],
        "ans": 0,
        "expEn": "Step 1: Percentage decrease = (amount removed / initial amount) × 100%.\nStep 2: Substitute the given values: (50 / 250) × 100% = (1/5) × 100% = 20%.\n(Avoid dividing by the remaining 200 units, which would wrongly give 25%.)",
        "expRu": "Шаг 1: Процентное снижение считается от исходного количества: (убыль / исходное количество) × 100%.\nШаг 2: Подставим числа: (50 / 250) × 100% = (1/5) × 100% = 20%.\n(Не путайте с делением на оставшиеся 200 единиц — это дало бы ошибочные 25%.)",
        "expIt": "Passaggio 1: La diminuzione percentuale si calcola rispetto al valore iniziale: (quantità rimossa / quantità iniziale) × 100%.\nPassaggio 2: Sostituiamo i dati: (50 / 250) × 100% = (1/5) × 100% = 20%."
    },
    {
        "id": "math-arch-50-absolute-value-substitution",
        "title": "Evaluating an Algebraic Expression with Absolute Value",
        "q": "Evaluate 2a + |m · n| + 1 for a = −3, m = −2 and n = 4.",
        "options": [
            "−13",
            "3",
            "15",
            "1",
            "6"
        ],
        "ans": 1,
        "expEn": "Step 1: Compute each term separately:\n• 2a = 2 · (−3) = −6\n• m · n = (−2) · 4 = −8, so |m · n| = |−8| = 8.\nStep 2: Sum all three terms: −6 + 8 + 1 = 3.",
        "expRu": "Шаг 1: Вычислим каждое слагаемое отдельно:\n• 2a = 2 · (−3) = −6\n• m · n = (−2) · 4 = −8, значит |m · n| = |−8| = 8.\nШаг 2: Складываем: −6 + 8 + 1 = 3.",
        "expIt": "Passaggio 1: Calcoliamo ciascun termine:\n• 2a = 2 · (−3) = −6\n• m · n = (−2) · 4 = −8, quindi |m · n| = |−8| = 8.\nPassaggio 2: Sommiamo i risultati: −6 + 8 + 1 = 3."
    },
    {
        "id": "math-arch-51-quadratic-discriminant-real-roots",
        "title": "Number of Real Solutions of a Quadratic Equation",
        "q": "The coefficients of a quadratic equation ax<sup>2</sup> + bx + c = 0 are shown below.<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">COEFFICIENT</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">VALUE</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">a</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">5</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">b</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">−2</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">c</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">3</td></tr></tbody></table></div>How many real solutions does the equation have?",
        "options": [
            "Zero",
            "One",
            "Two",
            "Four",
            "Infinite"
        ],
        "ans": 0,
        "expEn": "Step 1: Compute the discriminant Δ = b<sup>2</sup> − 4ac.\nStep 2: Substitute a = 5, b = −2, c = 3: Δ = (−2)<sup>2</sup> − 4(5)(3) = 4 − 60 = −56.\nStep 3: Since Δ < 0, the quadratic equation has Zero real solutions.",
        "expRu": "Шаг 1: Вычислим дискриминант Δ = b<sup>2</sup> − 4ac.\nШаг 2: Подставим a = 5, b = −2, c = 3: Δ = (−2)<sup>2</sup> − 4 · 5 · 3 = 4 − 60 = −56.\nШаг 3: Так как Δ < 0, действительных корней нет — ответ Zero (ноль).",
        "expIt": "Passaggio 1: Calcoliamo il discriminante Δ = b<sup>2</sup> − 4ac.\nPassaggio 2: Sostituendo a = 5, b = −2, c = 3 otteniamo Δ = (−2)<sup>2</sup> − 4(5)(3) = 4 − 60 = −56.\nPassaggio 3: Poiché Δ < 0, l'equazione ha Zero soluzioni reali."
    },
    {
        "id": "math-arch-52-hypergeometric-defective-packages",
        "title": "Probability Without Replacement (Exactly One Defective)",
        "q": "A quality inspector chooses 3 distinct packages simultaneously from a batch summarized below. Every 3-package subset is equally likely.<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">PACKAGE STATUS</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">NUMBER</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Defective</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">4</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Not defective</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">6</td></tr></tbody></table></div>What is the probability that exactly one of the chosen packages is defective?",
        "options": [
            "1/12",
            "2/5",
            "1/2",
            "5/6",
            "54/125"
        ],
        "ans": 2,
        "expEn": "Step 1: Count the total number of ways to choose 3 packages out of 10: C(10, 3) = (10 × 9 × 8) / (3 × 2 × 1) = 120.\nStep 2: Count the favorable subsets with exactly 1 defective (out of 4) and 2 non-defective (out of 6):\n• C(4, 1) × C(6, 2) = 4 × ((6 × 5) / 2) = 4 × 15 = 60.\nStep 3: Divide favorable by total: P = 60 / 120 = 1/2.",
        "expRu": "Шаг 1: Посчитаем общее число способов выбрать 3 пакета из 10: C(10, 3) = (10 × 9 × 8) / 6 = 120.\nШаг 2: Посчитаем число благоприятных исходов (ровно 1 бракованный из 4 и 2 нормальных из 6):\n• C(4, 1) × C(6, 2) = 4 × 15 = 60.\nШаг 3: Вероятность равна 60 / 120 = 1/2.",
        "expIt": "Passaggio 1: Calcoliamo i casi totali (scegliere 3 pacchi su 10): C(10, 3) = (10 × 9 × 8) / 6 = 120.\nPassaggio 2: Calcoliamo i casi favorevoli (esattamente 1 difettoso su 4 e 2 non difettosi su 6):\n• C(4, 1) × C(6, 2) = 4 × 15 = 60.\nPassaggio 3: La probabilità è 60 / 120 = 1/2."
    },
    {
        "id": "math-arch-53-exponential-substitution-fraction",
        "title": "Exponential Equation via Substitution t = 2ˣ",
        "q": "Let x be a real number satisfying 2<sup>x</sup> + 2<sup>x+1</sup> + 2<sup>x+2</sup> = 2<sup>2x+1</sup>. What is the value of 2<sup>x+2</sup> + 2<sup>2x−1</sup>?",
        "options": [
            "161/8",
            "105/4",
            "63/4",
            "105/2",
            "101/4"
        ],
        "ans": 0,
        "expEn": "Step 1: Let t = 2<sup>x</sup> > 0. Then 2<sup>x+1</sup> = 2t, 2<sup>x+2</sup> = 4t, and 2<sup>2x+1</sup> = 2 · (2<sup>x</sup>)<sup>2</sup> = 2t<sup>2</sup>.\nStep 2: Rewrite the equation: t + 2t + 4t = 2t<sup>2</sup> -> 7t = 2t<sup>2</sup>. Since t > 0, divide by t to get t = 7/2.\nStep 3: Express the target in terms of t: 2<sup>x+2</sup> + 2<sup>2x−1</sup> = 4t + (1/2)t<sup>2</sup>.\nStep 4: Substitute t = 7/2: 4(7/2) + (1/2)(49/4) = 14 + 49/8 = 112/8 + 49/8 = 161/8.",
        "expRu": "Шаг 1: Сделаем замену t = 2<sup>x</sup> > 0. Тогда 2<sup>x+1</sup> = 2t, 2<sup>x+2</sup> = 4t и 2<sup>2x+1</sup> = 2t<sup>2</sup>.\nШаг 2: Уравнение примет вид t + 2t + 4t = 2t<sup>2</sup> -> 7t = 2t<sup>2</sup>. Так как t > 0, делим на t и получаем t = 7/2.\nШаг 3: Выразим искомое выражение через t: 2<sup>x+2</sup> + 2<sup>2x−1</sup> = 4t + t<sup>2</sup> / 2.\nШаг 4: Подставим t = 7/2: 4 · (7/2) + (49/4) / 2 = 14 + 49/8 = 112/8 + 49/8 = 161/8.",
        "expIt": "Passaggio 1: Poniamo t = 2<sup>x</sup> > 0. Allora 2<sup>x+1</sup> = 2t, 2<sup>x+2</sup> = 4t e 2<sup>2x+1</sup> = 2t<sup>2</sup>.\nPassaggio 2: L'equazione diventa t + 2t + 4t = 2t<sup>2</sup> -> 7t = 2t<sup>2</sup>. Poiché t > 0, dividiamo per t ottenendo t = 7/2.\nPassaggio 3: Esprimiamo la quantità richiesta in funzione di t: 2<sup>x+2</sup> + 2<sup>2x−1</sup> = 4t + t<sup>2</sup> / 2.\nPassaggio 4: Sostituiamo t = 7/2: 14 + 49/8 = 112/8 + 49/8 = 161/8."
    },
    {
        "id": "math-arch-54-exponential-three-distinct-roots",
        "title": "Counting Distinct Real Roots in a Nested Exponential Equation",
        "q": "How many distinct real numbers x satisfy 2 · 5<sup>(x<sup>2</sup>−1)<sup>2</sup>+2</sup> + 5<sup>(x<sup>2</sup>−1)<sup>2</sup></sup> = 255?",
        "options": [
            "Zero",
            "One",
            "Two",
            "Four",
            "More than 2, but not infinite"
        ],
        "ans": 4,
        "expEn": "Step 1: Let u = (x<sup>2</sup> − 1)<sup>2</sup>. Factor out 5<sup>u</sup> from the left-hand side: 5<sup>u</sup> · (2 · 5<sup>2</sup> + 1) = 5<sup>u</sup> · (50 + 1) = 51 · 5<sup>u</sup>.\nStep 2: Divide both sides by 51: 5<sup>u</sup> = 255 / 51 = 5 = 5<sup>1</sup>, so u = 1.\nStep 3: Solve (x<sup>2</sup> − 1)<sup>2</sup> = 1 -> x<sup>2</sup> − 1 = 1 or x<sup>2</sup> − 1 = −1.\n• x<sup>2</sup> = 2 gives two roots: x = √2 and x = −√2.\n• x<sup>2</sup> = 0 gives ONE root: x = 0 (trap: don't count 0 twice!).\nStep 4: In total there are exactly 3 distinct real solutions, which matches 'More than 2, but not infinite'.",
        "expRu": "Шаг 1: Обозначим u = (x<sup>2</sup> − 1)<sup>2</sup> и вынесем 5<sup>u</sup> за скобки: 5<sup>u</sup> · (2 · 25 + 1) = 51 · 5<sup>u</sup> = 255.\nШаг 2: Разделим на 51: 5<sup>u</sup> = 5, откуда u = 1.\nШаг 3: Решаем (x<sup>2</sup> − 1)<sup>2</sup> = 1 -> x<sup>2</sup> − 1 = 1 или x<sup>2</sup> − 1 = −1:\n• x<sup>2</sup> = 2 даёт два корня: ±√2.\n• x<sup>2</sup> = 0 даёт ОДИН корень: x = 0 (ловушка — выбрать Four, забыв, что 0 один!).\nШаг 4: Всего ровно 3 различных корня — значит верный ответ 'More than 2, but not infinite'.",
        "expIt": "Passaggio 1: Poniamo u = (x<sup>2</sup> − 1)<sup>2</sup> e raccogliamo 5<sup>u</sup>: 5<sup>u</sup> · (2 · 25 + 1) = 51 · 5<sup>u</sup> = 255.\nPassaggio 2: Dividendo per 51 si ha 5<sup>u</sup> = 5, quindi u = 1.\nPassaggio 3: Risolviamo (x<sup>2</sup> − 1)<sup>2</sup> = 1 -> x<sup>2</sup> − 1 = ±1:\n• x<sup>2</sup> = 2 dà due soluzioni (±√2);\n• x<sup>2</sup> = 0 dà una sola soluzione (x = 0).\nPassaggio 4: Ci sono esattamente 3 soluzioni reali distinte, quindi la risposta corretta è 'More than 2, but not infinite'."
    },
    {
        "id": "math-arch-55-exponential-fraction-cancellation",
        "title": "Simplifying an Exponential Fraction Equation",
        "q": "For a real number n, suppose that (5<sup>n+2</sup> − 5<sup>n</sup>) / 25<sup>n/2</sup> + 5<sup>−n</sup> = 24 + 1/125. What is the value of 5<sup>n−1</sup> + 5<sup>n−2</sup>?",
        "options": [
            "5",
            "25",
            "30",
            "125",
            "24"
        ],
        "ans": 2,
        "expEn": "Step 1: Rewrite the denominator using base 5: 25<sup>n/2</sup> = (5<sup>2</sup>)<sup>n/2</sup> = 5<sup>n</sup>.\nStep 2: Factor 5<sup>n</sup> out of the numerator: (5<sup>n</sup>(5<sup>2</sup> − 1)) / 5<sup>n</sup> = 25 − 1 = 24.\nStep 3: Substitute back into the equation: 24 + 5<sup>−n</sup> = 24 + 1/125 -> 5<sup>−n</sup> = 5<sup>−3</sup> -> n = 3.\nStep 4: Evaluate 5<sup>n−1</sup> + 5<sup>n−2</sup> = 5<sup>2</sup> + 5<sup>1</sup> = 25 + 5 = 30.",
        "expRu": "Шаг 1: Преобразуем знаменатель: 25<sup>n/2</sup> = (5<sup>2</sup>)<sup>n/2</sup> = 5<sup>n</sup>.\nШаг 2: Вынесем 5<sup>n</sup> в числителе и сократим дробь: (5<sup>n</sup>(25 − 1)) / 5<sup>n</sup> = 25 − 1 = 24.\nШаг 3: Уравнение упрощается до 24 + 5<sup>−n</sup> = 24 + 1/125, откуда 5<sup>−n</sup> = 5<sup>−3</sup> и n = 3.\nШаг 4: Вычисляем: 5<sup>3−1</sup> + 5<sup>3−2</sup> = 5<sup>2</sup> + 5<sup>1</sup> = 25 + 5 = 30.",
        "expIt": "Passaggio 1: Riscriviamo il denominatore in base 5: 25<sup>n/2</sup> = (5<sup>2</sup>)<sup>n/2</sup> = 5<sup>n</sup>.\nPassaggio 2: Raccogliamo 5<sup>n</sup> al numeratore e semplifichiamo: (5<sup>n</sup>(25 − 1)) / 5<sup>n</sup> = 24.\nPassaggio 3: L'equazione diventa 24 + 5<sup>−n</sup> = 24 + 1/125 -> 5<sup>−n</sup> = 5<sup>−3</sup> -> n = 3.\nPassaggio 4: Calcoliamo 5<sup>n−1</sup> + 5<sup>n−2</sup> = 5<sup>2</sup> + 5<sup>1</sup> = 25 + 5 = 30."
    },
    {
        "id": "math-arch-56-exponential-absolute-value-sum-roots",
        "title": "Exponential Equation with Absolute Value Exponent",
        "q": "The equation 4<sup>x<sup>2</sup></sup> = 8<sup>|x−1|</sup> has real solutions. What is the sum of all its real solutions?",
        "options": [
            "−3/2",
            "3/2",
            "−3/4",
            "(−3 + √33)/4",
            "There are no real solutions"
        ],
        "ans": 0,
        "expEn": "Step 1: Rewrite both sides with base 2: 2<sup>2x<sup>2</sup></sup> = 2<sup>3|x − 1|</sup>, so 2x<sup>2</sup> = 3|x − 1|.\nStep 2: Split into two cases according to the sign of x − 1:\n• Case 1 (x ≥ 1): 2x<sup>2</sup> = 3(x − 1) -> 2x<sup>2</sup> − 3x + 3 = 0. Discriminant Δ = 9 − 24 = −15 < 0 -> no real solutions.\n• Case 2 (x < 1): 2x<sup>2</sup> = 3(1 − x) -> 2x<sup>2</sup> + 3x − 3 = 0. Discriminant Δ = 9 + 24 = 33 > 0, giving x = (−3 ± √33) / 4.\nStep 3: Check that BOTH roots satisfy x < 1: since √33 < 6, even the larger root (−3 + √33)/4 < (−3 + 6)/4 = 3/4 < 1. Both are valid!\nStep 4: By Vieta's formulas on 2x<sup>2</sup> + 3x − 3 = 0, the sum of the two roots is −b/a = −3/2.",
        "expRu": "Шаг 1: Перейдём к основанию 2: 2<sup>2x<sup>2</sup></sup> = 2<sup>3|x − 1|</sup>, откуда 2x<sup>2</sup> = 3|x − 1|.\nШаг 2: Раскроем модуль на двух промежутках:\n• При x ≥ 1: 2x<sup>2</sup> − 3x + 3 = 0, дискриминант Δ = 9 − 24 = −15 < 0 — корней нет.\n• При x < 1: 2x<sup>2</sup> + 3x − 3 = 0, дискриминант Δ = 9 + 24 = 33 > 0, корни x = (−3 ± √33) / 4.\nШаг 3: Проверим условие x < 1 для обоих корней: так как √33 < 6, даже больший корень (−3 + √33)/4 < 3/4 < 1. Значит подходят оба корня!\nШаг 4: По теореме Виета для 2x<sup>2</sup> + 3x − 3 = 0 сумма корней равна −3/2.",
        "expIt": "Passaggio 1: Portiamo entrambi i membri in base 2: 2<sup>2x<sup>2</sup></sup> = 2<sup>3|x − 1|</sup>, quindi 2x<sup>2</sup> = 3|x − 1|.\nPassaggio 2: Distinguiamo i due casi del valore assoluto:\n• Caso x ≥ 1: 2x<sup>2</sup> − 3x + 3 = 0 ha Δ = −15 < 0 (nessuna soluzione).\n• Caso x < 1: 2x<sup>2</sup> + 3x − 3 = 0 ha Δ = 33 > 0, con radici x = (−3 ± √33)/4.\nPassaggio 3: Verifichiamo che entrambe soddisfino x < 1: poiché √33 < 6, anche (−3 + √33)/4 < 3/4 < 1. Sono entrambe accettabili!\nPassaggio 4: Per le formule di Vieta, la somma delle due soluzioni è −3/2."
    },
    {
        "id": "math-arch-57-exponential-radical-parameter-two-roots",
        "title": "Parameter Range for Two Distinct Solutions",
        "q": "Let k be real. For which set of values of k does the equation 3<sup>x+2</sup> = 9<sup>√(x−k)</sup> have exactly two distinct real solutions?",
        "options": [
            "(−2, −1)",
            "[−2, −1)",
            "[−2, −1]",
            "(−∞, −1)",
            "(−∞, −2]"
        ],
        "ans": 1,
        "expEn": "Step 1: Write 9 = 3<sup>2</sup> and equate exponents: x + 2 = 2√(x − k).\nStep 2: Because the right-hand side 2√(x − k) is ≥ 0, we MUST require x + 2 ≥ 0 (i.e. x ≥ −2) before squaring.\nStep 3: Square both sides: (x + 2)<sup>2</sup> = 4(x − k) -> x<sup>2</sup> + 4x + 4 = 4x − 4k -> x<sup>2</sup> = −4k − 4.\nStep 4: For two distinct real roots x = ±√(−4k − 4), we need:\n• −4k − 4 > 0 -> k < −1 (at k = −1 there is only ONE root x = 0, so −1 is excluded!).\n• Both roots must satisfy x ≥ −2, which means the smaller root −√(−4k − 4) ≥ −2 -> √(−4k − 4) ≤ 2 -> −4k − 4 ≤ 4 -> k ≥ −2 (at k = −2, the roots are x = −2 and x = 2, both valid!).\nStep 5: Combining gives k ∈ [−2, −1).",
        "expRu": "Шаг 1: Запишем 9 = 3<sup>2</sup> и приравняем показатели: x + 2 = 2√(x − k).\nШаг 2: Перед возведением в квадрат обязательно фиксируем условие неотрицательности левой части: x + 2 ≥ 0, то есть x ≥ −2.\nШаг 3: Возводим в квадрат: x<sup>2</sup> + 4x + 4 = 4x − 4k -> x<sup>2</sup> = −4k − 4.\nШаг 4: Чтобы было ровно два различных корня x = ±√(−4k − 4), нужны два условия:\n• −4k − 4 > 0 -> k < −1 (при k = −1 корень только один: x = 0, поэтому −1 не входит!).\n• Меньший корень должен удовлетворять x ≥ −2: −√(−4k − 4) ≥ −2 -> −4k − 4 ≤ 4 -> k ≥ −2 (при k = −2 корни x = −2 и x = 2 оба подходят!).\nШаг 5: Получаем полуинтервал [−2, −1).",
        "expIt": "Passaggio 1: Scriviamo 9 = 3<sup>2</sup> e uguagliamo gli esponenti: x + 2 = 2√(x − k).\nPassaggio 2: Poiché il secondo membro è ≥ 0, imponiamo x ≥ −2 prima di elevare al quadrato.\nPassaggio 3: Elevando al quadrato: x<sup>2</sup> + 4x + 4 = 4x − 4k -> x<sup>2</sup> = −4k − 4.\nPassaggio 4: Per avere due soluzioni reali distinte x = ±√(−4k − 4) servono:\n• −4k − 4 > 0 -> k < −1 (per k = −1 si ha una sola soluzione x = 0);\n• −√(−4k − 4) ≥ −2 -> −4k − 4 ≤ 4 -> k ≥ −2 (per k = −2 le radici ±2 sono entrambe valide).\nPassaggio 5: Dunque k ∈ [−2, −1)."
    },
    {
        "id": "math-arch-58-exponential-radical-ordering",
        "title": "Solving an Exponential-Radical Equation & Ordering Values",
        "q": "Let b > 0 with b ≠ 1. A real number x satisfies b<sup>√(x+1)</sup> = b<sup>x−1</sup>. Which chain correctly orders the three quantities x, √(x + 1), and √10?",
        "options": [
            "x < √(x + 1) < √10",
            "√(x + 1) < x < √10",
            "√10 < x < √(x + 1)",
            "√(x + 1) < √10 < x",
            "√10 < √(x + 1) < x"
        ],
        "ans": 1,
        "expEn": "Step 1: Since b > 0 and b ≠ 1, the exponential function b<sup>t</sup> is one-to-one, so √(x + 1) = x − 1.\nStep 2: Require x − 1 ≥ 0 (so x ≥ 1), then square both sides: x + 1 = x<sup>2</sup> − 2x + 1 -> x<sup>2</sup> − 3x = 0 -> x(x − 3) = 0.\nStep 3: Discard x = 0 because it violates x ≥ 1; the unique solution is x = 3.\nStep 4: Compute the three values: √(x + 1) = √4 = 2, x = 3 = √9, and √10 ≈ 3.16. Thus √(x + 1) < x < √10.",
        "expRu": "Шаг 1: Так как b > 0 и b ≠ 1, приравниваем показатели: √(x + 1) = x − 1.\nШаг 2: Условие неотрицательности правой части: x ≥ 1. Возводим в квадрат: x + 1 = x<sup>2</sup> − 2x + 1 -> x<sup>2</sup> − 3x = 0 -> x = 0 или x = 3.\nШаг 3: Корень x = 0 не подходит под x ≥ 1, остаётся единственное решение x = 3.\nШаг 4: Сравниваем числа: √(x + 1) = 2, x = 3 = √9 и √10. Получаем √(x + 1) < x < √10.",
        "expIt": "Passaggio 1: Poiché b > 0 e b ≠ 1, uguagliamo gli esponenti: √(x + 1) = x − 1.\nPassaggio 2: Imponiamo x ≥ 1 ed eleviamo al quadrato: x + 1 = x<sup>2</sup> − 2x + 1 -> x(x − 3) = 0.\nPassaggio 3: Scartiamo x = 0 (non soddisfa x ≥ 1), resta x = 3.\nPassaggio 4: Confrontiamo: √(x + 1) = 2, x = 3 = √9 e √10, quindi √(x + 1) < x < √10."
    },
    {
        "id": "math-arch-59-first-integer-exponential-inequality",
        "title": "First Integer Satisfying an Exponential Inequality",
        "q": "Let n range over the integers 6, 7, 8, 9, 10. For which value of n does the inequality 5<sup>n</sup> > 3<sup>n+3</sup> become true for the first time?",
        "options": [
            "6",
            "7",
            "8",
            "9",
            "10"
        ],
        "ans": 1,
        "expEn": "Step 1: Rewrite 5<sup>n</sup> > 3<sup>n+3</sup> = 27 · 3<sup>n</sup> as (5/3)<sup>n</sup> > 27.\nStep 2: Test n = 6 directly:\n• 5<sup>6</sup> = 15,625 while 3<sup>9</sup> = 19,683 -> 15,625 < 19,683 (FALSE).\nStep 3: Test n = 7:\n• 5<sup>7</sup> = 78,125 while 3<sup>10</sup> = 59,049 -> 78,125 > 59,049 (TRUE!).\nStep 4: Since (5/3)<sup>n</sup> is strictly increasing, n = 7 is the first integer where the inequality holds.",
        "expRu": "Шаг 1: Перепишем неравенство как (5/3)<sup>n</sup> > 27 (или сравним степени напрямую).\nШаг 2: Проверим n = 6:\n• 5<sup>6</sup> = 15 625, а 3<sup>9</sup> = 19 683 -> 15 625 < 19 683 (неверно).\nШаг 3: Проверим n = 7:\n• 5<sup>7</sup> = 78 125, а 3<sup>10</sup> = 59 049 -> 78 125 > 59 049 (верно!).\nШаг 4: Так как (5/3)<sup>n</sup> растёт, впервые неравенство выполняется при n = 7.",
        "expIt": "Passaggio 1: Riscriviamo 5<sup>n</sup> > 3<sup>n+3</sup> come (5/3)<sup>n</sup> > 27.\nPassaggio 2: Proviamo n = 6: 5<sup>6</sup> = 15.625 < 19.683 = 3<sup>9</sup> (falsa).\nPassaggio 3: Proviamo n = 7: 5<sup>7</sup> = 78.125 > 59.049 = 3<sup>10</sup> (vera!).\nPassaggio 4: Poiché (5/3)<sup>n</sup> è crescente, il primo intero è n = 7."
    },
    {
        "id": "math-arch-60-exponential-vs-cubic-growth",
        "title": "Exponential Growth vs. Cubic Growth (2ⁿ > n³)",
        "q": "Let n be a natural number with n ≥ 4. Which proposed value is the smallest value of n for which 2<sup>n</sup> > n<sup>3</sup>?",
        "options": [
            "7",
            "8",
            "9",
            "10",
            "11"
        ],
        "ans": 3,
        "expEn": "Step 1: Compare 2<sup>n</sup> and n<sup>3</sup> for the listed values:\n• n = 7: 2<sup>7</sup> = 128 < 343 = 7<sup>3</sup>\n• n = 8: 2<sup>8</sup> = 256 < 512 = 8<sup>3</sup>\n• n = 9: 2<sup>9</sup> = 512 < 729 = 9<sup>3</sup>\n• n = 10: 2<sup>10</sup> = 1024 > 1000 = 10<sup>3</sup>.\nStep 2: Thus n = 10 is the smallest natural number ≥ 4 for which 2<sup>n</sup> > n<sup>3</sup>.",
        "expRu": "Шаг 1: Сравним 2<sup>n</sup> и n<sup>3</sup> для предложенных значений:\n• n = 7: 128 < 343\n• n = 8: 256 < 512\n• n = 9: 512 < 729\n• n = 10: 1024 > 1000.\nШаг 2: Наименьшее подходящее n ≥ 4 — это n = 10.",
        "expIt": "Passaggio 1: Confrontiamo 2<sup>n</sup> e n<sup>3</sup> per i valori proposti:\n• n = 7: 128 < 343\n• n = 8: 256 < 512\n• n = 9: 512 < 729\n• n = 10: 1024 > 1000.\nPassaggio 2: Il più piccolo valore è quindi n = 10."
    },
    {
        "id": "math-arch-61-exponential-inequality-exact-integer-count",
        "title": "Counting Integer Solutions of an Exponential Inequality",
        "q": "Let a, b > 0 satisfy b = a<sup>2</sup> and a<sup>5</sup> < b<sup>3</sup>. For which one of the following values of k does the inequality a<sup>(n+k)/2</sup> < b<sup>n−1</sup> hold for exactly four integers n satisfying 1 ≤ n ≤ 9?",
        "options": [
            "3",
            "7",
            "10",
            "13",
            "16"
        ],
        "ans": 3,
        "expEn": "Step 1: Determine whether a > 1 or 0 < a < 1: substitute b = a<sup>2</sup> into a<sup>5</sup> < b<sup>3</sup> to get a<sup>5</sup> < (a<sup>2</sup>)<sup>3</sup> = a<sup>6</sup>. Dividing by a<sup>5</sup> > 0 gives 1 < a, so a > 1.\nStep 2: Rewrite the target inequality with base a: a<sup>(n+k)/2</sup> < (a<sup>2</sup>)<sup>n−1</sup> = a<sup>2n−2</sup>.\nStep 3: Because a > 1, the exponential function is strictly increasing, so we keep the inequality direction: (n + k)/2 < 2n − 2 -> n + k < 4n − 4 -> 3n > k + 4 -> n > (k + 4)/3.\nStep 4: Among {1, 2, ..., 9}, the inequality n > (k + 4)/3 holds for exactly four integers if and only if those four are 6, 7, 8, 9, which requires 5 ≤ (k + 4)/3 < 6 -> 15 ≤ k + 4 < 18 -> 11 ≤ k < 14.\nStep 5: The only option in [11, 14) is k = 13.",
        "expRu": "Шаг 1: Сначала определим, больше или меньше 1 основание a: подставим b = a<sup>2</sup> в a<sup>5</sup> < b<sup>3</sup> и получим a<sup>5</sup> < a<sup>6</sup>. Разделив на a<sup>5</sup> > 0, видим, что a > 1.\nШаг 2: Приведём целевое неравенство к основанию a: a<sup>(n+k)/2</sup> < a<sup>2n−2</sup>.\nШаг 3: Так как a > 1, знак неравенства при переходе к показателям сохраняется: (n + k)/2 < 2n − 2 -> n + k < 4n − 4 -> n > (k + 4)/3.\nШаг 4: Чтобы из чисел {1, ..., 9} подошли ровно четыре (это 6, 7, 8, 9), нужно 5 ≤ (k + 4)/3 < 6 -> 15 ≤ k + 4 < 18 -> 11 ≤ k < 14.\nШаг 5: Из предложенных вариантов подходит только k = 13.",
        "expIt": "Passaggio 1: Stabiliamo se a > 1: sostituendo b = a<sup>2</sup> in a<sup>5</sup> < b<sup>3</sup> otteniamo a<sup>5</sup> < a<sup>6</sup>; dividendo per a<sup>5</sup> > 0 segue a > 1.\nPassaggio 2: Riscriviamo la disequazione in base a: a<sup>(n+k)/2</sup> < a<sup>2n−2</sup>.\nPassaggio 3: Poiché a > 1, manteniamo il verso: (n + k)/2 < 2n − 2 -> n + k < 4n − 4 -> n > (k + 4)/3.\nPassaggio 4: Perché valga per esattamente quattro interi in {1, ..., 9} (cioè 6, 7, 8, 9), occorre 5 ≤ (k + 4)/3 < 6 -> 11 ≤ k < 14.\nPassaggio 5: L'unica opzione in [11, 14) è k = 13."
    },
    {
        "id": "math-arch-62-inequality-behavior-on-unit-interval",
        "title": "Analyzing Inequality Truth on (0, 1) vs. (1, +∞)",
        "q": "Which one of the following inequalities has this property? It is true for every a > 1, but it is true for some values of a with 0 < a < 1 and false for other values with 0 < a < 1.",
        "options": [
            "√a > 0",
            "a<sup>3</sup> > √a",
            "a<sup>3</sup> > 1/2",
            "a<sup>−1</sup> > a<sup>3</sup>",
            "a<sup>3</sup> > 2"
        ],
        "ans": 2,
        "expEn": "Step 1: Check each inequality on both (1, +∞) and (0, 1):\n• √a > 0: true for ALL a > 0 (never false on (0, 1)).\n• a<sup>3</sup> > √a: true for all a > 1, but FALSE for ALL a ∈ (0, 1).\n• a<sup>−1</sup> > a<sup>3</sup>: FALSE for all a > 1.\n• a<sup>3</sup> > 2: fails for some a > 1 (e.g. a = 1.1 gives 1.331 < 2).\n• a<sup>3</sup> > 1/2: true for EVERY a > 1 (since a<sup>3</sup> > 1 > 1/2). On (0, 1), the threshold is a = (1/2)<sup>1/3</sup> ≈ 0.79: it is true for a = 0.9 (0.729 > 0.5) and false for a = 0.5 (0.125 < 0.5).\nStep 2: Only a<sup>3</sup> > 1/2 satisfies all conditions.",
        "expRu": "Шаг 1: Проверим каждый вариант на (1, +∞) и на (0, 1):\n• √a > 0: верно для всех a > 0 (на (0, 1) никогда не ложно).\n• a<sup>3</sup> > √a: на (0, 1) всегда ложно.\n• a<sup>−1</sup> > a<sup>3</sup>: ложно при всех a > 1.\n• a<sup>3</sup> > 2: неверно для части a > 1 (например, при a = 1,1 имеем 1,331 < 2).\n• a<sup>3</sup> > 1/2: верно для любого a > 1 (так как a<sup>3</sup> > 1 > 1/2), а внутри (0, 1) меняет истинность в точке a = 1/∛2 ≈ 0,79 (верно при a = 0,9 и ложно при a = 0,5).\nШаг 2: Подходит только a<sup>3</sup> > 1/2.",
        "expIt": "Passaggio 1: Verifichiamo ciascuna disequazione su (1, +∞) e su (0, 1):\n• √a > 0: sempre vera su (0, 1).\n• a<sup>3</sup> > √a: sempre falsa su (0, 1).\n• a<sup>−1</sup> > a<sup>3</sup>: falsa per ogni a > 1.\n• a<sup>3</sup> > 2: falsa per alcuni a > 1 (es. a = 1,1).\n• a<sup>3</sup> > 1/2: vera per ogni a > 1 (poiché a<sup>3</sup> > 1 > 1/2), mentre su (0, 1) è vera per a = 0,9 e falsa per a = 0,5.\nPassaggio 2: L'unica risposta corretta è a<sup>3</sup> > 1/2."
    },
    {
        "id": "math-arch-63-negative-even-exponent-equals-zero-power",
        "title": "Equation (k + 7)⁻⁴ = (k + 7)⁰",
        "q": "Let k be real, and consider only values of k for which both sides are defined. The equation (k + 7)<sup>−4</sup> = (k + 7)<sup>0</sup> holds for two values of k. What is the sum of those two values?",
        "options": [
            "−14",
            "−7",
            "0",
            "7",
            "14"
        ],
        "ans": 0,
        "expEn": "Step 1: Both sides are defined whenever the base k + 7 ≠ 0 (so k ≠ −7).\nStep 2: For any k + 7 ≠ 0, the right-hand side is (k + 7)<sup>0</sup> = 1, so (k + 7)<sup>−4</sup> = 1 -> (k + 7)<sup>4</sup> = 1.\nStep 3: Because the exponent 4 is even, there are TWO real roots: k + 7 = 1 (k = −6) and k + 7 = −1 (k = −8).\nStep 4: Their sum is (−6) + (−8) = −14.",
        "expRu": "Шаг 1: Обе части определены при k + 7 ≠ 0 (то есть k ≠ −7).\nШаг 2: При k + 7 ≠ 0 правая часть равна 1, значит (k + 7)<sup>−4</sup> = 1 -> (k + 7)<sup>4</sup> = 1.\nШаг 3: Так как степень чётная, основание может быть равно как +1, так и −1: k + 7 = 1 (k = −6) или k + 7 = −1 (k = −8).\nШаг 4: Сумма корней: (−6) + (−8) = −14.",
        "expIt": "Passaggio 1: Entrambi i membri sono definiti per k + 7 ≠ 0 (k ≠ −7).\nPassaggio 2: Per k ≠ −7 si ha (k + 7)<sup>0</sup> = 1, quindi (k + 7)<sup>−4</sup> = 1 -> (k + 7)<sup>4</sup> = 1.\nPassaggio 3: Essendo l'esponente pari, otteniamo due soluzioni: k + 7 = 1 (k = −6) e k + 7 = −1 (k = −8).\nPassaggio 4: La loro somma è (−6) + (−8) = −14."
    },
    {
        "id": "math-arch-64-reciprocal-fraction-bases-even-n",
        "title": "Exponential Equation with Reciprocal Fraction Bases",
        "q": "Let k be one of the integers listed below. The equation (19/23)<sup>n+k</sup> = (23/19)<sup>2n+1</sup> has a solution n that is a positive even integer. Which value of k is possible?",
        "options": [
            "−7",
            "−5",
            "−4",
            "−1",
            "5"
        ],
        "ans": 0,
        "expEn": "Step 1: Rewrite the right-hand base as the reciprocal of the left-hand base: (23/19)<sup>2n+1</sup> = (19/23)<sup>−(2n+1)</sup> = (19/23)<sup>−2n−1</sup>.\nStep 2: Equate exponents: n + k = −2n − 1 -> 3n = −1 − k -> n = (−1 − k) / 3.\nStep 3: Test the options for a POSITIVE EVEN integer n:\n• k = −7 -> n = (−1 − (−7)) / 3 = 6 / 3 = 2 (positive and even — works!).\n• k = −4 -> n = 1 (odd); k = −1 -> n = 0 (not positive); k = −5 or 5 -> not integers.",
        "expRu": "Шаг 1: Перевернём правую дробь со сменой знака показателя: (23/19)<sup>2n+1</sup> = (19/23)<sup>−2n−1</sup>.\nШаг 2: Приравняем показатели: n + k = −2n − 1 -> 3n = −1 − k -> n = (−1 − k) / 3.\nШаг 3: Проверим варианты на положительное ЧЁТНОЕ целое n:\n• k = −7 -> n = 6 / 3 = 2 (положительное чётное — подходит!).\n• k = −4 даёт n = 1 (нечётное), k = −1 даёт n = 0, остальные вообще не целые.",
        "expIt": "Passaggio 1: Invertiamo la base al secondo membro cambiando segno all'esponente: (23/19)<sup>2n+1</sup> = (19/23)<sup>−2n−1</sup>.\nPassaggio 2: Uguagliamo gli esponenti: n + k = −2n − 1 -> 3n = −1 − k -> n = (−1 − k) / 3.\nPassaggio 3: Cerchiamo un intero n positivo e pari: per k = −7 si ha n = 6/3 = 2 (valido!). Per gli altri valori n è dispari, nullo o non intero."
    },
    {
        "id": "math-arch-65-equivalent-forms-negative-exponent-fraction",
        "title": "Equivalent Forms of a Fraction with a Negative Exponent",
        "q": "All the following expressions are equal to (2/3)<sup>−2</sup> except one. Which one is not equal to it?",
        "options": [
            "(3/2)<sup>2</sup>",
            "1 / (2/3)<sup>2</sup>",
            "2<sup>−2</sup> / 3<sup>−2</sup>",
            "(2/3)<sup>2</sup>",
            "[(2/3)<sup>−1</sup>]<sup>2</sup>"
        ],
        "ans": 3,
        "expEn": "Step 1: Compute the target value: (2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = 9/4.\nStep 2: Check every option:\n• (3/2)<sup>2</sup> = 9/4\n• 1 / (2/3)<sup>2</sup> = 1 / (4/9) = 9/4\n• 2<sup>−2</sup> / 3<sup>−2</sup> = (1/4) / (1/9) = 9/4\n• [(2/3)<sup>−1</sup>]<sup>2</sup> = (3/2)<sup>2</sup> = 9/4\n• (2/3)<sup>2</sup> = 4/9 ≠ 9/4 (this is the exception).",
        "expRu": "Шаг 1: Вычислим исходное выражение: (2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = 9/4.\nШаг 2: Проверим варианты: A, B, C и E все равны 9/4, и только D: (2/3)<sup>2</sup> = 4/9 ≠ 9/4.",
        "expIt": "Passaggio 1: Calcoliamo il valore di riferimento: (2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = 9/4.\nPassaggio 2: Tutte le opzioni A, B, C, E valgono 9/4, mentre solo D vale (2/3)<sup>2</sup> = 4/9 ≠ 9/4."
    },
    {
        "id": "math-arch-66-ordering-negative-zero-powers",
        "title": "Ordering Numbers with Negative and Zero Exponents",
        "q": "Let a = (1/2)<sup>−2</sup>, b = (−2)<sup>0</sup>, c = (−1/3)<sup>−2</sup>, and d = −3<sup>−1</sup>. Which chain lists these four numbers in increasing order?",
        "options": [
            "b < d < a < c",
            "d < c < b < a",
            "d < c < a < b",
            "d < b < c < a",
            "d < b < a < c"
        ],
        "ans": 4,
        "expEn": "Step 1: Evaluate each number carefully:\n• a = (1/2)<sup>−2</sup> = 2<sup>2</sup> = 4\n• b = (−2)<sup>0</sup> = 1\n• c = (−1/3)<sup>−2</sup> = (−3)<sup>2</sup> = +9 (even exponent kills the minus inside parentheses!)\n• d = −3<sup>−1</sup> = −(1/3) = −1/3 (minus is OUTSIDE the power!).\nStep 2: Order them: −1/3 < 1 < 4 < 9, which is d < b < a < c.",
        "expRu": "Шаг 1: Вычислим каждое число с учётом скобок:\n• a = (1/2)<sup>−2</sup> = 2<sup>2</sup> = 4\n• b = (−2)<sup>0</sup> = 1\n• c = (−1/3)<sup>−2</sup> = (−3)<sup>2</sup> = 9 (чётная степень убирает минус внутри скобок)\n• d = −3<sup>−1</sup> = −1/3 (минус стоит снаружи степени!).\nШаг 2: Расставляем по возрастанию: −1/3 < 1 < 4 < 9, то есть d < b < a < c.",
        "expIt": "Passaggio 1: Calcoliamo ciascun numero:\n• a = (1/2)<sup>−2</sup> = 4\n• b = (−2)<sup>0</sup> = 1\n• c = (−1/3)<sup>−2</sup> = (−3)<sup>2</sup> = +9\n• d = −3<sup>−1</sup> = −1/3 (il segno meno è fuori dalla potenza).\nPassaggio 2: L'ordine crescente è −1/3 < 1 < 4 < 9, ovvero d < b < a < c."
    },
    {
        "id": "math-arch-67-ratio-sum-exponentials-equation",
        "title": "Solving a Rational Exponential Equation M(x) = 35/13",
        "q": "Let x > 0 be real, and define M(x) = (2<sup>x+1</sup> + 3<sup>x+1</sup>) / (2<sup>x</sup> + 3<sup>x</sup>). If the recorded value is M(x) = 35/13, what is x?",
        "options": [
            "−2",
            "1",
            "9/4",
            "2",
            "35/13"
        ],
        "ans": 3,
        "expEn": "Step 1: Rewrite the numerator as 2 · 2<sup>x</sup> + 3 · 3<sup>x</sup> = 2(2<sup>x</sup> + 3<sup>x</sup>) + 3<sup>x</sup>.\nStep 2: Split the fraction: M(x) = 2 + 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 35/13 = 2 + 9/13.\nStep 3: Subtract 2 from both sides: 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 9/13 -> 13 · 3<sup>x</sup> = 9 · 2<sup>x</sup> + 9 · 3<sup>x</sup> -> 4 · 3<sup>x</sup> = 9 · 2<sup>x</sup>.\nStep 4: Divide by 4 · 2<sup>x</sup>: (3/2)<sup>x</sup> = 9/4 = (3/2)<sup>2</sup>, so x = 2.",
        "expRu": "Шаг 1: Выделим целую часть в числителе: 2 · 2<sup>x</sup> + 3 · 3<sup>x</sup> = 2(2<sup>x</sup> + 3<sup>x</sup>) + 3<sup>x</sup>.\nШаг 2: Тогда M(x) = 2 + 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 35/13 = 2 + 9/13.\nШаг 3: Вычитаем 2: 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 9/13 -> 13 · 3<sup>x</sup> = 9 · 2<sup>x</sup> + 9 · 3<sup>x</sup> -> 4 · 3<sup>x</sup> = 9 · 2<sup>x</sup>.\nШаг 4: Делим на 4 · 2<sup>x</sup>: (3/2)<sup>x</sup> = 9/4 = (3/2)<sup>2</sup>, откуда x = 2.",
        "expIt": "Passaggio 1: Scriviamo il numeratore come 2(2<sup>x</sup> + 3<sup>x</sup>) + 3<sup>x</sup>.\nPassaggio 2: Separiamo la parte intera: M(x) = 2 + 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 35/13 = 2 + 9/13.\nPassaggio 3: Sottraendo 2 si ha 3<sup>x</sup> / (2<sup>x</sup> + 3<sup>x</sup>) = 9/13 -> 13 · 3<sup>x</sup> = 9 · 2<sup>x</sup> + 9 · 3<sup>x</sup> -> 4 · 3<sup>x</sup> = 9 · 2<sup>x</sup>.\nPassaggio 4: Dividiamo per 4 · 2<sup>x</sup>: (3/2)<sup>x</sup> = 9/4 = (3/2)<sup>2</sup>, quindi x = 2."
    },
    {
        "id": "math-arch-68-sum-of-powers-always-positive",
        "title": "Condition for aᵏ + bᵏ > 0 Across All Pairs a < 0 < b",
        "q": "Let a < 0 < b, and let k be an integer. Which condition describes exactly the set of all values of k for which a<sup>k</sup> + b<sup>k</sup> > 0 is true for every such pair (a, b)?",
        "options": [
            "k is odd",
            "k is even",
            "k is nonnegative",
            "k is a positive odd integer",
            "k is a negative even integer"
        ],
        "ans": 1,
        "expEn": "Step 1: If k is EVEN (positive, zero, or negative, e.g. −2, 0, 2, 4), then both a<sup>k</sup> > 0 and b<sup>k</sup> > 0 for every nonzero a, b, so a<sup>k</sup> + b<sup>k</sup> > 0 is ALWAYS true.\nStep 2: If k is ODD, we can always find a counterexample where a<sup>k</sup> + b<sup>k</sup> ≤ 0:\n• For k > 0 odd: pick a = −2, b = 1 -> (−2)<sup>k</sup> + 1<sup>k</sup> < 0.\n• For k < 0 odd: pick a = −1/2, b = 1 -> (−2)<sup>|k|</sup> + 1 < 0.\nStep 3: Therefore the exact set of all such integers k is 'k is even'.",
        "expRu": "Шаг 1: Если k ЧЁТНОЕ (включая 0 и отрицательные чётные), то a<sup>k</sup> > 0 и b<sup>k</sup> > 0 для любых ненулевых a и b, значит сумма a<sup>k</sup> + b<sup>k</sup> > 0 выполняется ВСЕГДА.\nШаг 2: Если k НЕЧЁТНОЕ, всегда найдётся контрпример: при k > 0 возьмём a = −2, b = 1 (сумма < 0); при k < 0 возьмём a = −1/2, b = 1 (сумма < 0).\nШаг 3: Точное множество всех подходящих целых k — 'k is even'.",
        "expIt": "Passaggio 1: Se k è PARI (positivo, zero o negativo), sia a<sup>k</sup> > 0 sia b<sup>k</sup> > 0 per ogni a < 0 < b, quindi a<sup>k</sup> + b<sup>k</sup> > 0 è sempre vera.\nPassaggio 2: Se k è DISPARI esiste sempre un controesempio (es. a = −2, b = 1 per k > 0; a = −1/2, b = 1 per k < 0) che rende la somma negativa.\nPassaggio 3: L'insieme esatto è dunque 'k is even'."
    },
    {
        "id": "math-arch-69-shifted-symmetric-exponential-function",
        "title": "Functional Equation for f(x) = 2ˣ + 2⁻ˣ",
        "q": "Let f(x) = 2<sup>x</sup> + 2<sup>−x</sup>. Which proposed value of x satisfies the condition f(x + 1) = (3/2)f(x)?",
        "options": [
            "−1/2",
            "0",
            "1",
            "1/2",
            "−1"
        ],
        "ans": 3,
        "expEn": "Step 1: Let t = 2<sup>x</sup> > 0. Then f(x) = t + 1/t, and f(x + 1) = 2<sup>x+1</sup> + 2<sup>−x−1</sup> = 2t + 1/(2t).\nStep 2: Substitute into f(x + 1) = (3/2)f(x): 2t + 1/(2t) = (3/2)t + 3/(2t).\nStep 3: Collect like terms: (2 − 3/2)t = (3/2 − 1/2)/t -> (1/2)t = 1/t -> t<sup>2</sup> = 2.\nStep 4: Since t<sup>2</sup> = (2<sup>x</sup>)<sup>2</sup> = 2<sup>2x</sup> = 2<sup>1</sup>, we get 2x = 1 -> x = 1/2.",
        "expRu": "Шаг 1: Сделаем замену t = 2<sup>x</sup> > 0. Тогда f(x) = t + 1/t, а f(x + 1) = 2t + 1/(2t).\nШаг 2: Подставим в условие: 2t + 1/(2t) = (3/2)t + 3/(2t).\nШаг 3: Приведём подобные: (1/2)t = 1/t -> t<sup>2</sup> = 2.\nШаг 4: Так как t<sup>2</sup> = 2<sup>2x</sup> = 2<sup>1</sup>, получаем 2x = 1 -> x = 1/2.",
        "expIt": "Passaggio 1: Poniamo t = 2<sup>x</sup> > 0. Allora f(x) = t + 1/t e f(x + 1) = 2t + 1/(2t).\nPassaggio 2: Sostituendo nella condizione: 2t + 1/(2t) = (3/2)t + 3/(2t).\nPassaggio 3: Raggruppiamo i termini: (1/2)t = 1/t -> t<sup>2</sup> = 2.\nPassaggio 4: Poiché t<sup>2</sup> = 2<sup>2x</sup> = 2<sup>1</sup>, segue 2x = 1 -> x = 1/2."
    },
    {
        "id": "math-arch-70-radical-identities-truth-check",
        "title": "Verifying Square-Root Simplification Statements",
        "q": "Consider the following statements:\nI. √48 = 4√3\nII. √8 + √18 = √50\nIII. √27 + √3 = √30\nWhich of them are correct?",
        "options": [
            "Only I",
            "Only II",
            "Only I and II",
            "Only I and III",
            "All three"
        ],
        "ans": 2,
        "expEn": "Step 1: Check Statement I: √48 = √(16 · 3) = 4√3 -> TRUE.\nStep 2: Check Statement II: √8 + √18 = 2√2 + 3√2 = 5√2 = √(25 · 2) = √50 -> TRUE.\nStep 3: Check Statement III: √27 + √3 = 3√3 + √3 = 4√3 = √48 ≠ √30 -> FALSE (you cannot add numbers inside separate square roots!).\nStep 4: Only I and II are correct.",
        "expRu": "Шаг 1: Проверим I: √48 = √(16 · 3) = 4√3 — ВЕРНО.\nШаг 2: Проверим II: √8 + √18 = 2√2 + 3√2 = 5√2 = √50 — ВЕРНО.\nШаг 3: Проверим III: √27 + √3 = 3√3 + √3 = 4√3 = √48 ≠ √30 — НЕВЕРНО (нельзя просто складывать подкоренные числа!).\nШаг 4: Верны только I и II.",
        "expIt": "Passaggio 1: Verifichiamo I: √48 = √(16 · 3) = 4√3 -> VERA.\nPassaggio 2: Verifichiamo II: √8 + √18 = 2√2 + 3√2 = 5√2 = √50 -> VERA.\nPassaggio 3: Verifichiamo III: √27 + √3 = 3√3 + √3 = 4√3 = √48 ≠ √30 -> FALSA (non si possono sommare i radicandi).\nPassaggio 4: Sono corrette solo I e II."
    },
    {
        "id": "math-arch-71-radical-with-negative-variable",
        "title": "Simplifying Radicals Containing x² When x < 0",
        "q": "Let x < 0. The expression √(27x<sup>2</sup>) − √(3x<sup>2</sup>) is equal to:",
        "options": [
            "2√3 x",
            "−4√3 x",
            "−2√6 x",
            "−2√3 x",
            "−8√3 x"
        ],
        "ans": 3,
        "expEn": "Step 1: Always remember √(x<sup>2</sup>) = |x|, NOT x!\nStep 2: Simplify both radicals: √(27x<sup>2</sup>) = 3√3 · |x| and √(3x<sup>2</sup>) = √3 · |x|.\nStep 3: Subtract: 3√3|x| − √3|x| = 2√3|x|.\nStep 4: Because x < 0, we have |x| = −x, giving −2√3 x (which is positive since x < 0).",
        "expRu": "Шаг 1: Главное правило: √(x<sup>2</sup>) = |x|, а не просто x!\nШаг 2: Упростим оба корня: √(27x<sup>2</sup>) = 3√3|x| и √(3x<sup>2</sup>) = √3|x|.\nШаг 3: Вычтем: 3√3|x| − √3|x| = 2√3|x|.\nШаг 4: Так как x < 0, раскрываем модуль как |x| = −x и получаем −2√3 x.",
        "expIt": "Passaggio 1: Ricordiamo sempre che √(x<sup>2</sup>) = |x|, non x.\nPassaggio 2: Semplifichiamo entrambi i radicali: 3√3|x| − √3|x| = 2√3|x|.\nPassaggio 3: Poiché x < 0, vale |x| = −x, quindi l'espressione è uguale a −2√3 x."
    },
    {
        "id": "math-arch-72-combining-like-square-roots",
        "title": "Combining Square Roots with a Common Radicand",
        "q": "The number √98 − √32 + √18 is equal to:",
        "options": [
            "14√2",
            "6√2",
            "2√21",
            "0",
            "42√2"
        ],
        "ans": 1,
        "expEn": "Step 1: Factor out the largest perfect square from each radicand:\n• √98 = √(49 · 2) = 7√2\n• √32 = √(16 · 2) = 4√2\n• √18 = √(9 · 2) = 3√2.\nStep 2: Combine coefficients of √2: (7 − 4 + 3)√2 = 6√2.",
        "expRu": "Шаг 1: Вынесем полные квадраты из-под каждого корня:\n• √98 = √(49 · 2) = 7√2\n• √32 = √(16 · 2) = 4√2\n• √18 = √(9 · 2) = 3√2.\nШаг 2: Приводим подобные: (7 − 4 + 3)√2 = 6√2.",
        "expIt": "Passaggio 1: Portiamo fuori radice i quadrati perfetti:\n• √98 = 7√2, √32 = 4√2, √18 = 3√2.\nPassaggio 2: Sommiamo i coefficienti di √2: (7 − 4 + 3)√2 = 6√2."
    },
    {
        "id": "math-arch-73-rectangle-perimeter-with-radicals",
        "title": "Perimeter of a Rectangle with Radical Side Lengths",
        "q": "A rectangle has an area of 18 cm<sup>2</sup>. One of its sides has length √12 cm. What is the perimeter of the rectangle, in cm?",
        "options": [
            "22√3",
            "5√3",
            "76√3",
            "10√3",
            "6√3"
        ],
        "ans": 3,
        "expEn": "Step 1: Simplify the given side: a = √12 = √(4 · 3) = 2√3 cm.\nStep 2: Find the other side b = Area / a = 18 / (2√3) = 9 / √3. Rationalize by multiplying by √3 / √3: b = 9√3 / 3 = 3√3 cm.\nStep 3: Compute the perimeter: P = 2(a + b) = 2(2√3 + 3√3) = 2(5√3) = 10√3 cm.",
        "expRu": "Шаг 1: Упростим данную сторону: a = √12 = 2√3 см.\nШаг 2: Найдём вторую сторону: b = 18 / (2√3) = 9 / √3 = 3√3 см.\nШаг 3: Посчитаем периметр: P = 2(2√3 + 3√3) = 2 · 5√3 = 10√3 см.",
        "expIt": "Passaggio 1: Semplifichiamo il lato dato: a = √12 = 2√3 cm.\nPassaggio 2: Troviamo l'altro lato razionalizzando: b = 18 / (2√3) = 9 / √3 = 3√3 cm.\nPassaggio 3: Il perimetro è P = 2(2√3 + 3√3) = 10√3 cm."
    },
    {
        "id": "math-arch-74-rationalizing-conjugate-binomial",
        "title": "Rationalizing a Binomial Radical Denominator",
        "q": "The number (√5 + √3) / (√5 − √3) is equal to:",
        "options": [
            "4 + 2√15",
            "(4 + √15) / 4",
            "−4 − √15",
            "4",
            "4 + √15"
        ],
        "ans": 4,
        "expEn": "Step 1: Multiply numerator and denominator by the conjugate (√5 + √3).\nStep 2: Denominator uses (a − b)(a + b) = a<sup>2</sup> − b<sup>2</sup>: (√5)<sup>2</sup> − (√3)<sup>2</sup> = 5 − 3 = 2.\nStep 3: Numerator uses (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>: (√5 + √3)<sup>2</sup> = 5 + 2√15 + 3 = 8 + 2√15.\nStep 4: Divide by 2: (8 + 2√15) / 2 = 4 + √15.",
        "expRu": "Шаг 1: Домножим числитель и знаменатель на сопряжённое выражение (√5 + √3).\nШаг 2: В знаменателе разность квадратов: (√5)<sup>2</sup> − (√3)<sup>2</sup> = 5 − 3 = 2.\nШаг 3: В числителе квадрат суммы: (√5 + √3)<sup>2</sup> = 5 + 2√15 + 3 = 8 + 2√15.\nШаг 4: Делим почленно на 2 и получаем 4 + √15.",
        "expIt": "Passaggio 1: Moltiplichiamo numeratore e denominatore per il coniugato (√5 + √3).\nPassaggio 2: Al denominatore otteniamo 5 − 3 = 2.\nPassaggio 3: Al numeratore otteniamo (√5 + √3)<sup>2</sup> = 8 + 2√15.\nPassaggio 4: Dividendo per 2 risulta 4 + √15."
    },
    {
        "id": "math-arch-75-difference-of-rationalized-fractions",
        "title": "Subtracting Two Radical Fractions via Rationalization",
        "q": "The number 8 / (√6 − √2) − 4 / √2 is equal to:",
        "options": [
            "2√6 − 2√2",
            "8√6 + 6√2",
            "2√6",
            "√6 − √2",
            "2√6 − 4√2"
        ],
        "ans": 2,
        "expEn": "Step 1: Rationalize the first fraction using conjugate (√6 + √2): 8(√6 + √2) / (6 − 2) = 8(√6 + √2) / 4 = 2√6 + 2√2.\nStep 2: Rationalize the second fraction: 4 / √2 = 4√2 / 2 = 2√2.\nStep 3: Subtract: (2√6 + 2√2) − 2√2 = 2√6.",
        "expRu": "Шаг 1: Избавимся от иррациональности в первой дроби, домножив на (√6 + √2): 8(√6 + √2) / (6 − 2) = 2√6 + 2√2.\nШаг 2: Упростим вторую дробь: 4 / √2 = 4√2 / 2 = 2√2.\nШаг 3: Вычитаем: (2√6 + 2√2) − 2√2 = 2√6.",
        "expIt": "Passaggio 1: Razionalizziamo la prima frazione: 8(√6 + √2) / (6 − 2) = 2√6 + 2√2.\nPassaggio 2: Razionalizziamo la seconda: 4 / √2 = 2√2.\nPassaggio 3: Sottraiamo: (2√6 + 2√2) − 2√2 = 2√6."
    },
    {
        "id": "math-arch-76-fractional-exponents-to-radical",
        "title": "Converting a Product of Fractional Powers to Radical Form",
        "q": "Which of the following expressions is equal to a<sup>2/3</sup> · a<sup>−3/2</sup> for every real number a > 0?",
        "options": [
            "<sup>6</sup>√(a<sup>13</sup>)",
            "−<sup>6</sup>√(a<sup>5</sup>)",
            "1 / <sup>6</sup>√(a<sup>5</sup>)",
            "<sup>6</sup>√(a<sup>5</sup>)",
            "1 / <sup>5</sup>√(a<sup>6</sup>)"
        ],
        "ans": 2,
        "expEn": "Step 1: Add the exponents using common denominator 6: 2/3 − 3/2 = 4/6 − 9/6 = −5/6.\nStep 2: Convert the negative fractional exponent to a radical: a<sup>−5/6</sup> = 1 / a<sup>5/6</sup> = 1 / ⁶√(a<sup>5</sup>).",
        "expRu": "Шаг 1: Сложим показатели, приведя к общему знаменателю 6: 2/3 − 3/2 = 4/6 − 9/6 = −5/6.\nШаг 2: Запишем отрицательную дробную степень через корень: a<sup>−5/6</sup> = 1 / ⁶√(a<sup>5</sup>).",
        "expIt": "Passaggio 1: Sommiamo gli esponenti con denominatore comune 6: 2/3 − 3/2 = 4/6 − 9/6 = −5/6.\nPassaggio 2: Scriviamo in forma radicale: a<sup>−5/6</sup> = 1 / ⁶√(a<sup>5</sup>)."
    },
    {
        "id": "math-arch-77-sum-of-negative-fractional-powers",
        "title": "Sum of Powers with Negative Fractional Exponents",
        "q": "The number 32<sup>−2/5</sup> + 16<sup>−3/4</sup> is equal to:",
        "options": [
            "1/6",
            "3/8",
            "−12",
            "1",
            "12"
        ],
        "ans": 1,
        "expEn": "Step 1: Rewrite both bases as powers of 2: 32 = 2<sup>5</sup> and 16 = 2<sup>4</sup>.\nStep 2: Simplify each term:\n• 32<sup>−2/5</sup> = (2<sup>5</sup>)<sup>−2/5</sup> = 2<sup>−2</sup> = 1/4\n• 16<sup>−3/4</sup> = (2<sup>4</sup>)<sup>−3/4</sup> = 2<sup>−3</sup> = 1/8.\nStep 3: Add the fractions: 1/4 + 1/8 = 2/8 + 1/8 = 3/8.",
        "expRu": "Шаг 1: Представим оба основания через двойку: 32 = 2<sup>5</sup> и 16 = 2<sup>4</sup>.\nШаг 2: Упростим каждое слагаемое:\n• 32<sup>−2/5</sup> = (2<sup>5</sup>)<sup>−2/5</sup> = 2<sup>−2</sup> = 1/4\n• 16<sup>−3/4</sup> = (2<sup>4</sup>)<sup>−3/4</sup> = 2<sup>−3</sup> = 1/8.\nШаг 3: Сложим дроби: 1/4 + 1/8 = 2/8 + 1/8 = 3/8.",
        "expIt": "Passaggio 1: Scriviamo le basi come potenze di 2: 32 = 2<sup>5</sup> e 16 = 2<sup>4</sup>.\nPassaggio 2: Semplifichiamo: (2<sup>5</sup>)<sup>−2/5</sup> = 2<sup>−2</sup> = 1/4 e (2<sup>4</sup>)<sup>−3/4</sup> = 2<sup>−3</sup> = 1/8.\nPassaggio 3: Sommiamo: 1/4 + 1/8 = 3/8."
    },
    {
        "id": "math-arch-78-cube-root-square-equation",
        "title": "Solving ∛(x²) = 4 for Positive x",
        "q": "The positive real number x satisfies <sup>3</sup>√(x<sup>2</sup>) = 4. What is the value of x?",
        "options": [
            "6",
            "2<sup>3</sup>√2",
            "64",
            "2",
            "8"
        ],
        "ans": 4,
        "expEn": "Step 1: Rewrite the radical as a fractional exponent: x<sup>2/3</sup> = 4.\nStep 2: Raise both sides to the reciprocal power 3/2 (since x > 0): x = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 2<sup>3</sup> = 8.\nStep 3: Quick check: ∛(8<sup>2</sup>) = ∛64 = 4.",
        "expRu": "Шаг 1: Запишем корень в виде дробной степени: x<sup>2/3</sup> = 4.\nШаг 2: Так как x > 0, возведём обе части в степень 3/2: x = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 2<sup>3</sup> = 8.\nШаг 3: Проверка: ∛(8<sup>2</sup>) = ∛64 = 4.",
        "expIt": "Passaggio 1: Scriviamo il radicale come potenza frazionaria: x<sup>2/3</sup> = 4.\nPassaggio 2: Poiché x > 0, eleviamo alla potenza 3/2: x = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 2<sup>3</sup> = 8.\nPassaggio 3: Verifica: ∛(8<sup>2</sup>) = ∛64 = 4."
    },
    {
        "id": "math-arch-79-product-different-index-radicals",
        "title": "Multiplying Radicals with Different Indices",
        "q": "The expression √2 · <sup>3</sup>√4 is equal to:",
        "options": [
            "<sup>6</sup>√8",
            "2<sup>6</sup>√2",
            "<sup>5</sup>√8",
            "<sup>6</sup>√2",
            "<sup>3</sup>√2"
        ],
        "ans": 1,
        "expEn": "Step 1: Convert both radicals to fractional powers of 2: √2 = 2<sup>1/2</sup> and ∛4 = ∛(2<sup>2</sup>) = 2<sup>2/3</sup>.\nStep 2: Add exponents with common denominator 6: 1/2 + 2/3 = 3/6 + 4/6 = 7/6.\nStep 3: Split 2<sup>7/6</sup> = 2<sup>1 + 1/6</sup> = 2 · 2<sup>1/6</sup> = 2 ⁶√2.",
        "expRu": "Шаг 1: Переведём оба корня в степени двойки: √2 = 2<sup>1/2</sup> и ∛4 = 2<sup>2/3</sup>.\nШаг 2: Сложим показатели: 1/2 + 2/3 = 3/6 + 4/6 = 7/6.\nШаг 3: Выделим целую часть степени: 2<sup>7/6</sup> = 2<sup>1</sup> · 2<sup>1/6</sup> = 2 ⁶√2.",
        "expIt": "Passaggio 1: Trasformiamo in potenze di 2: √2 = 2<sup>1/2</sup> e ∛4 = 2<sup>2/3</sup>.\nPassaggio 2: Sommiamo gli esponenti: 1/2 + 2/3 = 7/6.\nPassaggio 3: Separiamo l'esponente: 2<sup>7/6</sup> = 2 · 2<sup>1/6</sup> = 2 ⁶√2."
    },
    {
        "id": "math-arch-80-quotient-fourth-roots",
        "title": "Simplifying a Quotient of Fourth Roots",
        "q": "The number <sup>4</sup>√128 / <sup>4</sup>√4 is equal to:",
        "options": [
            "<sup>4</sup>√2",
            "4<sup>4</sup>√2",
            "<sup>5</sup>√16",
            "2<sup>4</sup>√2",
            "32"
        ],
        "ans": 3,
        "expEn": "Step 1: Combine into a single fourth root: ⁴√(128 / 4) = ⁴√32.\nStep 2: Factor out the largest fourth power (16 = 2<sup>4</sup>): ⁴√32 = ⁴√(16 · 2) = ⁴√16 · ⁴√2 = 2 ⁴√2.",
        "expRu": "Шаг 1: Объединим под общим корнем четвёртой степени: ⁴√(128 / 4) = ⁴√32.\nШаг 2: Разложим 32 = 16 · 2 и вынесем ⁴√16 = 2: получаем 2 ⁴√2.",
        "expIt": "Passaggio 1: Uniamo sotto un'unica radice quarta: ⁴√(128 / 4) = ⁴√32.\nPassaggio 2: Scomponiamo 32 = 16 · 2 ed estraiamo ⁴√16 = 2: otteniamo 2 ⁴√2."
    },
    {
        "id": "math-arch-81-product-of-cube-roots",
        "title": "Simplifying a Product of Cube Roots",
        "q": "The expression <sup>3</sup>√9 · <sup>3</sup>√9 is equal to:",
        "options": [
            "9",
            "<sup>3</sup>√18",
            "<sup>3</sup>√3",
            "3<sup>3</sup>√3",
            "<sup>6</sup>√81"
        ],
        "ans": 3,
        "expEn": "Step 1: Multiply under a single cube root: ∛9 · ∛9 = ∛(9 · 9) = ∛81.\nStep 2: Factor out the largest perfect cube (27 = 3<sup>3</sup>): ∛81 = ∛(27 · 3) = 3 ∛3.",
        "expRu": "Шаг 1: Перемножим под общим кубическим корнем: ∛9 · ∛9 = ∛81.\nШаг 2: Вынесем куб 27 = 3<sup>3</sup>: ∛(27 · 3) = 3 ∛3.",
        "expIt": "Passaggio 1: Moltiplichiamo sotto la stessa radice cubica: ∛9 · ∛9 = ∛81.\nPassaggio 2: Scomponiamo 81 = 27 · 3 ed estraiamo ∛27 = 3: otteniamo 3 ∛3."
    },
    {
        "id": "math-arch-82-even-root-of-even-power-equality",
        "title": "Even-Index Radical Identity ⁴√((x − 3)⁴) = 3 − x",
        "q": "For which real numbers x does the following equality hold?\n<sup>4</sup>√((x − 3)<sup>4</sup>) = 3 − x",
        "options": [
            "x ≥ 3",
            "x = 3",
            "x ≤ 3",
            "x < 3",
            "every real number x"
        ],
        "ans": 2,
        "expEn": "Step 1: For any even root, ⁴√(u<sup>4</sup>) = |u|. Thus the equation is |x − 3| = 3 − x = −(x − 3).\nStep 2: Recall that |u| = −u holds whenever u ≤ 0 (including u = 0, since |0| = 0).\nStep 3: Therefore x − 3 ≤ 0 -> x ≤ 3. (Watch the trap x < 3: at x = 3 both sides equal 0, so 3 MUST be included!)",
        "expRu": "Шаг 1: Корень чётной степени из чётной степени всегда даёт модуль: ⁴√((x − 3)<sup>4</sup>) = |x − 3|.\nШаг 2: Уравнение |x − 3| = 3 − x выполняется тогда и только тогда, когда x − 3 ≤ 0, то есть x ≤ 3.\nШаг 3: Не попадитесь на строгий знак x < 3: при x = 3 обе части равны 0, поэтому точка 3 обязательно включается!",
        "expIt": "Passaggio 1: Una radice di indice pari dà sempre il valore assoluto: ⁴√((x − 3)<sup>4</sup>) = |x − 3|.\nPassaggio 2: L'uguaglianza |x − 3| = 3 − x vale se e solo se x − 3 ≤ 0, cioè x ≤ 3.\nPassaggio 3: Attenzione a non scegliere x < 3: per x = 3 entrambi i membri valgono 0, quindi 3 è incluso."
    },
    {
        "id": "math-arch-83-domain-odd-root-rational-function",
        "title": "Domain of a Cube-Root Rational Function",
        "q": "What is the domain of the following real function in the real variable x?\nf(x) = <sup>3</sup>√((x + 1) / (x − 5))",
        "options": [
            "(−∞, −1] ∪ (5, +∞)",
            "ℝ",
            "ℝ \\ {−1, 5}",
            "ℝ \\ {5}",
            "(−∞, −1) ∪ (5, +∞)"
        ],
        "ans": 3,
        "expEn": "Step 1: The cube root (index 3, odd) is defined for ALL real numbers — positive, zero, AND negative. So we do NOT need (x + 1)/(x − 5) ≥ 0!\nStep 2: The only restriction comes from the denominator of the fraction: x − 5 ≠ 0 -> x ≠ 5.\nStep 3: Thus the domain is ℝ \\ {5}.",
        "expRu": "Шаг 1: Корень нечётной (третьей) степени определён для любых действительных чисел — и положительных, и отрицательных, и нуля. Значит требовать неотрицательности дроби НЕ нужно!\nШаг 2: Единственное ограничение — знаменатель не равен нулю: x − 5 ≠ 0 -> x ≠ 5.\nШаг 3: Область определения: ℝ \\ {5}.",
        "expIt": "Passaggio 1: La radice cubica (indice dispari) esiste per qualsiasi numero reale, anche negativo: non serve imporre il radicando ≥ 0.\nPassaggio 2: L'unica condizione è che il denominatore sia diverso da zero: x − 5 ≠ 0 -> x ≠ 5.\nPassaggio 3: Il dominio è quindi ℝ \\ {5}."
    },
    {
        "id": "math-arch-84-domain-even-root-in-denominator",
        "title": "Domain of an Even-Root Function in the Denominator",
        "q": "What is the domain of the following real function in the real variable x?\nf(x) = 5 / <sup>4</sup>√(12 − 3x)",
        "options": [
            "(−∞, 4]",
            "(4, +∞)",
            "(−∞, 4)",
            "ℝ \\ {4}",
            "[4, +∞)"
        ],
        "ans": 2,
        "expEn": "Step 1: Because the index 4 is EVEN, the radicand must satisfy 12 − 3x ≥ 0.\nStep 2: Because the radical is in the DENOMINATOR, it also cannot equal 0, so we must impose the STRICT inequality 12 − 3x > 0.\nStep 3: Solve: 12 > 3x -> x < 4, which is the open interval (−∞, 4).",
        "expRu": "Шаг 1: Так как корень чётной (четвёртой) степени, подкоренное выражение должно быть ≥ 0.\nШаг 2: Так как корень стоит в ЗНАМЕНАТЕЛЕ, он не может равняться нулю, поэтому условие становится строгим: 12 − 3x > 0.\nШаг 3: Решаем: 3x < 12 -> x < 4, то есть открытый интервал (−∞, 4).",
        "expIt": "Passaggio 1: Poiché la radice ha indice pari (4), il radicando dovrebbe essere ≥ 0.\nPassaggio 2: Essendo però al DENOMINATORE, non può annullarsi: imponiamo strettamente 12 − 3x > 0.\nPassaggio 3: Risolviamo: 3x < 12 -> x < 4, cioè l'intervallo aperto (−∞, 4)."
    },
    {
        "id": "math-arch-85-log-quotient-statements",
        "title": "Logarithm Quotient Properties & Boundary Values",
        "q": "Let b > 0 with b ≠ 1. For all positive numbers x and y, consider the following statements.\n1. log<sub>b</sub>(x / y) = log<sub>b</sub> x − log<sub>b</sub> y\n2. If log<sub>b</sub>(x / y) = 0, then x = y.\n3. If log<sub>b</sub>(x / y) = 1, then x = y / b.\nWhich statements are true?",
        "options": [
            "Only statement 1",
            "Only statement 2",
            "Only statements 1 and 2",
            "Only statements 1 and 3",
            "All three statements"
        ],
        "ans": 2,
        "expEn": "Step 1: Check statement 1: By the quotient rule of logarithms, log<sub>b</sub>(x / y) = log<sub>b</sub> x − log<sub>b</sub> y holds for all x, y > 0 -> TRUE.\nStep 2: Check statement 2: If log<sub>b</sub>(x / y) = 0, then x / y = b<sup>0</sup> = 1, so x = y -> TRUE.\nStep 3: Check statement 3: If log<sub>b</sub>(x / y) = 1, then x / y = b<sup>1</sup> = b, which gives x = b · y (not y / b) -> FALSE.\nStep 4: Therefore only statements 1 and 2 are true.",
        "expRu": "Шаг 1: Проверим утверждение 1: по свойству логарифма частного log<sub>b</sub>(x / y) = log<sub>b</sub> x − log<sub>b</sub> y для любых положительных x и y — ВЕРНО.\nШаг 2: Проверим утверждение 2: если log<sub>b</sub>(x / y) = 0, то по определению логарифма x / y = b<sup>0</sup> = 1, откуда x = y — ВЕРНО.\nШаг 3: Проверим утверждение 3: если log<sub>b</sub>(x / y) = 1, то x / y = b<sup>1</sup> = b, откуда x = b · y, а не y / b — ЛОЖНО.\nШаг 4: Верны только утверждения 1 и 2.",
        "expIt": "Passaggio 1: L'affermazione 1 è la proprietà fondamentale del logaritmo di un quoziente: log<sub>b</sub>(x / y) = log<sub>b</sub> x − log<sub>b</sub> y -> VERA.\nPassaggio 2: L'affermazione 2: da log<sub>b</sub>(x / y) = 0 segue x / y = b<sup>0</sup> = 1, cioè x = y -> VERA.\nPassaggio 3: L'affermazione 3: da log<sub>b</sub>(x / y) = 1 segue x / y = b<sup>1</sup> = b, quindi x = b · y e non y / b -> FALSA.\nPassaggio 4: Sono vere solo le affermazioni 1 e 2."
    },
    {
        "id": "math-arch-86-change-of-base-statements",
        "title": "Change-of-Base Formula & Reciprocal Logarithms",
        "q": "Let u, v, and w be positive real numbers, none equal to 1. Consider the following statements:\n1. log<sub>u</sub> v = log<sub>w</sub> v / log<sub>w</sub> u\n2. log<sub>u</sub> v = log<sub>w</sub> u / log<sub>w</sub> v\n3. log<sub>u</sub> v = log<sub>v</sub> u\nWhich option lists all the statements that are certainly true for every such choice of u, v, and w?",
        "options": [
            "Only statement 1",
            "Only statement 2",
            "Only statements 1 and 3",
            "All three statements",
            "None of the statements"
        ],
        "ans": 0,
        "expEn": "Step 1: Statement 1 is the exact change-of-base identity: log<sub>u</sub> v = log<sub>w</sub> v / log<sub>w</sub> u (argument goes in numerator, old base goes in denominator) -> ALWAYS TRUE.\nStep 2: Statement 2 flips the fraction upside down, which equals log<sub>v</sub> u rather than log<sub>u</sub> v whenever u ≠ v -> FALSE.\nStep 3: Statement 3 claims log<sub>u</sub> v = log<sub>v</sub> u, whereas in general log<sub>u</sub> v = 1 / log<sub>v</sub> u (for example, log<sub>2</sub> 4 = 2 ≠ 1/2 = log<sub>4</sub> 2) -> FALSE.\nStep 4: Only statement 1 is certainly true.",
        "expRu": "Шаг 1: Утверждение 1 — точная формула перехода к новому основанию w: аргумент v идёт в числитель (log<sub>w</sub> v), а старое основание u — в знаменатель (log<sub>w</sub> u) — ВСЕГДА ВЕРНО.\nШаг 2: Утверждение 2 переворачивает дробь вверх ногами и даёт log<sub>v</sub> u вместо log<sub>u</sub> v — ЛОЖНО.\nШаг 3: Утверждение 3 неверно в общем случае, так как log<sub>u</sub> v = 1 / log<sub>v</sub> u (например, log<sub>2</sub> 4 = 2 ≠ 1/2 = log<sub>4</sub> 2) — ЛОЖНО.\nШаг 4: Верно только утверждение 1.",
        "expIt": "Passaggio 1: L'affermazione 1 è l'esatta formula del cambiamento di base: log<sub>u</sub> v = log<sub>w</sub> v / log<sub>w</sub> u -> SEMPRE VERA.\nPassaggio 2: L'affermazione 2 inverte la frazione dando log<sub>v</sub> u invece di log<sub>u</sub> v -> FALSA.\nPassaggio 3: L'affermazione 3 è falsa in generale poiché log<sub>u</sub> v = 1 / log<sub>v</sub> u (es. log<sub>2</sub> 4 = 2 ≠ 1/2 = log<sub>4</sub> 2).\nPassaggio 4: È certamente vera solo l'affermazione 1."
    },
    {
        "id": "math-arch-87-log-base-ten-thirds-of-two",
        "title": "Change of Base with Fractional Base (log₁₀/₃ 2)",
        "q": "If a = log<sub>10</sub> 2 and b = log<sub>10</sub> 3, then log<sub>10/3</sub> 2 is equal to:",
        "options": [
            "a / (1 + b)",
            "(1 − b) / a",
            "a / (b − 1)",
            "a / (1 − b)",
            "b / (1 − a)"
        ],
        "ans": 3,
        "expEn": "Step 1: Apply the change-of-base formula to base 10:\nlog<sub>10/3</sub> 2 = log<sub>10</sub> 2 / log<sub>10</sub>(10 / 3).\nStep 2: Expand the denominator using the quotient rule:\nlog<sub>10</sub>(10 / 3) = log<sub>10</sub> 10 − log<sub>10</sub> 3 = 1 − b.\nStep 3: Substitute log<sub>10</sub> 2 = a to obtain a / (1 − b).",
        "expRu": "Шаг 1: Перейдём к основанию 10 по формуле замены основания:\nlog<sub>10/3</sub> 2 = log<sub>10</sub> 2 / log<sub>10</sub>(10 / 3).\nШаг 2: Разложим знаменатель по свойству логарифма частного:\nlog<sub>10</sub>(10 / 3) = log<sub>10</sub> 10 − log<sub>10</sub> 3 = 1 − b.\nШаг 3: Подставляем числитель a и знаменатель 1 − b: получаем a / (1 − b).",
        "expIt": "Passaggio 1: Applichiamo il cambiamento di base in base 10:\nlog<sub>10/3</sub> 2 = log<sub>10</sub> 2 / log<sub>10</sub>(10 / 3).\nPassaggio 2: Sviluppiamo il denominatore:\nlog<sub>10</sub>(10 / 3) = log<sub>10</sub> 10 − log<sub>10</sub> 3 = 1 − b.\nPassaggio 3: Sostituendo log<sub>10</sub> 2 = a otteniamo a / (1 − b)."
    },
    {
        "id": "math-arch-88-log10-six-fifths",
        "title": "Expressing log₁₀(6/5) in Terms of log₁₀ 2 and log₁₀ 3",
        "q": "If a = log<sub>10</sub> 2 and b = log<sub>10</sub> 3, then log<sub>10</sub>(6 / 5) is equal to:",
        "options": [
            "2a + b − 1",
            "a + b − 1",
            "2a + b + 1",
            "(a + b) / (1 − a)",
            "1 − 2a − b"
        ],
        "ans": 0,
        "expEn": "Step 1: Rewrite 6 / 5 with denominator 10 so only factors 2, 3, and 10 appear:\n6 / 5 = 12 / 10 = (2<sup>2</sup> · 3) / 10.\nStep 2: Apply the product, power, and quotient rules of base-10 logarithms:\nlog<sub>10</sub>((2<sup>2</sup> · 3) / 10) = 2 log<sub>10</sub> 2 + log<sub>10</sub> 3 − log<sub>10</sub> 10.\nStep 3: Substitute a = log<sub>10</sub> 2, b = log<sub>10</sub> 3, and log<sub>10</sub> 10 = 1 to get 2a + b − 1.",
        "expRu": "Шаг 1: Представим дробь 6 / 5 со знаменателем 10, чтобы остались только множители 2, 3 и 10:\n6 / 5 = 12 / 10 = (2<sup>2</sup> · 3) / 10.\nШаг 2: Применим свойства логарифма произведения, степени и частного:\nlog<sub>10</sub>((2<sup>2</sup> · 3) / 10) = 2 log<sub>10</sub> 2 + log<sub>10</sub> 3 − log<sub>10</sub> 10.\nШаг 3: Подставляем a = log<sub>10</sub> 2, b = log<sub>10</sub> 3 и log<sub>10</sub> 10 = 1: получаем 2a + b − 1.",
        "expIt": "Passaggio 1: Riscriviamo 6 / 5 con denominatore 10 per usare solo i fattori 2, 3 e 10:\n6 / 5 = 12 / 10 = (2<sup>2</sup> · 3) / 10.\nPassaggio 2: Applichiamo le proprietà dei logaritmi:\nlog<sub>10</sub>((2<sup>2</sup> · 3) / 10) = 2 log<sub>10</sub> 2 + log<sub>10</sub> 3 − log<sub>10</sub> 10.\nPassaggio 3: Sostituendo a, b e log<sub>10</sub> 10 = 1 otteniamo 2a + b − 1."
    },
    {
        "id": "math-arch-89-log20-9-change-of-base",
        "title": "Evaluating log₂₀ 9 via Base-10 Decomposition",
        "q": "If log<sub>10</sub> 2 = a and log<sub>10</sub> 3 = b, then log<sub>20</sub> 9 is equal to:",
        "options": [
            "2b / (1 + a)",
            "b / (1 + a)",
            "2b / (1 − a)",
            "(1 + a) / (2b)",
            "2b / a"
        ],
        "ans": 0,
        "expEn": "Step 1: Convert log<sub>20</sub> 9 to base 10:\nlog<sub>20</sub> 9 = log<sub>10</sub> 9 / log<sub>10</sub> 20.\nStep 2: Simplify the numerator: log<sub>10</sub> 9 = log<sub>10</sub>(3<sup>2</sup>) = 2 log<sub>10</sub> 3 = 2b.\nStep 3: Simplify the denominator: log<sub>10</sub> 20 = log<sub>10</sub>(10 · 2) = log<sub>10</sub> 10 + log<sub>10</sub> 2 = 1 + a.\nStep 4: Combine both parts: 2b / (1 + a).",
        "expRu": "Шаг 1: Перейдём к основанию 10:\nlog<sub>20</sub> 9 = log<sub>10</sub> 9 / log<sub>10</sub> 20.\nШаг 2: Упростим числитель: log<sub>10</sub> 9 = log<sub>10</sub>(3<sup>2</sup>) = 2 log<sub>10</sub> 3 = 2b.\nШаг 3: Упростим знаменатель: log<sub>10</sub> 20 = log<sub>10</sub>(10 · 2) = log<sub>10</sub> 10 + log<sub>10</sub> 2 = 1 + a.\nШаг 4: Объединяем: 2b / (1 + a).",
        "expIt": "Passaggio 1: Passiamo alla base 10:\nlog<sub>20</sub> 9 = log<sub>10</sub> 9 / log<sub>10</sub> 20.\nPassaggio 2: Semplifichiamo il numeratore: log<sub>10</sub> 9 = log<sub>10</sub>(3<sup>2</sup>) = 2 log<sub>10</sub> 3 = 2b.\nPassaggio 3: Semplifichiamo il denominatore: log<sub>10</sub> 20 = log<sub>10</sub>(10 · 2) = 1 + a.\nPassaggio 4: Il risultato è 2b / (1 + a)."
    },
    {
        "id": "math-arch-90-domain-log3-x2-minus-121",
        "title": "Domain Check for log₃(x² − 121)",
        "q": "For the expression log<sub>3</sub>(x<sup>2</sup> − 121), which statement is false?",
        "options": [
            "It is defined when x = 12.",
            "It is defined when x = −12.",
            "It is defined when x = 11.",
            "It is not defined when x = 0.",
            "It is not defined when x = −5."
        ],
        "ans": 2,
        "expEn": "Step 1: A logarithm is defined only when its argument is STRICTLY positive: x<sup>2</sup> − 121 > 0, i.e., |x| > 11.\nStep 2: Test each statement:\n• A (x = 12): 144 − 121 = 23 > 0 -> defined (true).\n• B (x = −12): 144 − 121 = 23 > 0 -> defined (true).\n• C (x = 11): 11<sup>2</sup> − 121 = 0, and log<sub>3</sub> 0 is undefined -> FALSE statement!\n• D (x = 0): −121 < 0 -> not defined (true).\n• E (x = −5): 25 − 121 = −96 < 0 -> not defined (true).",
        "expRu": "Шаг 1: Логарифм определён только при строго положительном аргументе: x<sup>2</sup> − 121 > 0, то есть |x| > 11.\nШаг 2: Проверим каждый вариант:\n• A (x = 12): 144 − 121 = 23 > 0 — определён (истина).\n• B (x = −12): 144 − 121 = 23 > 0 — определён (истина).\n• C (x = 11): 11<sup>2</sup> − 121 = 0, а log<sub>3</sub> 0 не существует — утверждение ЛОЖНО!\n• D (x = 0): −121 < 0 — не определён (истина).\n• E (x = −5): 25 − 121 = −96 < 0 — не определён (истина).",
        "expIt": "Passaggio 1: Il logaritmo è definito solo per argomento strettamente positivo: x<sup>2</sup> − 121 > 0, cioè |x| > 11.\nPassaggio 2: Verifichiamo ogni opzione:\n• Per x = 12 e x = −12 si ha 144 − 121 = 23 > 0 (definito).\n• Per x = 11 si ha 11<sup>2</sup> − 121 = 0 e log<sub>3</sub> 0 non è definito -> affermazione FALSA!\n• Per x = 0 e x = −5 l'argomento è negativo, quindi non è definito (affermazioni vere)."
    },
    {
        "id": "math-arch-91-nested-log-absolute-value-roots",
        "title": "Counting Solutions of log₂(|log₂ x|) = 2",
        "q": "How many distinct real numbers x satisfy log<sub>2</sub>(|log<sub>2</sub> x|) = 2?",
        "options": [
            "Zero",
            "One",
            "Two",
            "Four",
            "Infinite"
        ],
        "ans": 2,
        "expEn": "Step 1: Rewrite the outer logarithm in exponential form:\n|log<sub>2</sub> x| = 2<sup>2</sup> = 4.\nStep 2: Split the absolute value into two equations:\n• log<sub>2</sub> x = 4 -> x<sub>1</sub> = 2<sup>4</sup> = 16.\n• log<sub>2</sub> x = −4 -> x<sub>2</sub> = 2<sup>−4</sup> = 1/16.\nStep 3: Both x<sub>1</sub> = 16 > 0 and x<sub>2</sub> = 1/16 > 0 satisfy the domain x > 0 and give |log<sub>2</sub> x| = 4 > 0. Thus there are Two distinct real solutions.",
        "expRu": "Шаг 1: Избавимся от внешнего логарифма по определению:\n|log<sub>2</sub> x| = 2<sup>2</sup> = 4.\nШаг 2: Раскроем модуль на два случая:\n• log<sub>2</sub> x = 4 -> x<sub>1</sub> = 2<sup>4</sup> = 16.\n• log<sub>2</sub> x = −4 -> x<sub>2</sub> = 2<sup>−4</sup> = 1/16.\nШаг 3: Оба числа положительны, входят в ОДЗ и различны — всего Two (два) решения.",
        "expIt": "Passaggio 1: Eliminiamo il logaritmo esterno per definizione:\n|log<sub>2</sub> x| = 2<sup>2</sup> = 4.\nPassaggio 2: Risolviamo i due casi del valore assoluto:\n• log<sub>2</sub> x = 4 -> x<sub>1</sub> = 2<sup>4</sup> = 16.\n• log<sub>2</sub> x = −4 -> x<sub>2</sub> = 2<sup>−4</sup> = 1/16.\nPassaggio 3: Entrambe le soluzioni sono positive e distinte: ci sono Two (due) soluzioni reali."
    },
    {
        "id": "math-arch-92-ordering-base-one-third-logs",
        "title": "Ordering Logarithms with Fractional Base 1/3",
        "q": "Let P = log<sub>1/3</sub> 8, Q = −1, and R = log<sub>1/3</sub> 2. Which chain gives the correct order?",
        "options": [
            "P < Q < R",
            "R < Q < P",
            "Q < P < R",
            "P < R < Q",
            "Q < R < P"
        ],
        "ans": 0,
        "expEn": "Step 1: Express Q = −1 as a logarithm with base 1/3:\nQ = −1 = log<sub>1/3</sub>((1/3)<sup>−1</sup>) = log<sub>1/3</sub> 3.\nStep 2: Since the base 1/3 satisfies 0 < 1/3 < 1, the function f(t) = log<sub>1/3</sub> t is STRICTLY DECREASING: larger arguments produce smaller logarithm values.\nStep 3: Order the arguments: 8 > 3 > 2. Reversing the inequalities for a decreasing base gives:\nlog<sub>1/3</sub> 8 < log<sub>1/3</sub> 3 < log<sub>1/3</sub> 2 -> P < Q < R.",
        "expRu": "Шаг 1: Запишем Q = −1 в виде логарифма с тем же основанием 1/3:\nQ = −1 = log<sub>1/3</sub>((1/3)<sup>−1</sup>) = log<sub>1/3</sub> 3.\nШаг 2: Так как основание 0 < 1/3 < 1, логарифмическая функция строго убывает: чем больше аргумент, тем меньше значение логарифма.\nШаг 3: Сравним аргументы: 8 > 3 > 2. При переходе к убывающему логарифму знаки разворачиваются:\nlog<sub>1/3</sub> 8 < log<sub>1/3</sub> 3 < log<sub>1/3</sub> 2 -> P < Q < R.",
        "expIt": "Passaggio 1: Esprimiamo Q = −1 come logaritmo in base 1/3:\nQ = −1 = log<sub>1/3</sub>((1/3)<sup>−1</sup>) = log<sub>1/3</sub> 3.\nPassaggio 2: Poiché la base 1/3 è compresa tra 0 e 1, la funzione log<sub>1/3</sub> t è strettamente decrescente.\nPassaggio 3: Dato che 8 > 3 > 2, invertendo il verso delle disuguaglianze otteniamo P < Q < R."
    },
    {
        "id": "math-arch-93-exponential-equation-4y-one-eighth",
        "title": "Solving 4ʸ = 1/8 via Common Base 2",
        "q": "A real number y satisfies 4<sup>y</sup> = 1 / 8. What is the value of y?",
        "options": [
            "−3/2",
            "−3",
            "3/2",
            "−2/3",
            "3"
        ],
        "ans": 0,
        "expEn": "Step 1: Rewrite both sides as powers of 2:\n4<sup>y</sup> = (2<sup>2</sup>)<sup>y</sup> = 2<sup>2y</sup>, and 1 / 8 = 1 / 2<sup>3</sup> = 2<sup>−3</sup>.\nStep 2: Equate the exponents:\n2y = −3 -> y = −3/2.",
        "expRu": "Шаг 1: Приведём обе части к основанию 2:\n4<sup>y</sup> = (2<sup>2</sup>)<sup>y</sup> = 2<sup>2y</sup>, а 1 / 8 = 1 / 2<sup>3</sup> = 2<sup>−3</sup>.\nШаг 2: Приравняем показатели степени:\n2y = −3 -> y = −3/2.",
        "expIt": "Passaggio 1: Portiamo entrambi i membri in base 2:\n4<sup>y</sup> = (2<sup>2</sup>)<sup>y</sup> = 2<sup>2y</sup> e 1 / 8 = 2<sup>−3</sup>.\nPassaggio 2: Uguagliamo gli esponenti:\n2y = −3 -> y = −3/2."
    },
    {
        "id": "math-arch-94-reciprocal-log-base-swap",
        "title": "Reciprocal Logarithm Identity (log₃ 2)",
        "q": "Let x = log<sub>2</sub> 3. Which expression is equal to log<sub>3</sub> 2?",
        "options": [
            "x",
            "1 / x",
            "2 / x",
            "x / 2",
            "x<sup>2</sup>"
        ],
        "ans": 1,
        "expEn": "Step 1: By the change-of-base identity when swapping base and argument:\nlog<sub>3</sub> 2 = 1 / log<sub>2</sub> 3.\nStep 2: Substitute x = log<sub>2</sub> 3 to get 1 / x.",
        "expRu": "Шаг 1: По формуле замены основания при перестановке основания и аргумента:\nlog<sub>3</sub> 2 = 1 / log<sub>2</sub> 3.\nШаг 2: Подставляем x = log<sub>2</sub> 3 и получаем 1 / x.",
        "expIt": "Passaggio 1: Per la proprietà del cambiamento di base scambiando base e argomento:\nlog<sub>3</sub> 2 = 1 / log<sub>2</sub> 3.\nPassaggio 2: Sostituendo x = log<sub>2</sub> 3 otteniamo 1 / x."
    },
    {
        "id": "math-arch-95-log-base-power-change-log8-a",
        "title": "Changing Base from 2 to 8 (log₈ a)",
        "q": "Let a > 0, a ≠ 1, and x = log<sub>2</sub> a. Which expression is equal to log<sub>8</sub> a?",
        "options": [
            "3x",
            "x / 3",
            "3 / x",
            "x<sup>3</sup>",
            "x / 9"
        ],
        "ans": 1,
        "expEn": "Step 1: Write the base 8 as 2<sup>3</sup> and use log<sub>b<sup>k</sup></sub> a = (1 / k) log<sub>b</sub> a:\nlog<sub>8</sub> a = log<sub>2<sup>3</sup></sub> a = (1 / 3) log<sub>2</sub> a.\nStep 2: Substitute x = log<sub>2</sub> a to obtain x / 3.",
        "expRu": "Шаг 1: Представим основание 8 как 2<sup>3</sup> и вынесем показатель основания в знаменатель:\nlog<sub>8</sub> a = log<sub>2<sup>3</sup></sub> a = (1 / 3) log<sub>2</sub> a.\nШаг 2: Подставляем x = log<sub>2</sub> a и получаем x / 3.",
        "expIt": "Passaggio 1: Scriviamo 8 = 2<sup>3</sup> e applichiamo la regola log<sub>b<sup>k</sup></sub> a = (1 / k) log<sub>b</sub> a:\nlog<sub>8</sub> a = log<sub>2<sup>3</sup></sub> a = (1 / 3) log<sub>2</sub> a.\nPassaggio 2: Sostituendo x = log<sub>2</sub> a otteniamo x / 3."
    },
    {
        "id": "math-arch-96-log2-9-from-log3-2",
        "title": "Evaluating log₂ 9 from x = log₃ 2",
        "q": "Let x = log<sub>3</sub> 2. Which expression is equal to log<sub>2</sub> 9?",
        "options": [
            "2x",
            "x / 2",
            "1 / (2x)",
            "2 / x",
            "x<sup>2</sup>"
        ],
        "ans": 3,
        "expEn": "Step 1: Rewrite 9 as 3<sup>2</sup> and pull out the exponent:\nlog<sub>2</sub> 9 = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3.\nStep 2: Replace log<sub>2</sub> 3 with 1 / log<sub>3</sub> 2 = 1 / x.\nStep 3: Multiply by 2: 2 · (1 / x) = 2 / x.",
        "expRu": "Шаг 1: Запишем 9 как 3<sup>2</sup> и вынесем степень:\nlog<sub>2</sub> 9 = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3.\nШаг 2: Заменим log<sub>2</sub> 3 на 1 / log<sub>3</sub> 2 = 1 / x.\nШаг 3: Умножим на 2 и получим 2 / x.",
        "expIt": "Passaggio 1: Scriviamo 9 = 3<sup>2</sup> e portiamo fuori l'esponente:\nlog<sub>2</sub> 9 = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3.\nPassaggio 2: Sostituiamo log<sub>2</sub> 3 = 1 / log<sub>3</sub> 2 = 1 / x.\nPassaggio 3: Otteniamo 2 / x."
    },
    {
        "id": "math-arch-97-log3-two-thirds-in-terms-of-x",
        "title": "Evaluating log₃(2/3) in Terms of x = log₂ 3",
        "q": "Let x = log<sub>2</sub> 3. Evaluate log<sub>3</sub>(2 / 3) in terms of x.",
        "options": [
            "(1 + x) / x",
            "1 − x",
            "(x − 1) / x",
            "(1 − x) / x",
            "x / (1 − x)"
        ],
        "ans": 3,
        "expEn": "Step 1: Split the logarithm of a quotient:\nlog<sub>3</sub>(2 / 3) = log<sub>3</sub> 2 − log<sub>3</sub> 3 = log<sub>3</sub> 2 − 1.\nStep 2: Substitute log<sub>3</sub> 2 = 1 / log<sub>2</sub> 3 = 1 / x:\n1 / x − 1 = (1 − x) / x.",
        "expRu": "Шаг 1: Разложим логарифм частного:\nlog<sub>3</sub>(2 / 3) = log<sub>3</sub> 2 − log<sub>3</sub> 3 = log<sub>3</sub> 2 − 1.\nШаг 2: Подставим log<sub>3</sub> 2 = 1 / log<sub>2</sub> 3 = 1 / x:\n1 / x − 1 = (1 − x) / x.",
        "expIt": "Passaggio 1: Scomponiamo il logaritmo del quoziente:\nlog<sub>3</sub>(2 / 3) = log<sub>3</sub> 2 − log<sub>3</sub> 3 = log<sub>3</sub> 2 − 1.\nPassaggio 2: Sostituiamo log<sub>3</sub> 2 = 1 / x:\n1 / x − 1 = (1 − x) / x."
    },
    {
        "id": "math-arch-98-log8-9-power-ratio",
        "title": "Evaluating log₈ 9 from x = log₂ 3",
        "q": "Let x = log<sub>2</sub> 3. Which expression is equal to log<sub>8</sub> 9?",
        "options": [
            "2x / 3",
            "3x / 2",
            "2 / (3x)",
            "6x",
            "x / 6"
        ],
        "ans": 0,
        "expEn": "Step 1: Express both base and argument as powers: 8 = 2<sup>3</sup> and 9 = 3<sup>2</sup>.\nStep 2: Apply log<sub>b<sup>m</sup></sub>(a<sup>n</sup>) = (n / m) log<sub>b</sub> a:\nlog<sub>8</sub> 9 = log<sub>2<sup>3</sup></sub>(3<sup>2</sup>) = (2 / 3) log<sub>2</sub> 3.\nStep 3: Substitute x = log<sub>2</sub> 3 to get 2x / 3.",
        "expRu": "Шаг 1: Представим основание и аргумент в виде степеней: 8 = 2<sup>3</sup> и 9 = 3<sup>2</sup>.\nШаг 2: Применим формулу log<sub>b<sup>m</sup></sub>(a<sup>n</sup>) = (n / m) log<sub>b</sub> a:\nlog<sub>8</sub> 9 = log<sub>2<sup>3</sup></sub>(3<sup>2</sup>) = (2 / 3) log<sub>2</sub> 3.\nШаг 3: Подставляем x = log<sub>2</sub> 3 и получаем 2x / 3.",
        "expIt": "Passaggio 1: Scriviamo 8 = 2<sup>3</sup> e 9 = 3<sup>2</sup>.\nPassaggio 2: Applichiamo la formula log<sub>b<sup>m</sup></sub>(a<sup>n</sup>) = (n / m) log<sub>b</sub> a:\nlog<sub>8</sub> 9 = (2 / 3) log<sub>2</sub> 3.\nPassaggio 3: Sostituendo x = log<sub>2</sub> 3 otteniamo 2x / 3."
    },
    {
        "id": "math-arch-99-log3-equation-for-k",
        "title": "Solving log₃(2ᵏ · 9) = 4 in Terms of x = log₂ 3",
        "q": "Let x = log<sub>2</sub> 3. For which proposed value of k is the equation log<sub>3</sub>(2<sup>k</sup> · 9) = 4 true?",
        "options": [
            "x / 2",
            "2 / x",
            "2x",
            "x<sup>2</sup>",
            "4x"
        ],
        "ans": 2,
        "expEn": "Step 1: Convert the logarithmic equation to exponential form:\n2<sup>k</sup> · 9 = 3<sup>4</sup> = 81.\nStep 2: Divide both sides by 9:\n2<sup>k</sup> = 81 / 9 = 9 = 3<sup>2</sup>.\nStep 3: Take log<sub>2</sub> of both sides:\nk = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3 = 2x.",
        "expRu": "Шаг 1: Переведём логарифмическое уравнение в показательное:\n2<sup>k</sup> · 9 = 3<sup>4</sup> = 81.\nШаг 2: Разделим обе части на 9:\n2<sup>k</sup> = 81 / 9 = 9 = 3<sup>2</sup>.\nШаг 3: Прологарифмируем по основанию 2:\nk = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3 = 2x.",
        "expIt": "Passaggio 1: Passiamo alla forma esponenziale:\n2<sup>k</sup> · 9 = 3<sup>4</sup> = 81.\nPassaggio 2: Dividiamo entrambi i membri per 9:\n2<sup>k</sup> = 81 / 9 = 9 = 3<sup>2</sup>.\nPassaggio 3: Applichiamo log<sub>2</sub>: k = log<sub>2</sub>(3<sup>2</sup>) = 2 log<sub>2</sub> 3 = 2x."
    },
    {
        "id": "math-arch-100-evaluate-log5-625",
        "title": "Evaluating log₅ 625",
        "q": "What is the value of log<sub>5</sub> 625?",
        "options": [
            "4",
            "−4",
            "5",
            "25",
            "625"
        ],
        "ans": 0,
        "expEn": "Step 1: Express 625 as a power of 5: 5<sup>1</sup> = 5, 5<sup>2</sup> = 25, 5<sup>3</sup> = 125, 5<sup>4</sup> = 625.\nStep 2: By definition of logarithm, log<sub>5</sub>(5<sup>4</sup>) = 4.",
        "expRu": "Шаг 1: Разложим 625 по степеням 5: 5<sup>1</sup> = 5, 5<sup>2</sup> = 25, 5<sup>3</sup> = 125, 5<sup>4</sup> = 625.\nШаг 2: По определению логарифма log<sub>5</sub>(5<sup>4</sup>) = 4.",
        "expIt": "Passaggio 1: Scriviamo 625 come potenza di 5: 625 = 5<sup>4</sup>.\nPassaggio 2: Per definizione di logaritmo, log<sub>5</sub>(5<sup>4</sup>) = 4."
    },
    {
        "id": "math-arch-101-ordering-base4-fraction-logs",
        "title": "Ordering Base-4 Logarithms of Fractions",
        "q": "Let P = log<sub>4</sub>(3 / 8), Q = log<sub>4</sub>(1 / 2), and R = log<sub>4</sub>(5 / 8). Which chain gives the correct order of these three quantities?",
        "options": [
            "P < R < Q",
            "Q < P < R",
            "R < Q < P",
            "P < Q < R",
            "Q < R < P"
        ],
        "ans": 3,
        "expEn": "Step 1: Compare the three arguments using a common denominator of 8:\n3 / 8 < 4 / 8 (= 1 / 2) < 5 / 8.\nStep 2: Since the base 4 > 1, the function f(t) = log<sub>4</sub> t is STRICTLY INCREASING, so the inequality order is preserved:\nlog<sub>4</sub>(3 / 8) < log<sub>4</sub>(1 / 2) < log<sub>4</sub>(5 / 8) -> P < Q < R.",
        "expRu": "Шаг 1: Приведём аргументы к общему знаменателю 8:\n3 / 8 < 4 / 8 (= 1 / 2) < 5 / 8.\nШаг 2: Так как основание 4 > 1, логарифм строго возрастает и сохраняет знак неравенства:\nlog<sub>4</sub>(3 / 8) < log<sub>4</sub>(1 / 2) < log<sub>4</sub>(5 / 8) -> P < Q < R.",
        "expIt": "Passaggio 1: Portiamo gli argomenti allo stesso denominatore 8:\n3 / 8 < 4 / 8 (= 1 / 2) < 5 / 8.\nPassaggio 2: Poiché la base 4 > 1, la funzione log<sub>4</sub> t è strettamente crescente e mantiene il verso: P < Q < R."
    },
    {
        "id": "math-arch-102-runner-average-speed-kmh",
        "title": "Unit Conversion: Average Speed from m/s to km/h",
        "q": "A runner completes 525 m in 35 seconds. What is the runner's average speed in km/h?",
        "options": [
            "0.015 km/h",
            "0.54 km/h",
            "5.4 km/h",
            "54 km/h",
            "900 km/h"
        ],
        "ans": 3,
        "expEn": "Step 1: Calculate the speed in metres per second:\nv = 525 m / 35 s = 15 m/s.\nStep 2: Convert m/s to km/h by multiplying by 3.6 (since 1 km = 1000 m and 1 h = 3600 s):\n15 × 3.6 = 54 km/h.",
        "expRu": "Шаг 1: Найдём скорость в метрах в секунду:\nv = 525 м / 35 с = 15 м/с.\nШаг 2: Переведём м/с в км/ч, умножив на 3,6 (так как 3600 с / 1000 м = 3,6):\n15 × 3,6 = 54 км/ч.",
        "expIt": "Passaggio 1: Calcoliamo la velocità in m/s:\nv = 525 m / 35 s = 15 m/s.\nPassaggio 2: Convertiamo in km/h moltiplicando per 3,6:\n15 × 3,6 = 54 km/h."
    },
    {
        "id": "math-arch-103-train-distance-kmh-to-meters",
        "title": "Distance Traveled at Constant Speed (km/h to m)",
        "q": "A train travels at a constant speed of 126 km/h. How far does it travel in 18 seconds?",
        "options": [
            "0.63 m",
            "63 m",
            "630 m",
            "2268 m",
            "37800 m"
        ],
        "ans": 2,
        "expEn": "Step 1: Convert speed from km/h to m/s by dividing by 3.6:\nv = 126 / 3.6 = 35 m/s.\nStep 2: Multiply speed by time (18 s):\nd = 35 m/s × 18 s = 630 m.",
        "expRu": "Шаг 1: Переведём скорость из км/ч в м/с, разделив на 3,6:\nv = 126 / 3,6 = 35 м/с.\nШаг 2: Найдём пройденный путь за 18 секунд:\ns = 35 × 18 = 630 м.",
        "expIt": "Passaggio 1: Convertiamo la velocità da km/h a m/s dividendo per 3,6:\nv = 126 / 3,6 = 35 m/s.\nPassaggio 2: Calcoliamo la distanza percorsa in 18 secondi:\nd = 35 × 18 = 630 m."
    },
    {
        "id": "math-arch-104-tank-volume-cubic-meters-to-litres",
        "title": "Flow Rate & Volume Conversion (m³ to Litres)",
        "q": "A tank is filled at a constant rate of 0.025 m<sup>3</sup> per minute for 4 minutes. What volume is added, in litres?",
        "options": [
            "0.1 litres",
            "1 litre",
            "10 litres",
            "100 litres",
            "6000 litres"
        ],
        "ans": 3,
        "expEn": "Step 1: Calculate the volume added in cubic metres:\nV = 0.025 m<sup>3</sup>/min × 4 min = 0.1 m<sup>3</sup>.\nStep 2: Convert cubic metres to litres using 1 m<sup>3</sup> = 1000 litres:\n0.1 × 1000 = 100 litres.",
        "expRu": "Шаг 1: Найдём добавленный объём в кубических метрах:\nV = 0,025 м<sup>3</sup>/мин × 4 мин = 0,1 м<sup>3</sup>.\nШаг 2: Переведём в литры (1 м<sup>3</sup> = 1000 литров):\n0,1 × 1000 = 100 литров.",
        "expIt": "Passaggio 1: Calcoliamo il volume aggiunto in metri cubi:\nV = 0,025 m<sup>3</sup>/min × 4 min = 0,1 m<sup>3</sup>.\nPassaggio 2: Convertiamo in litri (1 m<sup>3</sup> = 1000 litri):\n0,1 × 1000 = 100 litri."
    },
    {
        "id": "math-arch-105-pipe-flow-litres-per-second-to-m3",
        "title": "Flow Rate Conversion (Litres/sec to m³ in 1 Hour)",
        "q": "A pipe delivers 3.5 litres per second at a constant rate for 1 hour. Which of the following values is the volume delivered?",
        "options": [
            "0.0126 m<sup>3</sup>",
            "0.21 m<sup>3</sup>",
            "12.6 m<sup>3</sup>",
            "126 m<sup>3</sup>",
            "12600 m<sup>3</sup>"
        ],
        "ans": 2,
        "expEn": "Step 1: Convert 1 hour into seconds: 1 hour = 3600 seconds.\nStep 2: Compute total volume in litres:\nV = 3.5 L/s × 3600 s = 12,600 litres.\nStep 3: Convert litres to cubic metres (1000 L = 1 m<sup>3</sup>):\n12,600 / 1000 = 12.6 m<sup>3</sup>.",
        "expRu": "Шаг 1: Переведём 1 час в секунды: 1 час = 3600 секунд.\nШаг 2: Найдём общий объём в литрах:\nV = 3,5 л/с × 3600 с = 12 600 литров.\nШаг 3: Переведём литры в кубические метры (1 м<sup>3</sup> = 1000 л):\n12 600 / 1000 = 12,6 м<sup>3</sup>.",
        "expIt": "Passaggio 1: Convertiamo 1 ora in secondi: 1 ora = 3600 secondi.\nPassaggio 2: Calcoliamo il volume totale in litri:\nV = 3,5 L/s × 3600 s = 12.600 litri.\nPassaggio 3: Convertiamo in metri cubi (1000 L = 1 m<sup>3</sup>):\n12.600 / 1000 = 12,6 m<sup>3</sup>."
    },
    {
        "id": "math-arch-106-similar-rectangles-perimeter",
        "title": "Perimeter of Similar Rectangles",
        "q": "Two rectangles are similar. The smaller rectangle has side lengths 3 cm and 4 cm. In the larger rectangle, the side corresponding to the 3 cm side is 5 cm. Which of the following is the perimeter of the larger rectangle?",
        "options": [
            "14 cm",
            "18 cm",
            "35/3 cm",
            "70/3 cm",
            "140/3 cm"
        ],
        "ans": 3,
        "expEn": "Step 1: Find the similarity scale factor from the smaller rectangle to the larger one:\nk = 5 / 3.\nStep 2: Compute the perimeter of the smaller rectangle:\nP<sub>small</sub> = 2(3 + 4) = 14 cm.\nStep 3: Scale the perimeter by k:\nP<sub>large</sub> = 14 × (5 / 3) = 70/3 cm.",
        "expRu": "Шаг 1: Найдём коэффициент подобия:\nk = 5 / 3.\nШаг 2: Вычислим периметр меньшего прямоугольника:\nP<sub>мал</sub> = 2 · (3 + 4) = 14 см.\nШаг 3: Умножим периметр на коэффициент подобия k:\nP<sub>бол</sub> = 14 × (5 / 3) = 70/3 см.",
        "expIt": "Passaggio 1: Troviamo il rapporto di similitudine:\nk = 5 / 3.\nPassaggio 2: Calcoliamo il perimetro del rettangolo minore:\nP<sub>piccolo</sub> = 2(3 + 4) = 14 cm.\nPassaggio 3: Moltiplichiamo per k:\nP<sub>grande</sub> = 14 × (5 / 3) = 70/3 cm."
    },
    {
        "id": "math-arch-107-ribbon-ratio-difference",
        "title": "Finding Total Length from Part Ratio and Difference",
        "q": "A ribbon is divided into a red part and a blue part in the ratio 3 : 5. The blue part is 8 cm longer than the red part. What is the total length of the ribbon?",
        "options": [
            "16 cm",
            "24 cm",
            "32 cm",
            "40 cm",
            "64 cm"
        ],
        "ans": 2,
        "expEn": "Step 1: Let one ratio unit be x cm, so the red part is 3x and the blue part is 5x.\nStep 2: Use the difference between the parts:\n5x − 3x = 8 -> 2x = 8 -> x = 4 cm.\nStep 3: Find the total length:\n3x + 5x = 8x = 8 × 4 = 32 cm.",
        "expRu": "Шаг 1: Пусть одна часть равна x см. Тогда красная часть равна 3x, а синяя — 5x.\nШаг 2: По условию разница длин равна 8 см:\n5x − 3x = 8 -> 2x = 8 -> x = 4 см.\nШаг 3: Общая длина ленты равна 3x + 5x = 8x = 8 × 4 = 32 см.",
        "expIt": "Passaggio 1: Indichiamo con x cm un'unità di rapporto: parte rossa = 3x, parte blu = 5x.\nPassaggio 2: Sfruttiamo la differenza:\n5x − 3x = 8 -> 2x = 8 -> x = 4 cm.\nPassaggio 3: La lunghezza totale è 3x + 5x = 8x = 8 × 4 = 32 cm."
    },
    {
        "id": "math-arch-108-sum-ratio-a-plus-b-to-b",
        "title": "Extracting a : b from (a + b) : b = 5 : 2",
        "q": "Let a and b be positive real numbers such that (a + b) : b = 5 : 2. Then a : b is equal to:",
        "options": [
            "5 : 2",
            "2 : 5",
            "3 : 2",
            "5 : 3",
            "2 : 3"
        ],
        "ans": 2,
        "expEn": "Step 1: Write the proportion as a fraction and split the numerator:\n(a + b) / b = 5 / 2 -> a / b + 1 = 5 / 2.\nStep 2: Subtract 1 from both sides:\na / b = 5 / 2 − 1 = 3 / 2 -> a : b = 3 : 2.",
        "expRu": "Шаг 1: Запишем пропорцию в виде дроби и разделим числитель почленно на b:\n(a + b) / b = 5 / 2 -> a / b + 1 = 5 / 2.\nШаг 2: Вычтем 1 из обеих частей:\na / b = 5 / 2 − 1 = 3 / 2 -> a : b = 3 : 2.",
        "expIt": "Passaggio 1: Scriviamo la proporzione in frazione e spezziamo il numeratore:\n(a + b) / b = 5 / 2 -> a / b + 1 = 5 / 2.\nPassaggio 2: Sottraiamo 1 da entrambi i membri:\na / b = 5 / 2 − 1 = 3 / 2 -> a : b = 3 : 2."
    },
    {
        "id": "math-arch-109-syrup-water-mixture-ratio",
        "title": "Mixture Proportion (Syrup to Water 3 : 4)",
        "q": "A drink is mixed with syrup and water in the ratio 3 : 4. If the drink contains 6 litres of water, how many litres of syrup does it contain?",
        "options": [
            "3/2 L",
            "18/7 L",
            "9/2 L",
            "6 L",
            "8 L"
        ],
        "ans": 2,
        "expEn": "Step 1: Set up the ratio syrup : water = 3 : 4.\nStep 2: Substitute 6 litres for the water amount:\nx / 6 = 3 / 4 -> x = (3 × 6) / 4 = 18 / 4 = 9/2 L.",
        "expRu": "Шаг 1: Составим пропорцию сироп : вода = 3 : 4.\nШаг 2: Подставим 6 литров воды:\nx / 6 = 3 / 4 -> x = (3 × 6) / 4 = 18 / 4 = 9/2 л.",
        "expIt": "Passaggio 1: Impostiamo la proporzione sciroppo : acqua = 3 : 4.\nPassaggio 2: Sostituiamo 6 litri d'acqua:\nx / 6 = 3 / 4 -> x = (3 × 6) / 4 = 18 / 4 = 9/2 L."
    },
    {
        "id": "math-arch-110-juice-packs-10-litres-comparison",
        "title": "Unit Price Comparison for 10 Litres of Juice",
        "q": "Pack A contains 2.5 litres of juice for €5. Pack B contains 4 litres for €7.20. Which proposed statement is correct?",
        "options": [
            "Pack A costs €0.20 less per litre than Pack B.",
            "For 10 litres, Pack B would cost €2 less than Pack A.",
            "Pack B is €2 cheaper overall than Pack A.",
            "Pack A costs 10% less per litre than Pack B.",
            "The two packs cost the same per litre."
        ],
        "ans": 1,
        "expEn": "Step 1: Compute the unit price per litre for each pack:\n• Pack A: €5 / 2.5 L = €2.00 per litre.\n• Pack B: €7.20 / 4 L = €1.80 per litre.\nStep 2: Compare the total cost for 10 litres:\n• Pack A rate: 10 × €2.00 = €20.00.\n• Pack B rate: 10 × €1.80 = €18.00.\nStep 3: Difference = €20.00 − €18.00 = €2.00, so for 10 litres Pack B costs €2 less than Pack A.",
        "expRu": "Шаг 1: Найдём цену за 1 литр для каждой упаковки:\n• Упаковка A: €5 / 2,5 л = €2,00 за литр.\n• Упаковка B: €7,20 / 4 л = €1,80 за литр.\nШаг 2: Посчитаем стоимость 10 литров:\n• По цене A: 10 × €2,00 = €20,00.\n• По цене B: 10 × €1,80 = €18,00.\nШаг 3: Разница равна €20,00 − €18,00 = €2,00 (упаковка B дешевле на €2).",
        "expIt": "Passaggio 1: Calcoliamo il prezzo al litro:\n• Confezione A: €5 / 2,5 L = €2,00 al litro.\n• Confezione B: €7,20 / 4 L = €1,80 al litro.\nPassaggio 2: Confrontiamo il costo per 10 litri:\n• Confezione A: 10 × €2,00 = €20,00; Confezione B: 10 × €1,80 = €18,00.\nPassaggio 3: Per 10 litri la confezione B costa €2 in meno rispetto alla A."
    },
    {
        "id": "math-arch-111-juice-packs-percentage-cheaper-per-litre",
        "title": "Percentage Difference in Unit Price per Litre",
        "q": "Pack A contains 4 litres of juice for €8. Pack B contains 6 litres for €10.80. Which proposed statement is correct?",
        "options": [
            "Pack A is €2.20 cheaper overall than Pack B.",
            "Pack B costs 10% less per litre than Pack A.",
            "Pack B costs 11% less per litre than Pack A.",
            "Pack A costs 10% more per litre than Pack B.",
            "The two packs cost the same per litre."
        ],
        "ans": 1,
        "expEn": "Step 1: Find the unit price per litre:\n• Pack A: €8 / 4 L = €2.00 per litre.\n• Pack B: €10.80 / 6 L = €1.80 per litre.\nStep 2: Calculate the percentage by which Pack B is cheaper per litre relative to Pack A:\n((2.00 − 1.80) / 2.00) × 100% = (0.20 / 2.00) × 100% = 10%.\n(Note: Pack A is 0.20 / 1.80 = 11.1% more expensive than B, not 10%!)",
        "expRu": "Шаг 1: Найдём цену за 1 литр:\n• Упаковка A: €8 / 4 л = €2,00 за литр.\n• Упаковка B: €10,80 / 6 л = €1,80 за литр.\nШаг 2: Посчитаем, на сколько процентов B дешевле A за литр (база сравнения — упаковка A):\n((2,00 − 1,80) / 2,00) × 100% = (0,20 / 2,00) × 100% = 10%.",
        "expIt": "Passaggio 1: Calcoliamo il costo al litro:\n• Confezione A: €8 / 4 L = €2,00/L.\n• Confezione B: €10,80 / 6 L = €1,80/L.\nPassaggio 2: Calcoliamo di quanto B costa meno al litro rispetto ad A:\n((2,00 − 1,80) / 2,00) × 100% = (0,20 / 2,00) × 100% = 10%."
    },
    {
        "id": "math-arch-112-juice-750ml-vs-2l-unit-price",
        "title": "Unit Price Comparison with Mixed Volume Units (mL vs L)",
        "q": "Pack A contains 750 mL of juice for €1.50. Pack B contains 2 litres for €3.60. Which proposed statement is correct?",
        "options": [
            "Pack A is €1.50 cheaper overall than Pack B.",
            "Pack A costs €0.20 less per litre than Pack B.",
            "Pack B costs €0.20 less per litre than Pack A.",
            "Pack A costs €1.50 per litre, while Pack B costs €1.80 per litre.",
            "The two packs cost the same per litre."
        ],
        "ans": 2,
        "expEn": "Step 1: Convert 750 mL to litres (0.75 L) and find the price per litre:\n• Pack A: €1.50 / 0.75 L = €2.00 per litre.\n• Pack B: €3.60 / 2 L = €1.80 per litre.\nStep 2: Subtract: €2.00 − €1.80 = €0.20, so Pack B costs €0.20 less per litre than Pack A.",
        "expRu": "Шаг 1: Переведём 750 мл в литры (0,75 л) и найдём цену за 1 литр:\n• Упаковка A: €1,50 / 0,75 л = €2,00 за литр.\n• Упаковка B: €3,60 / 2 л = €1,80 за литр.\nШаг 2: Разница равна €2,00 − €1,80 = €0,20, то есть упаковка B дешевле на €0,20 за литр.",
        "expIt": "Passaggio 1: Convertiamo 750 mL in litri (0,75 L) e calcoliamo il prezzo al litro:\n• Confezione A: €1,50 / 0,75 L = €2,00/L.\n• Confezione B: €3,60 / 2 L = €1,80/L.\nPassaggio 2: La differenza è €2,00 − €1,80 = €0,20: la confezione B costa €0,20 in meno al litro."
    },
    {
        "id": "math-arch-113-coffee-brands-price-per-100g",
        "title": "Comparing Unit Price per 100 g of Coffee",
        "q": "Brand A sells 400 g of coffee for €6.40. Brand B sells 750 g for €11.25. Which proposed statement is correct?",
        "options": [
            "Brand A costs €0.10 less per 100 g than Brand B.",
            "Brand B costs 6 2/3% less per 100 g than Brand A.",
            "Brand B costs €0.25 less overall than Brand A.",
            "Brand B costs €0.10 less per 100 g than Brand A.",
            "The two brands cost the same per 100 g."
        ],
        "ans": 3,
        "expEn": "Step 1: Compute the price per 100 g for each brand:\n• Brand A: €6.40 / 4 = €1.60 per 100 g.\n• Brand B: €11.25 / 7.5 = €1.50 per 100 g.\nStep 2: Compare: €1.60 − €1.50 = €0.10, so Brand B costs €0.10 less per 100 g than Brand A. (In percentage terms, 0.10 / 1.60 = 6.25% = 6 1/4%, not 6 2/3%.)",
        "expRu": "Шаг 1: Найдём цену за 100 г для каждого бренда:\n• Бренд A: €6,40 / 4 = €1,60 за 100 г.\n• Бренд B: €11,25 / 7,5 = €1,50 за 100 г.\nШаг 2: Разница составляет €1,60 − €1,50 = €0,10, значит бренд B дешевле на €0,10 за каждые 100 г.",
        "expIt": "Passaggio 1: Calcoliamo il prezzo per 100 g:\n• Marca A: €6,40 / 4 = €1,60 per 100 g.\n• Marca B: €11,25 / 7,5 = €1,50 per 100 g.\nPassaggio 2: La marca B costa €1,60 − €1,50 = €0,10 in meno ogni 100 g rispetto alla marca A."
    },
    {
        "id": "math-arch-114-event-sessions-submitted-forms-share",
        "title": "Share of Total Submissions from Second Session",
        "q": "At an event, 200 people attend the first session and 300 attend the second. In the first session, 30% submit a form; in the second, 40% submit it. What percentage of all submitted forms come from the second session?",
        "options": [
            "66 2/3%",
            "35%",
            "40%",
            "60%",
            "70%"
        ],
        "ans": 0,
        "expEn": "Step 1: Calculate the number of submitted forms in each session:\n• First session: 30% of 200 = 0.30 × 200 = 60 forms.\n• Second session: 40% of 300 = 0.40 × 300 = 120 forms.\nStep 2: Total submitted forms = 60 + 120 = 180 forms.\nStep 3: Percentage from the second session = (120 / 180) × 100% = (2 / 3) × 100% = 66 2/3%.",
        "expRu": "Шаг 1: Найдём число заполненных форм на каждой сессии:\n• Первая сессия: 30% от 200 = 60 форм.\n• Вторая сессия: 40% от 300 = 120 форм.\nШаг 2: Всего подано 60 + 120 = 180 форм.\nШаг 3: Доля второй сессии от общего числа форм: (120 / 180) × 100% = 2/3 × 100% = 66 2/3%.",
        "expIt": "Passaggio 1: Calcoliamo i moduli inviati in ciascuna sessione:\n• Prima sessione: 30% di 200 = 60 moduli; Seconda sessione: 40% di 300 = 120 moduli.\nPassaggio 2: Totale moduli inviati = 60 + 120 = 180.\nPassaggio 3: La percentuale proveniente dalla seconda sessione è (120 / 180) × 100% = 66 2/3%."
    },
    {
        "id": "math-arch-115-service-users-percentage-greater-group-b",
        "title": "Percentage Increase Between Two Group User Counts",
        "q": "Group A contains 200 people, and 15% of them use a service. Group B contains 300 people, and 30% of them use the service. By what percentage is the number of users in Group B greater than the number in Group A?",
        "options": [
            "15%",
            "30%",
            "50%",
            "200%",
            "300%"
        ],
        "ans": 3,
        "expEn": "Step 1: Compute the number of users in each group:\n• Group A: 15% of 200 = 0.15 × 200 = 30 users.\n• Group B: 30% of 300 = 0.30 × 300 = 90 users.\nStep 2: Find the percentage by which Group B exceeds Group A (dividing the difference by Group A's count):\n((90 − 30) / 30) × 100% = (60 / 30) × 100% = 200%.",
        "expRu": "Шаг 1: Найдём число пользователей в каждой группе:\n• Группа A: 15% от 200 = 30 человек.\n• Группа B: 30% от 300 = 90 человек.\nШаг 2: Найдём, на сколько процентов 90 больше, чем 30 (делим разницу на число пользователей в группе A):\n((90 − 30) / 30) × 100% = (60 / 30) × 100% = 200%.",
        "expIt": "Passaggio 1: Calcoliamo il numero di utenti in ciascun gruppo:\n• Gruppo A: 15% di 200 = 30 utenti; Gruppo B: 30% di 300 = 90 utenti.\nPassaggio 2: L'incremento percentuale rispetto al Gruppo A è:\n((90 − 30) / 30) × 100% = (60 / 30) × 100% = 200%."
    },
    {
        "id": "math-arch-116-audience-balcony-sequential-percentages",
        "title": "Sequential Complement Percentages in an Audience",
        "q": "In a 300-person audience, 40% sit in the balcony. Of the people who do not sit in the balcony, 30% leave before the end. What percentage of the whole audience neither sits in the balcony nor leaves before the end?",
        "options": [
            "30%",
            "40%",
            "42%",
            "60%",
            "70%"
        ],
        "ans": 2,
        "expEn": "Step 1: The fraction of the audience NOT sitting in the balcony is 100% − 40% = 60% (0.60).\nStep 2: Among those non-balcony spectators, the fraction who DO NOT leave early is 100% − 30% = 70% (0.70).\nStep 3: Multiply the two fractions: 0.60 × 0.70 = 0.42 = 42% (which is 126 out of 300 people).",
        "expRu": "Шаг 1: Доля зрителей, сидящих не на балконе, равна 100% − 40% = 60% (0,60).\nШаг 2: Из них остаются до конца 100% − 30% = 70% (0,70).\nШаг 3: Перемножаем доли: 0,60 × 0,70 = 0,42 = 42% (или 126 человек из 300).",
        "expIt": "Passaggio 1: La quota di pubblico che non siede in galleria è 100% − 40% = 60% (0,60).\nPassaggio 2: Di questi, la quota che resta fino alla fine è 100% − 30% = 70% (0,70).\nPassaggio 3: Moltiplicando otteniamo 0,60 × 0,70 = 0,42 = 42%."
    },
    {
        "id": "math-arch-117-museum-saturday-exhibition-weekend-share",
        "title": "Nested Percentage Share of Weekend Museum Visitors",
        "q": "A museum has 200 visitors on Saturday. Of these visitors, 15% visit a special exhibition. The museum has 500 visitors in total over the weekend. What percentage of all weekend visitors visit the exhibition on Saturday?",
        "options": [
            "3%",
            "6%",
            "15%",
            "30%",
            "60%"
        ],
        "ans": 1,
        "expEn": "Step 1: Find the number of Saturday visitors who saw the special exhibition:\n15% of 200 = 0.15 × 200 = 30 visitors.\nStep 2: Divide by the total weekend attendance (500 visitors):\n(30 / 500) × 100% = 6%.",
        "expRu": "Шаг 1: Найдём число посетителей спецвыставки в субботу:\n15% от 200 = 0,15 × 200 = 30 человек.\nШаг 2: Найдём их долю от общего числа посетителей за выходные (500 человек):\n(30 / 500) × 100% = 6%.",
        "expIt": "Passaggio 1: Calcoliamo i visitatori della mostra speciale di sabato:\n15% di 200 = 0,15 × 200 = 30 visitatori.\nPassaggio 2: Rapportiamo al totale del fine settimana (500 visitatori):\n(30 / 500) × 100% = 6%."
    },
    {
        "id": "math-arch-118-jacket-reverse-percentage-markup",
        "title": "Reverse Percentage: Original Price vs. Discounted Price",
        "q": "A jacket is sold for 81 after its original price has been reduced by 10%. By approximately what percentage is the original price greater than the sale price?",
        "options": [
            "9%",
            "10%",
            "11.1%",
            "90%",
            "111.1%"
        ],
        "ans": 2,
        "expEn": "Step 1: After a 10% discount, the sale price 81 equals 90% (0.9) of the original price P<sub>0</sub>:\n0.9 P<sub>0</sub> = 81 -> P<sub>0</sub> = 81 / 0.9 = 90.\nStep 2: Express the markup from the sale price 81 back up to 90 as a percentage of 81:\n((90 − 81) / 81) × 100% = (9 / 81) × 100% = (1 / 9) × 100% ≈ 11.1%.",
        "expRu": "Шаг 1: После скидки 10% цена 81 составляет 90% (0,9) от первоначальной цены P<sub>0</sub>:\n0,9 P<sub>0</sub> = 81 -> P<sub>0</sub> = 81 / 0,9 = 90.\nШаг 2: Найдём, на сколько процентов 90 больше, чем 81 (относительно цены продажи 81):\n((90 − 81) / 81) × 100% = (9 / 81) × 100% = 1/9 × 100% ≈ 11,1%.",
        "expIt": "Passaggio 1: Dopo lo sconto del 10%, il prezzo scontato 81 corrisponde al 90% (0,9) del prezzo originale P<sub>0</sub>:\n0,9 P<sub>0</sub> = 81 -> P<sub>0</sub> = 81 / 0,9 = 90.\nPassaggio 2: Calcoliamo di quanto 90 supera 81 in percentuale rispetto a 81:\n((90 − 81) / 81) × 100% = (9 / 81) × 100% = 1/9 × 100% ≈ 11,1%."
    },
    {
        "id": "math-arch-119-square-side-increase-area-percentage",
        "title": "Percentage Increase in Area of a Square (+20% Side)",
        "q": "The side length of a square increases by 20%. By what percentage does its area increase?",
        "options": [
            "20%",
            "40%",
            "44%",
            "120%",
            "144%"
        ],
        "ans": 2,
        "expEn": "Step 1: Let the original side be s, so the original area is A<sub>0</sub> = s<sup>2</sup>. Increasing s by 20% yields a new side of 1.2s.\nStep 2: Compute the new area:\nA<sub>1</sub> = (1.2s)<sup>2</sup> = 1.44 s<sup>2</sup>.\nStep 3: The area increases by 1.44 − 1 = 0.44 = 44%.",
        "expRu": "Шаг 1: Пусть исходная сторона квадрата равна s, а площадь S<sub>0</sub> = s<sup>2</sup>. После увеличения на 20% новая сторона равна 1,2s.\nШаг 2: Новая площадь равна:\nS<sub>1</sub> = (1,2s)<sup>2</sup> = 1,44 s<sup>2</sup>.\nШаг 3: Площадь увеличилась на 1,44 − 1 = 0,44 = 44%.",
        "expIt": "Passaggio 1: Sia s il lato iniziale e A<sub>0</sub> = s<sup>2</sup> l'area iniziale. Aumentando s del 20% il nuovo lato è 1,2s.\nPassaggio 2: La nuova area è A<sub>1</sub> = (1,2s)<sup>2</sup> = 1,44 s<sup>2</sup>.\nPassaggio 3: L'area aumenta quindi di 1,44 − 1 = 0,44 = 44%."
    },
    {
        "id": "math-arch-120-sequential-plus20-minus10-percent",
        "title": "Sequential Percentage Changes (+20% Then −10%)",
        "q": "Let x > 0 be the initial value of a quantity. The quantity first increases by 20% and then decreases by 10%. Which expression is equal to its final value?",
        "options": [
            "1.10x",
            "1.08x",
            "0.88x",
            "1.30x",
            "1.32x"
        ],
        "ans": 1,
        "expEn": "Step 1: Increasing x by 20% multiplies it by 1 + 0.20 = 1.20, giving 1.20x.\nStep 2: Decreasing that result by 10% multiplies it by 1 − 0.10 = 0.90:\n1.20x × 0.90 = 1.08x.",
        "expRu": "Шаг 1: Увеличение на 20% умножает величину на 1,20, давая 1,20x.\nШаг 2: Последующее уменьшение на 10% умножает результат на 0,90:\n1,20x × 0,90 = 1,08x.",
        "expIt": "Passaggio 1: Aumentare x del 20% significa moltiplicarlo per 1,20, ottenendo 1,20x.\nPassaggio 2: Ridurre il risultato del 10% significa moltiplicarlo per 0,90:\n1,20x × 0,90 = 1,08x."
    },
    {
        "id": "math-arch-121-cable-shortened-percentage-decrease",
        "title": "Percentage Decrease in Cable Length (2 m 50 cm to 2 m)",
        "q": "A cable measured 2 m 50 cm before it was shortened. Its new length is 2 m. What was the percentage decrease in the length of the cable?",
        "options": [
            "20%",
            "25%",
            "50%",
            "80%",
            "125%"
        ],
        "ans": 0,
        "expEn": "Step 1: Convert both lengths to centimetres: initial length = 250 cm, new length = 200 cm.\nStep 2: Find the decrease in length: 250 − 200 = 50 cm.\nStep 3: Divide by the initial length (250 cm):\n(50 / 250) × 100% = (1 / 5) × 100% = 20%.",
        "expRu": "Шаг 1: Переведём обе длины в сантиметры: исходная длина = 250 см, новая длина = 200 см.\nШаг 2: Уменьшение длины составило 250 − 200 = 50 см.\nШаг 3: Найдём процент уменьшения от исходной длины (250 см):\n(50 / 250) × 100% = 1/5 × 100% = 20%.",
        "expIt": "Passaggio 1: Convertiamo entrambe le lunghezze in centimetri: iniziale = 250 cm, finale = 200 cm.\nPassaggio 2: La riduzione è 250 − 200 = 50 cm.\nPassaggio 3: La diminuzione percentuale rispetto ai 250 cm iniziali è:\n(50 / 250) × 100% = 20%."
    },
    {
        "id": "math-arch-122-wooden-strips-length-ratio",
        "title": "Simplifying Length Ratio with Mixed Units (1 m 20 cm to 20 cm)",
        "q": "A wooden strip is 1 m 20 cm long, and a second strip is 20 cm long. Which of the following is the ratio of the length of the first strip to the length of the second strip, in simplest form?",
        "options": [
            "5 : 1",
            "1 : 6",
            "6 : 1",
            "1 : 5",
            "2 : 1"
        ],
        "ans": 2,
        "expEn": "Step 1: Convert the first strip's length into centimetres: 1 m 20 cm = 120 cm.\nStep 2: Form the ratio of the first strip to the second strip and divide both terms by 20:\n120 : 20 = 6 : 1.",
        "expRu": "Шаг 1: Переведём длину первой рейки в сантиметры: 1 м 20 см = 120 см.\nШаг 2: Составим отношение первой рейки ко второй и сократим на 20:\n120 : 20 = 6 : 1.",
        "expIt": "Passaggio 1: Convertiamo la lunghezza della prima asticella in centimetri: 1 m 20 cm = 120 cm.\nPassaggio 2: Calcoliamo il rapporto semplificato dividendo per 20:\n120 : 20 = 6 : 1."
    },
    {
        "id": "math-arch-123-linear-equality-5x-equals-8y-ratio",
        "title": "Finding Ratio x : y from 5x = 8y",
        "q": "Let x and y be positive real numbers such that 5x = 8y. The ratio x : y is equal to:",
        "options": [
            "8 : 5",
            "5 : 8",
            "5 : 13",
            "13 : 8",
            "8 : 13"
        ],
        "ans": 0,
        "expEn": "Step 1: Divide both sides of 5x = 8y by 5y (valid since y > 0):\nx / y = 8 / 5 -> x : y = 8 : 5.",
        "expRu": "Шаг 1: Разделим обе части равенства 5x = 8y на 5y (так как y > 0):\nx / y = 8 / 5 -> x : y = 8 : 5.",
        "expIt": "Passaggio 1: Dividiamo entrambi i membri di 5x = 8y per 5y (poiché y > 0):\nx / y = 8 / 5 -> x : y = 8 : 5."
    },
    {
        "id": "math-arch-124-box-counters-ratio-total-bounds",
        "title": "Counting Valid Integer Pairs Under Ratio & Total Bounds",
        "q": "A box contains positive integer numbers of red and blue counters. Their numbers are in the ratio 2 : 3. The total number of counters is more than 20 and less than 35. How many different pairs (number of red counters, number of blue counters) are possible?",
        "options": [
            "Zero",
            "One",
            "Two",
            "Four",
            "Infinite"
        ],
        "ans": 2,
        "expEn": "Step 1: Write the counts as 2k red and 3k blue for a positive integer k ≥ 1. The total number of counters is 2k + 3k = 5k.\nStep 2: Apply the strict bounds on the total:\n20 < 5k < 35 -> 4 < k < 7.\nStep 3: The integer values of k strictly between 4 and 7 are k = 5 (pair (10, 15), total 25) and k = 6 (pair (12, 18), total 30). Thus there are Two possible pairs.",
        "expRu": "Шаг 1: Пусть число красных фишек равно 2k, а синих — 3k (где k ≥ 1 — целое число). Тогда всего фишек 2k + 3k = 5k.\nШаг 2: Подставим общее количество в двойное неравенство:\n20 < 5k < 35 -> 4 < k < 7.\nШаг 3: Строго между 4 и 7 лежат ровно два целых числа: k = 5 (пара (10, 15), сумма 25) и k = 6 (пара (12, 18), сумма 30). Ответ: Two (две) пары.",
        "expIt": "Passaggio 1: Indichiamo con 2k le pedine rosse e 3k quelle blu, con k ≥ 1 intero. Il totale è 2k + 3k = 5k.\nPassaggio 2: Imponiamo i limiti sul totale:\n20 < 5k < 35 -> 4 < k < 7.\nPassaggio 3: Gli interi strettamente compresi tra 4 e 7 sono k = 5 (coppia (10, 15), totale 25) e k = 6 (coppia (12, 18), totale 30). Ci sono quindi Two (due) coppie possibili."
    }
];