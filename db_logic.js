window.DB_LOGIC = [
    {
        "id": "logic-01-committee-endorsement-syllogism",
        "title": "Categorical Syllogism (Committee Vote)",
        "q": "Some members of the committee voted in favor of the proposal. All members who voted in favor also signed the endorsement letter.<br>Which of the following must be true?",
        "options": [
            "At least one committee member signed the endorsement letter.",
            "All committee members signed the endorsement letter.",
            "No committee member who voted against signed the endorsement letter.",
            "Every member who signed the endorsement letter voted in favor.",
            "Most committee members voted in favor."
        ],
        "ans": 0,
        "expEn": "Step 1: Translate the two premises into formal logic:\n• 'Some members voted in favor' means at least one committee member belongs to the set of 'in favor' voters.\n• 'All members who voted in favor also signed the letter' means the 'in favor' set is a subset of the 'signed' set.\nStep 2: Therefore, that at least one member who voted in favor must also belong to the 'signed' set -> At least one committee member signed the endorsement letter.\nStep 3: Why the other options fail:\n• B and E overgeneralize 'some' into 'all' or 'most'.\n• C and D wrongly assume the reverse implication (someone who voted against or abstained could still have signed the letter).",
        "expRu": "Шаг 1: Переведём обе посылки на язык формальной логики:\n• «Некоторые члены комитета проголосовали за» в логике всегда означает «как минимум один человек проголосовал за».\n• «Все, кто проголосовал за, подписали письмо поддержки» означает, что множество проголосовавших «за» целиком входит во множество подписавших.\nШаг 2: Значит, как минимум один член комитета точно подписал письмо поддержки (вариант A).\nШаг 3: Почему остальные неверны:\n• B и E необоснованно усиливают «некоторые» до «все» или «большинство».\n• C и D ошибочно переворачивают импликацию: условие не запрещает тем, кто голосовал против, тоже подписать письмо.",
        "expIt": "Passaggio 1: Traduciamo le due premesse in logica formale:\n• «Alcuni membri hanno votato a favore» significa che esiste almeno un membro nel gruppo dei favorevoli.\n• «Tutti i favorevoli hanno firmato la lettera» significa che l'insieme dei favorevoli è contenuto nell'insieme dei firmatari.\nPassaggio 2: Di conseguenza, almeno un membro del comitato ha firmato la lettera di sostegno (opzione A).\nPassaggio 3: Le altre opzioni sono errate: B ed E forzano «alcuni» in «tutti» o «la maggior parte», mentre C e D invertono indebitamente l'implicazione."
    },
    {
        "id": "logic-02-engineers-certification-celarent",
        "title": "Universal Syllogism (Engineers & Certification)",
        "q": "Every engineer in the firm holds a professional certification. No holder of a professional certification is exempt from continuing education.<br>Which of the following must be true?",
        "options": [
            "No engineer in the firm is exempt from continuing education.",
            "All employees exempt from continuing education work outside the firm.",
            "Some engineers in the firm might be exempt from continuing education if they are especially experienced.",
            "Everyone with a professional certification is an engineer at the firm.",
            "Continuing education is required only for those without certification."
        ],
        "ans": 0,
        "expEn": "Step 1: Chain the two universal rules:\n• Engineer in the firm -> holds a professional certification.\n• Holds a professional certification -> NOT exempt from continuing education.\nStep 2: By transitivity, every engineer in the firm is NOT exempt from continuing education, which is equivalent to: 'No engineer in the firm is exempt from continuing education' (Option A).\nStep 3: Why the traps fail:\n• B is not forced because non-engineers inside the firm might lack certification and be exempt.\n• D reverses the first implication.\n• C and E directly contradict the second premise.",
        "expRu": "Шаг 1: Выстроим логическую цепочку из двух общих правил:\n• Инженер фирмы → имеет профессиональный сертификат.\n• Имеет профессиональный сертификат → НЕ освобождён от повышения квалификации.\nШаг 2: По транзитивности ни один инженер фирмы не освобождён от повышения квалификации (вариант A).\nШаг 3: Ловушки в остальных вариантах:\n• B неверно, так как в фирме могут быть не-инженеры без сертификата, имеющие освобождение.\n• D ошибочно разворачивает первую посылку в обратную сторону.\n• C и E прямо противоречат второй посылке.",
        "expIt": "Passaggio 1: Concateniamo le due premesse universali:\n• Ingegnere dell'azienda → possiede la certificazione.\n• Possiede la certificazione → NON è esonerato dalla formazione continua.\nPassaggio 2: Per transitività, nessun ingegnere dell'azienda è esonerato dalla formazione continua (opzione A).\nPassaggio 3: B è errata perché altri dipendenti non ingegneri potrebbero essere esonerati; D inverte l'implicazione; C ed E contraddicono la seconda premessa."
    },
    {
        "id": "logic-03-fitness-videos-transfer",
        "title": "Transfer & Difference Reversal (Video Editing)",
        "q": "Two different fitness videos are being edited. At first, Video Pulse is 31 seconds longer than Video Drift. A complete exercise demonstration is moved from Pulse to Drift without being shortened. Following this change, Drift is 7 seconds longer than Pulse. What is the length of the moved demonstration?",
        "options": [
            "24 seconds",
            "It is not possible to determine with the provided information",
            "12 seconds",
            "38 seconds",
            "19 seconds"
        ],
        "ans": 4,
        "expEn": "Step 1: Let P and D be the initial lengths of Pulse and Drift, and let x be the length of the moved clip. Initially, P − D = 31.\nStep 2: Moving x seconds from Pulse to Drift decreases Pulse by x and increases Drift by x, so the new lengths are P − x and D + x.\nStep 3: After the move, Drift is 7 seconds longer than Pulse:\n(D + x) − (P − x) = 7 -> 2x − (P − D) = 7.\nStep 4: Substitute P − D = 31: 2x − 31 = 7 -> 2x = 38 -> x = 19 seconds.\n(Classic trap: moving x changes the gap by 2x, not x!)",
        "expRu": "Шаг 1: Пусть P и D — исходные длины видео Pulse и Drift, а x — длина перенесённого фрагмента. Изначально P − D = 31.\nШаг 2: После переноса фрагмента Pulse становится короче на x (P − x), а Drift длиннее на x (D + x). То есть разница между ними меняется сразу на 2x.\nШаг 3: По условию после переноса Drift на 7 секунд длиннее Pulse:\n(D + x) − (P − x) = 7 -> 2x − (P − D) = 7.\nШаг 4: Подставляем P − D = 31: 2x = 31 + 7 = 38 -> x = 19 секунд.\n(Типичная ошибка — забыть удвоить x и получить 38 или 24.)",
        "expIt": "Passaggio 1: Indichiamo con P e D le durate iniziali e con x la durata della clip spostata. All'inizio P − D = 31.\nPassaggio 2: Spostare x secondi da Pulse a Drift riduce Pulse di x e aumenta Drift di x, quindi il divario cambia di 2x.\nPassaggio 3: Dopo lo spostamento: (D + x) − (P − x) = 7 -> 2x − (P − D) = 7.\nPassaggio 4: Sostituendo P − D = 31 otteniamo 2x = 38 -> x = 19 secondi."
    },
    {
        "id": "logic-04-digital-scales-counterexample",
        "title": "Finding a Counterexample from Exact Data",
        "q": "A quality technician is checking five digital scales before a stock count. Each scale reports an index on the same scale, and every expression in the table is exact rather than rounded. The technician makes this claim: \"The absolute difference between any two distinct scale indices is at least 0.01.\" To test the claim, which pair of scales gives a counterexample? Choose the pair whose exact difference is less than 0.01.<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">SCALE</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">INDEX</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">A</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">5/8</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">B</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0.62</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">C</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">2/3</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">D</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0.68</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">E</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0.65</td></tr></tbody></table></div>",
        "options": [
            "Scale A and Scale B",
            "Scale A and Scale E",
            "Scale B and Scale E",
            "Scale C and Scale D",
            "Scale C and Scale E"
        ],
        "ans": 0,
        "expEn": "Step 1: Convert all exact values to decimals:\n• Scale A = 5/8 = 0.625\n• Scale B = 0.62\n• Scale C = 2/3 = 0.6666...\n• Scale D = 0.68\n• Scale E = 0.65.\nStep 2: Compute the exact absolute difference for each candidate pair:\n• |A − B| = |0.625 − 0.62| = 0.005 < 0.01 (Counterexample!)\n• |A − E| = 0.025 ≥ 0.01\n• |B − E| = 0.03 ≥ 0.01\n• |C − D| ≈ 0.0133 ≥ 0.01\n• |C − E| ≈ 0.0167 ≥ 0.01.\nStep 3: Only Scale A and Scale B disprove the claim.",
        "expRu": "Шаг 1: Переведём все точные значения в десятичный вид:\n• A = 5/8 = 0,625\n• B = 0,62\n• C = 2/3 ≈ 0,6667\n• D = 0,68\n• E = 0,65.\nШаг 2: Посчитаем модуль разности для предложенных пар:\n• |A − B| = |0,625 − 0,62| = 0,005 < 0,01 (это и есть контрпример!)\n• |A − E| = 0,025; |B − E| = 0,03; |C − D| ≈ 0,0133; |C − E| ≈ 0,0167 — все остальные больше 0,01.\nШаг 3: Верный ответ — Scale A and Scale B.",
        "expIt": "Passaggio 1: Convertiamo tutti i valori esatti in forma decimale:\n• A = 5/8 = 0,625; B = 0,62; C = 2/3 ≈ 0,6667; D = 0,68; E = 0,65.\nPassaggio 2: Calcoliamo le differenze assolute:\n• |A − B| = |0,625 − 0,62| = 0,005 < 0,01 (controesempio!).\n• Tutte le altre coppie hanno differenza maggiore di 0,01 (|C − D| ≈ 0,0133, |C − E| ≈ 0,0167).\nPassaggio 3: La coppia corretta è Scale A and Scale B."
    },
    {
        "id": "logic-05-cinema-tickets-bar-chart",
        "title": "Reading Percentages from Daily Ticket Data",
        "q": "A cinema sold exactly 100 tickets from Monday to Friday. The table shows the number sold on each evening. Which conclusion must be true?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">EVENING</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">TICKETS SOLD</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Monday</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">18</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Tuesday</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">24</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Wednesday</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">30</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Thursday</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">12</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Friday</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">16</td></tr></tbody></table></div>",
        "options": [
            "Tuesday and Friday together accounted for 40 percent of the tickets",
            "Monday and Thursday together accounted for 25 percent of the tickets",
            "Wednesday sold exactly twice as many tickets as Tuesday",
            "Friday sold more tickets than Monday",
            "Tuesday sold one third of all tickets"
        ],
        "ans": 0,
        "expEn": "Step 1: Since the total number of tickets is 100, each evening's ticket count directly equals its percentage of the weekly total.\nStep 2: Check every statement against the data:\n• A: Tuesday (24) + Friday (16) = 40 out of 100 = 40% -> TRUE.\n• B: Monday (18) + Thursday (12) = 30% ≠ 25% -> FALSE.\n• C: Wednesday (30) vs. 2 × Tuesday (48) -> FALSE.\n• D: Friday (16) < Monday (18) -> FALSE.\n• E: Tuesday (24) ≠ 33.3% -> FALSE.",
        "expRu": "Шаг 1: Всего продано ровно 100 билетов, поэтому число билетов за вечер напрямую равно проценту от общей суммы.\nШаг 2: Проверим варианты:\n• A: вторник (24) + пятница (16) = 40 билетов = 40% — ВЕРНО.\n• B: понедельник (18) + четверг (12) = 30% ≠ 25%.\n• C: среда (30) не вдвое больше вторника (24 × 2 = 48).\n• D: в пятницу (16) меньше, чем в понедельник (18).\n• E: 24 — это не треть от 100.",
        "expIt": "Passaggio 1: Poiché il totale è esattamente 100 biglietti, ogni valore corrisponde direttamente alla percentuale.\nPassaggio 2: Verifichiamo le opzioni:\n• A: Martedì (24) + Venerdì (16) = 40 = 40% -> VERA.\n• B dà 30%, C confronta 30 con 48, D confronta 16 con 18, E afferma 24 = 1/3 di 100 (tutte false)."
    },
    {
        "id": "logic-06-museum-groups-quantifiers",
        "title": "Quantifier Reduction to Extreme Values (Min/Max)",
        "q": "A museum compares the lengths of objects in two nonempty groups, X and Y. The curator uses the following rule: \"For every object in X, there must be at least one object in Y that is at least 5 centimetres shorter than it.\" The same Y object may serve for several X objects, and the curator wants to decide whether the rule is satisfied by the two groups. Which two summaries would certainly be sufficient?",
        "options": [
            "The maximum length in X and the minimum length in Y",
            "The minimum length in X and the minimum length in Y",
            "The maximum length in X and the maximum length in Y",
            "The minimum length in X and the maximum length in Y",
            "The average length in X and the average length in Y"
        ],
        "ans": 1,
        "expEn": "Step 1: Since the same Y object may be reused for every X object, the single best candidate in Y to be 'at least 5 cm shorter' than an object x ∈ X is the SHORTEST object in Y, i.e., min(Y).\nStep 2: For EVERY object x ∈ X to satisfy min(Y) ≤ x − 5, it is necessary and sufficient that the SHORTEST object in X satisfies it: min(Y) ≤ min(X) − 5 (if the shortest in X passes, every longer object in X automatically passes too!).\nStep 3: Therefore knowing only min(X) and min(Y) is always sufficient to decide with certainty whether the rule holds.",
        "expRu": "Шаг 1: Поскольку один и тот же объект из Y может подходить сразу для всех объектов из X, самым выгодным кандидатом в Y является самый короткий объект — min(Y).\nШаг 2: Чтобы правило выполнялось для КАЖДОГО объекта x из X (то есть min(Y) ≤ x − 5), необходимо и достаточно проверить самый строгий случай — самый короткий объект в X: min(Y) ≤ min(X) − 5. Если он прошёл, все более длинные объекты в X пройдут автоматически.\nШаг 3: Значит достаточно знать только минимумы обеих групп: min(X) и min(Y) (вариант B).",
        "expIt": "Passaggio 1: Potendo riutilizzare lo stesso oggetto di Y per tutti gli oggetti di X, il miglior candidato in Y è sempre il più corto, cioè min(Y).\nPassaggio 2: Affinché ogni x ∈ X soddisfi min(Y) ≤ x − 5, è necessario e sufficiente che lo soddisfi il più corto di X: min(Y) ≤ min(X) − 5.\nPassaggio 3: Conoscere la lunghezza minima in X e la lunghezza minima in Y è quindi sempre sufficiente (opzione B)."
    },
    {
        "id": "logic-07-photography-contest-ranking-systems",
        "title": "Comparing Weighted vs. Lexicographic Ranking Systems",
        "q": "A photography contest uses two ranking systems for four photographers. System A gives 4 points for a first-place award, 2 for a second-place award, and 1 for a third-place award. System B compares photographers by first-place awards, then second-place awards, then third-place awards. If Rowan receives one additional second-place award, which system or systems would improve Rowan's position?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">PHOTOGRAPHER</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">FIRST-PLACE</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">SECOND-PLACE</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">THIRD-PLACE</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Dina</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">8</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">2</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Aster</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">7</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">1</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">1</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Rowan</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">5</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">2</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">6</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Cato</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">5</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">4</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0</td></tr></tbody></table></div>",
        "options": [
            "Neither system",
            "System B only",
            "System A only",
            "Both systems",
            "It cannot be determined from the data"
        ],
        "ans": 2,
        "expEn": "Step 1: Evaluate System A (4·First + 2·Second + 1·Third) BEFORE the extra award:\n• Dina: 32 + 0 + 2 = 34 (1st)\n• Aster: 28 + 2 + 1 = 31 (2nd)\n• Rowan: 20 + 4 + 6 = 30 (3rd)\n• Cato: 20 + 8 + 0 = 28 (4th).\nWith +1 second-place award (+2 points), Rowan jumps from 30 to 32 points, overtaking Aster (31) to move from 3rd to 2nd -> System A IMPROVES Rowan's rank.\nStep 2: Evaluate System B (First -> Second -> Third) BEFORE and AFTER:\n• Before: Dina (8,0,2) > Aster (7,1,1) > Cato (5,4,0) > Rowan (5,2,6) -> Rowan is 4th.\n• After: Rowan becomes (5,3,6), which is still behind Cato (5,4,0) on second-place awards -> Rowan stays 4th.\nStep 3: Thus Rowan's position improves in System A only.",
        "expRu": "Шаг 1: Посчитаем баллы по Системе A (4 за 1-е, 2 за 2-е, 1 за 3-е) ДО изменения:\n• Dina: 32 + 0 + 2 = 34 (1-е место)\n• Aster: 28 + 2 + 1 = 31 (2-е место)\n• Rowan: 20 + 4 + 6 = 30 (3-е место)\n• Cato: 20 + 8 + 0 = 28 (4-е место).\nПосле +1 второго места (+2 балла) у Роуэна становится 32 балла — он обгоняет Астера (31) и поднимается с 3-го на 2-е место. Система A улучшает позицию!\nШаг 2: Проверим Систему B (сначала 1-е места, затем 2-е, затем 3-е):\n• До: Dina (8,0,2), Aster (7,1,1), Cato (5,4,0), Rowan (5,2,6) — Роуэн на 4-м месте.\n• После: у Роуэна (5,3,6), но у Като по-прежнему больше вторых мест (4 против 3), поэтому Роуэн остаётся 4-м.\nШаг 3: Позиция улучшается только в Системе A (вариант C).",
        "expIt": "Passaggio 1: Calcoliamo i punteggi nel Sistema A (4·1° + 2·2° + 1·3°):\n• Dina = 34 (1ª), Aster = 31 (2°), Rowan = 30 (3°), Cato = 28 (4°).\nCon un secondo posto in più (+2 punti), Rowan sale a 32 e supera Aster (31), passando dal 3° al 2° posto.\nPassaggio 2: Nel Sistema B (ordine lessicografico): prima Rowan è 4° con (5,2,6) dietro Cato (5,4,0); dopo diventa (5,3,6) e resta comunque 4° dietro Cato.\nPassaggio 3: La posizione migliora solo nel Sistema A (opzione C)."
    },
    {
        "id": "logic-08-gym-inclusion-exclusion-bounds",
        "title": "Inclusion-Exclusion Bounds (Gym Programmes)",
        "q": "A community gym asked all 90 members whether they use its morning and evening exercise programmes. Fifty-two members use the morning programme and 41 use the evening programme; a member may use both. The gym also knows that no more than 14 members use neither programme. Treat every listed total as exact. Which of the following statements must be true?",
        "options": [
            "At least 14 members use both programmes.",
            "Exactly 17 members use both programmes.",
            "At most 17 members use both programmes.",
            "At most 3 members use neither programme.",
            "At least 14 members use neither programme."
        ],
        "ans": 2,
        "expEn": "Step 1: Let B be the number of members using BOTH programmes, and N be the number using NEITHER.\nStep 2: By inclusion-exclusion, the number using at least one programme is 90 − N = 52 + 41 − B = 93 − B.\nStep 3: Solve for B in terms of N: B = 3 + N.\nStep 4: Since 0 ≤ N ≤ 14, we get 3 ≤ B ≤ 17. Therefore B cannot exceed 17: 'At most 17 members use both programmes' MUST be true (Option C).",
        "expRu": "Шаг 1: Обозначим через B число участников обеих программ, а через N — число тех, кто не ходит ни на одну.\nШаг 2: По формуле включений-исключений: 90 − N = 52 + 41 − B = 93 − B.\nШаг 3: Выразим B через N: B = 3 + N.\nШаг 4: Так как 0 ≤ N ≤ 14, получаем 3 ≤ B ≤ 17. Значит гарантированно верно, что обе программы посещают не более 17 человек — 'At most 17 members use both programmes' (вариант C).",
        "expIt": "Passaggio 1: Indichiamo con B chi frequenta entrambi i programmi e con N chi non ne frequenta nessuno.\nPassaggio 2: Per inclusione-esclusione: 90 − N = 52 + 41 − B = 93 − B -> B = 3 + N.\nPassaggio 3: Sapendo che 0 ≤ N ≤ 14, si ottiene 3 ≤ B ≤ 17. Quindi è certamente vera l'affermazione 'At most 17 members use both programmes' (opzione C)."
    },
    {
        "id": "logic-09-print-room-proportional-plan-selection",
        "title": "Proportional Scaling & Tie-Breaking Decision Rule",
        "q": "A local print room is preparing materials for a community display. Its plan for 6 display boards uses 330 sheets of card and 400 ml of ink. For 9 boards, both requirements scale in the same proportion. Each row gives one allowed purchase plan; the numbers in parentheses are packs of card and ink, in that order. The rule is: \"Among plans meeting both requirements, choose the fewest total packs; ties are settled by smaller card surplus, then smaller ink surplus.\" Which plan is chosen?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">PLAN</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">CONTENTS OF ONE CARD PACK</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">CONTENTS OF ONE INK PACK</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">PACKS (CARD, INK)</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">A</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">250 sheets</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">400 ml</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">(2, 2)</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">B</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">200 sheets</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">650 ml</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">(3, 1)</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">C</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">250 sheets</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">500 ml</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">(2, 1)</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">D</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">300 sheets</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">250 ml</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">(1, 3)</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">E</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">200 sheets</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">250 ml</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">(3, 3)</td></tr></tbody></table></div>",
        "options": [
            "Plan A — (2 card packs, 2 ink packs)",
            "Plan B — (3 card packs, 1 ink pack)",
            "Plan C — (2 card packs, 1 ink pack)",
            "Plan D — (1 card pack, 3 ink packs)",
            "Plan E — (3 card packs, 3 ink packs)"
        ],
        "ans": 0,
        "expEn": "Step 1: Scale the requirements from 6 boards to 9 boards (factor 9/6 = 1.5):\n• Card needed: 330 × 1.5 = 495 sheets\n• Ink needed: 400 × 1.5 = 600 ml.\nStep 2: Filter out plans that fail either requirement:\n• Plan A: 500 sheets (✓), 800 ml (✓) -> 4 total packs, card surplus = 5\n• Plan B: 600 sheets (✓), 650 ml (✓) -> 4 total packs, card surplus = 105\n• Plan C: 500 sheets (✓), 500 ml (✗ < 600)\n• Plan D: 300 sheets (✗ < 495), 750 ml (✓)\n• Plan E: 600 sheets (✓), 750 ml (✓) -> 6 total packs.\nStep 3: Fewest total packs is 4 (tie between A and B). The tie-breaker is smaller card surplus: Plan A has 5 sheets surplus vs. Plan B's 105 sheets. Plan A wins.",
        "expRu": "Шаг 1: Масштабируем требования с 6 стендов до 9 (коэффициент 9/6 = 1,5):\n• Картон: 330 × 1,5 = 495 листов\n• Чернила: 400 × 1,5 = 600 мл.\nШаг 2: Проверим каждый план на выполнение обоих условий:\n• Plan A: 500 листов (✓), 800 мл (✓) — всего 4 упаковки, излишек картона 5\n• Plan B: 600 листов (✓), 650 мл (✓) — всего 4 упаковки, излишек картона 105\n• Plan C: 500 мл чернил < 600 (не подходит)\n• Plan D: 300 листов < 495 (не подходит)\n• Plan E: подходит, но 6 упаковок (больше 4).\nШаг 3: При равенстве по числу упаковок (4 у A и B) побеждает меньший излишек картона: 5 против 105. Выбираем Plan A.",
        "expIt": "Passaggio 1: Scaliamo i fabbisogni da 6 a 9 pannelli (fattore 9/6 = 1,5):\n• Cartoncino: 330 × 1,5 = 495 fogli; Inchiostro: 400 × 1,5 = 600 ml.\nPassaggio 2: Verifichiamo i piani:\n• Piano A: 500 fogli (✓), 800 ml (✓) -> 4 confezioni, eccedenza cartoncino = 5.\n• Piano B: 600 fogli (✓), 650 ml (✓) -> 4 confezioni, eccedenza cartoncino = 105.\n• Piani C e D non coprono i requisiti; Piano E usa 6 confezioni.\nPassaggio 3: A parità di confezioni (4), vince la minore eccedenza di cartoncino: Piano A (5 < 105)."
    },
    {
        "id": "logic-10-four-classes-strict-majority-audit",
        "title": "Refuting a Strict-Majority Claim",
        "q": "At a school, four classes took the same test, and every student belongs to exactly one class. The table gives the enrolment in each class. The principal reports that exactly 60 students passed altogether and claims, \"More than half the students passed in every class.\" An audit will establish one additional fact about one class. Which possible finding would make this claim impossible, whereas each other finding could still fit the total?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">CLASS</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">STUDENTS ENROLLED</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">A</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">18</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">B</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">22</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">C</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">20</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">D</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">24</td></tr></tbody></table></div>",
        "options": [
            "Class A had 10 passes.",
            "Class B had 11 passes.",
            "Class C had 12 passes.",
            "Class D had 14 passes.",
            "Class A had 16 passes."
        ],
        "ans": 1,
        "expEn": "Step 1: 'More than half' is a STRICT inequality (> 50%):\n• Class A (18): needs ≥ 10 passes\n• Class B (22): needs ≥ 12 passes (half is 11, so 11 is NOT more than half!)\n• Class C (20): needs ≥ 11 passes\n• Class D (24): needs ≥ 13 passes.\nStep 2: Immediately, Option B ('Class B had 11 passes') directly violates 'more than half' for Class B (11 = 50%, not > 50%).\nStep 3: Check that the other four options can all fit the total of 60 passes (minimum required across all 4 classes is 10 + 12 + 11 + 13 = 46 ≤ 60, and even with A = 16, remaining classes can sum to 44 within their maximums 22 + 20 + 24 = 66). Thus Option B is the unique impossible finding.",
        "expRu": "Шаг 1: «Больше половины» — строгое неравенство (> 50%). Минимальное число сдавших в каждом классе:\n• Класс A (18): минимум 10\n• Класс B (22): минимум 12 (половина — ровно 11, этого недостаточно!)\n• Класс C (20): минимум 11\n• Класс D (24): минимум 13.\nШаг 2: Факт «в классе B сдали 11 человек» (вариант B) напрямую опровергает утверждение, так как 11 — это ровно половина, а не больше половины.\nШаг 3: Все остальные варианты не нарушают ни порог в своём классе, ни общую сумму 60 (минимум по всем классам 10 + 12 + 11 + 13 = 46 ≤ 60, максимум 84). Ответ: B.",
        "expIt": "Passaggio 1: «Più della metà» richiede una disuguaglianza stretta (> 50%):\n• Classe A (18): almeno 10; Classe B (22): almeno 12 (11 è esattamente la metà, non più della metà!); Classe C (20): almeno 11; Classe D (24): almeno 13.\nPassaggio 2: L'opzione B (11 promossi nella classe B) rende subito impossibile l'affermazione del preside, mentre tutte le altre sono compatibili con il totale di 60 promossi."
    },
    {
        "id": "logic-11-fan-heater-equivalence-incompatibility",
        "title": "Equivalence vs. Incompatibility Under Optimization Rules",
        "q": "At a community hall, a fan and a heater can each be on or off. Each device uses 3 units of power, and the limit is 5 units. The organiser must choose a setup with the greatest possible number of devices while staying within the limit. For this question, the possible cases are the setups that satisfy this selection rule.<br><b>Pair 1:</b> \"The fan is on.\" / \"The heater is on.\"<br><b>Pair 2:</b> \"The fan is on.\" / \"The heater is off.\"<br>Which option gives the correct classifications?",
        "options": [
            "Pair 1: incompatible; Pair 2: compatible but not equivalent",
            "Pair 1: equivalent; Pair 2: equivalent",
            "Pair 1: compatible but not equivalent; Pair 2: equivalent",
            "Pair 1: incompatible; Pair 2: incompatible",
            "Pair 1: incompatible; Pair 2: equivalent"
        ],
        "ans": 4,
        "expEn": "Step 1: List all valid setups under the selection rule (power ≤ 5, maximum number of devices):\n• Both on: 3 + 3 = 6 > 5 (forbidden).\n• Both off: 0 devices (not maximal, because 1 device is allowed).\n• Only two setups satisfy the rule: Case 1 = (Fan ON, Heater OFF) and Case 2 = (Fan OFF, Heater ON).\nStep 2: Classify Pair 1 ('Fan is on' vs. 'Heater is on'): in neither valid case are both true -> INCOMPATIBLE.\nStep 3: Classify Pair 2 ('Fan is on' vs. 'Heater is off'):\n• In Case 1: both are TRUE.\n• In Case 2: both are FALSE.\nBecause they have the exact same truth value in EVERY allowed setup, Pair 2 is EQUIVALENT.\nStep 4: Correct answer is Option E.",
        "expRu": "Шаг 1: Выпишем все допустимые конфигурации по правилу (мощность ≤ 5 и максимальное число устройств):\n• Оба включены: 6 > 5 (нельзя).\n• Оба выключены: 0 устройств (не максимум, ведь можно включить 1 устройство).\n• Остаётся ровно два допустимых состояния: (Вентилятор ВКЛ, Обогреватель ВЫКЛ) и (Вентилятор ВЫКЛ, Обогреватель ВКЛ).\nШаг 2: Пара 1 («Вентилятор включён» и «Обогреватель включён»): ни в одном допустимом состоянии оба не истинны одновременно -> incompatible.\nШаг 3: Пара 2 («Вентилятор включён» и «Обогреватель выключен»): в первом состоянии оба истинны, во втором оба ложны — их значения истинности совпадают всегда -> equivalent.\nШаг 4: Верный ответ — E.",
        "expIt": "Passaggio 1: Le uniche configurazioni ammesse (potenza ≤ 5 e numero massimo di dispositivi, cioè esattamente 1) sono:\n• Caso 1: Ventilatore ON, Stufa OFF;\n• Caso 2: Ventilatore OFF, Stufa ON.\nPassaggio 2: Coppia 1 (entrambi ON) non è mai vera contemporaneamente -> incompatible.\nPassaggio 3: Coppia 2 (Ventilatore ON / Stufa OFF) è vera-vera nel Caso 1 e falsa-falsa nel Caso 2 -> equivalent. Risposta E."
    },
    {
        "id": "logic-12-three-classes-max-exactly-one",
        "title": "Maximizing 'Exactly One' in Three Overlapping Sets",
        "q": "A gym surveys 100 members about three optional classes: yoga (A), cycling (B), and swimming (C). Every surveyed member attended at least one of the three classes, and a member could attend more than one. The records show 50 members in each class, with no pairwise overlap counts available. What is the greatest possible number of members who attended exactly one class?",
        "options": [
            "50 members",
            "25 members",
            "100 members",
            "75 members",
            "150 members"
        ],
        "ans": 3,
        "expEn": "Step 1: Let x_1, x_2, x_3 be the numbers of members attending exactly 1, exactly 2, and all 3 classes.\nStep 2: Write the two exact totals:\n• Total members: x_1 + x_2 + x_3 = 100\n• Total class attendances: x_1 + 2x_2 + 3x_3 = 50 + 50 + 50 = 150.\nStep 3: Subtract the first equation from the second: x_2 + 2x_3 = 50.\nStep 4: We want to maximize x_1 = 100 − (x_2 + x_3). Since x_2 + x_3 = 50 − x_3, maximizing x_1 means maximizing x_3. From x_2 + 2x_3 = 50 with x_2 ≥ 0, the maximum is x_3 = 25 (with x_2 = 0).\nStep 5: Then x_1 = 100 − 25 = 75 members (achievable with 25 in A only, 25 in B only, 25 in C only, and 25 in all three).",
        "expRu": "Шаг 1: Обозначим через x_1, x_2, x_3 число людей, посетивших ровно 1, ровно 2 и все 3 занятия.\nШаг 2: Составим систему из двух уравнений:\n• Всего людей: x_1 + x_2 + x_3 = 100\n• Сумма посещений по всем секциям: x_1 + 2x_2 + 3x_3 = 50 + 50 + 50 = 150.\nШаг 3: Вычтем первое уравнение из второго: x_2 + 2x_3 = 50.\nШаг 4: Чтобы максимизировать x_1 = 100 − (x_2 + x_3) = 50 + x_3, нужно сделать x_3 максимальным. При x_2 = 0 получаем x_3 = 25.\nШаг 5: Тогда x_1 = 75 (реализуется: по 25 человек в каждой секции отдельно и 25 сразу во всех трёх).",
        "expIt": "Passaggio 1: Indichiamo con x_1, x_2, x_3 il numero di iscritti che frequentano esattamente 1, 2 o 3 corsi.\nPassaggio 2: Abbiamo x_1 + x_2 + x_3 = 100 e x_1 + 2x_2 + 3x_3 = 150.\nPassaggio 3: Sottraendo: x_2 + 2x_3 = 50. Poiché x_1 = 100 − (x_2 + x_3) = 50 + x_3, per massimizzare x_1 dobbiamo massimizzare x_3.\nPassaggio 4: Il massimo si ottiene per x_2 = 0 e x_3 = 25, dando x_1 = 75 iscritti (opzione D)."
    },
    {
        "id": "logic-13-negation-at-least-bus-bicycle",
        "title": "Negating 'At Least' Statements",
        "q": "A school has 8 students. Each student chose exactly one of the bus and the bicycle for a trip. The statement \"At least 3 students chose the bicycle\" is false. Which statement about the bus is certainly true?",
        "options": [
            "Exactly 5 students chose the bus.",
            "At least 6 students chose the bus.",
            "At most 5 students chose the bus.",
            "Exactly 6 students chose the bus.",
            "At least 7 students chose the bus."
        ],
        "ans": 1,
        "expEn": "Step 1: Let B be the number of bicycle riders and U be the number of bus riders, so B + U = 8.\nStep 2: The statement 'B ≥ 3' is FALSE, which means its logical negation holds: B < 3, i.e., B ≤ 2 (so B ∈ {0, 1, 2}).\nStep 3: Substitute into U = 8 − B: since B ≤ 2, we get U ≥ 8 − 2 = 6.\nStep 4: Thus 'At least 6 students chose the bus' is certainly true (Option B). We cannot say 'exactly 6' or 'at least 7' because U could be 6, 7, or 8.",
        "expRu": "Шаг 1: Пусть B — число выбравших велосипед, U — автобус, причём B + U = 8.\nШаг 2: Утверждение «как минимум 3 выбрали велосипед» (B ≥ 3) ЛОЖНО, значит верно его отрицание: B ≤ 2 (то есть 0, 1 или 2).\nШаг 3: Тогда автобус выбрали U = 8 − B ≥ 6 учеников.\nШаг 4: Гарантированно верно 'At least 6 students chose the bus' (вариант B). Варианты «ровно 6» и «не меньше 7» не обязаны выполняться.",
        "expIt": "Passaggio 1: Sia B il numero di studenti in bici e U in autobus, con B + U = 8.\nPassaggio 2: Negare «almeno 3 hanno scelto la bici» (B ≥ 3) equivale a B ≤ 2.\nPassaggio 3: Di conseguenza U = 8 − B ≥ 6: è certamente vera 'At least 6 students chose the bus' (opzione B)."
    },
    {
        "id": "logic-14-weekend-challenge-conjunction-rule",
        "title": "Dual-Condition Qualification from Bar Chart Data",
        "q": "The table shows the points earned by five teams in a weekend challenge. The final-entry rule is that a team qualifies precisely when it has at least 48 points and no more than 2 penalty marks. Which team qualifies for the final?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">TEAM</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">POINTS</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Red</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">46</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Blue</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">52</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Green</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">49</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Gold</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">47</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Silver</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">60</td></tr></tbody></table></div>",
        "options": [
            "Red, with 1 penalty mark",
            "Blue, with 3 penalty marks",
            "Green, with 2 penalty marks",
            "Gold, with no penalty marks",
            "Silver, with 4 penalty marks"
        ],
        "ans": 2,
        "expEn": "Step 1: Both conditions must hold simultaneously: points ≥ 48 AND penalties ≤ 2.\nStep 2: Check each team:\n• Red: 46 < 48 (fails points).\n• Blue: 52 ≥ 48, but 3 > 2 (fails penalties).\n• Green: 49 ≥ 48 (✓) AND 2 ≤ 2 (✓) -> QUALIFIES!\n• Gold: 47 < 48 (fails points).\n• Silver: 60 ≥ 48, but 4 > 2 (fails penalties).\nStep 3: Only Green qualifies (Option C).",
        "expRu": "Шаг 1: Команда проходит в финал, только если одновременно выполнены оба условия: баллы ≥ 48 И штрафы ≤ 2.\nШаг 2: Проверим каждую команду:\n• Red (46) и Gold (47) не набирают 48 баллов.\n• Blue (3 штрафа) и Silver (4 штрафа) превышают лимит по штрафам.\n• Green: 49 ≥ 48 и 2 ≤ 2 — проходит!\nШаг 3: Верный ответ — C.",
        "expIt": "Passaggio 1: Servono contemporaneamente punti ≥ 48 e penalità ≤ 2.\nPassaggio 2: Red (46) e Gold (47) non raggiungono 48 punti; Blue (3) e Silver (4) superano 2 penalità.\nPassaggio 3: Solo Green (49 punti, 2 penalità) soddisfa entrambe le condizioni (opzione C)."
    },
    {
        "id": "logic-15-library-combined-weighted-rate",
        "title": "Combined On-Time Return Rate (Weighted Average Trap)",
        "q": "A public library reviewed whether loans were returned by their due dates. Its report separates the loans into four borrower groups. The manager wants one on-time-return rate for adult and teenage borrowers together, rather than a separate rate for either group. Every loan belongs to exactly one row, and all figures refer to the same month. Which percentage is the combined on-time-return rate for those two groups?<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">BORROWER GROUP</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">LOANS</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">RETURNED ON TIME</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Adults</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">30</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">15</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Teenagers</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">20</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">12</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Seniors</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">20</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">8</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Visitors</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">10</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">8</td></tr></tbody></table></div>",
        "options": [
            "54%",
            "55%",
            "50%",
            "40%",
            "80%"
        ],
        "ans": 0,
        "expEn": "Step 1: Never simply average the two group percentages (50% and 60% would wrongly give 55% because the group sizes differ!).\nStep 2: Add the raw counts for Adults and Teenagers:\n• Total loans = 30 + 20 = 50\n• Returned on time = 15 + 12 = 27.\nStep 3: Compute the combined rate: (27 / 50) × 100% = 54%.",
        "expRu": "Шаг 1: Важно не усреднять проценты напрямую (у Adults 50%, у Teenagers 60% — их среднее 55% неверно, потому что группы разного размера!).\nШаг 2: Сложим исходные числа для Adults и Teenagers:\n• Всего выдач: 30 + 20 = 50\n• Возвращено вовремя: 15 + 12 = 27.\nШаг 3: Общая доля: 27 / 50 = 0,54 = 54% (вариант A).",
        "expIt": "Passaggio 1: Non bisogna fare la media semplice delle percentuali (50% e 60% darebbero l'errato 55%), perché i gruppi hanno dimensioni diverse.\nPassaggio 2: Sommiamo i dati grezzi di Adults e Teenagers: prestiti totali = 30 + 20 = 50; restituiti in tempo = 15 + 12 = 27.\nPassaggio 3: Il tasso combinato è (27 / 50) × 100% = 54% (opzione A)."
    },
    {
        "id": "logic-16-arts-centre-grant-implication-chain",
        "title": "Chaining 'Only If', Disjunction, and Existential Premise",
        "q": "At a community arts centre, grant applications follow these complete rules: \"An application is accepted only if it has a signed form and either an interview record or a referral from a partner.\" \"If an application has a partner referral, it receives a preliminary review. If it receives a preliminary review, it is placed on the panel's final list.\" The centre reports that some accepted applications have no interview record. Which statement must be true?",
        "options": [
            "Every accepted application is on the panel's final list.",
            "No accepted application is on the panel's final list.",
            "Some accepted applications are on the panel's final list.",
            "Every application on the panel's final list is accepted.",
            "Some accepted applications have neither an interview nor a partner referral."
        ],
        "ans": 2,
        "expEn": "Step 1: Break down the rule for an accepted application:\nAccepted -> Signed Form AND (Interview Record OR Partner Referral).\nStep 2: We are told that SOME accepted applications have NO interview record. Since they are accepted, they MUST satisfy the other branch of the OR: they MUST have a partner referral.\nStep 3: Follow the implication chain for those applications:\nPartner Referral -> Preliminary Review -> Panel's Final List.\nStep 4: Therefore, 'Some accepted applications are on the panel's final list' MUST be true (Option C). (Note: Option A fails because accepted applications that had an interview instead of a referral don't have to be on the final list; Option D reverses the implication.)",
        "expRu": "Шаг 1: Разберём правило: Принята → Подписанная форма И (Собеседование ИЛИ Рекомендация партнёра).\nШаг 2: По условию НЕКОТОРЫЕ принятые заявки не имеют собеседования. Значит, чтобы быть принятыми, они обязаны иметь рекомендацию партнёра.\nШаг 3: По цепочке: Рекомендация партнёра → Предварительное рассмотрение → Финальный список жюри.\nШаг 4: Следовательно, гарантированно верно 'Some accepted applications are on the panel's final list' (вариант C). Вариант A неверен для заявок с собеседованием без рекомендации, а D разворачивает следствие назад.",
        "expIt": "Passaggio 1: La regola dice: Accettata → Modulo firmato E (Colloquio O Referenza di un partner).\nPassaggio 2: Alcune domande accettate non hanno il colloquio, quindi devono avere la referenza di un partner.\nPassaggio 3: Per la catena di implicazioni: Referenza → Revisione preliminare → Lista finale della commissione.\nPassaggio 4: Dunque 'Some accepted applications are on the panel's final list' è certamente vera (opzione C)."
    },
    {
        "id": "logic-17-theatre-workshops-scheduling",
        "title": "Time-Window & Non-Overlap Scheduling Constraints",
        "q": "At a community theatre, volunteers may supervise a workshop only if they arrive before it starts and stay until it ends. A volunteer cannot supervise two workshops simultaneously. Workshops are W: 13:00–13:40, X: 13:30–14:00, and Y: 14:00–14:30. An ending exactly when another workshop starts is not simultaneous. Which assignment is not ruled out?",
        "options": [
            "Lena supervises W; arrives 12:55, leaves 13:35.",
            "Noah supervises X and Y; arrives 13:25, leaves 14:35.",
            "Ola supervises W and X; arrives 12:50, leaves 14:05.",
            "Pavel supervises Y; arrives 14:05, leaves 14:35.",
            "Quinn supervises X; arrives 13:25, leaves 13:55."
        ],
        "ans": 1,
        "expEn": "Step 1: Check each volunteer against the three rules (arrive before start, stay until end, no overlap):\n• Lena (W: 13:00–13:40): leaves at 13:35 < 13:40 -> ruled out.\n• Noah (X: 13:30–14:00, Y: 14:00–14:30): arrives 13:25 < 13:30, leaves 14:35 > 14:30, and X ends at 14:00 right when Y starts (allowed!) -> VALID.\n• Ola (W and X): W (13:00–13:40) and X (13:30–14:00) overlap from 13:30 to 13:40 -> ruled out.\n• Pavel (Y: 14:00–14:30): arrives late at 14:05 -> ruled out.\n• Quinn (X: 13:30–14:00): leaves early at 13:55 -> ruled out.\nStep 2: Only Noah's assignment is allowed (Option B).",
        "expRu": "Шаг 1: Проверим каждого волонтёра по правилам (прийти до начала, уйти не раньше конца, без накладок):\n• Lena (W: 13:00–13:40): уходит в 13:35 — раньше окончания.\n• Noah (X: 13:30–14:00 и Y: 14:00–14:30): приходит в 13:25 (до 13:30), уходит в 14:35 (после 14:30), стык ровно в 14:00 разрешён — ПОДХОДИТ.\n• Ola (W и X): мастер-классы пересекаются с 13:30 до 13:40.\n• Pavel (Y): опаздывает на 5 минут (приходит в 14:05).\n• Quinn (X): уходит раньше (в 13:55 вместо 14:00).\nШаг 2: Единственный допустимый вариант — B.",
        "expIt": "Passaggio 1: Verifichiamo ogni assegnazione rispetto alle tre regole:\n• Lena (W 13:00–13:40) esce alle 13:35 (presto); Ola (W e X) ha sovrapposizione 13:30–13:40; Pavel (Y) arriva alle 14:05 (tardi); Quinn (X) esce alle 13:55 (presto).\n• Noah (X 13:30–14:00 e Y 14:00–14:30) arriva alle 13:25, esce alle 14:35 e il passaggio esatto alle 14:00 è consentito.\nPassaggio 2: L'unica assegnazione valida è B."
    },
    {
        "id": "logic-18-ecb-discount-rate-leap-year",
        "title": "Linear System & Leap Year Constraint (ECB Rate)",
        "q": "Mark carefully analyzed his financial portfolio and found out that every time the European Central Bank (ECB) increases its discount rate by a decimal point his revenue decreases by 100 €. On the other hand, if the ECB lowers its discount rate by a decimal point his revenue increases by 65 €. In February 2012 (leap year) the ECB has not changed the discount rate for 19 days; when it did change the rate, the variation was always of a single decimal point. Assuming the ECB can vary its discount rate only once a day, how many times did it make a positive change in the rate if Mark's revenue increased by 155 € at the end of the month?",
        "options": [
            "4",
            "9",
            "7",
            "3",
            "8"
        ],
        "ans": 3,
        "expEn": "Step 1: Since 2012 was a leap year, February 2012 had 29 days.\nStep 2: The rate did not change for 19 days, so it changed on 29 − 19 = 10 days.\nStep 3: Let p be the number of positive changes (increases); then there were 10 − p negative changes (decreases).\nStep 4: Set up the revenue equation: −100p + 65(10 − p) = 155 -> −100p + 650 − 65p = 155 -> 165p = 495 -> p = 3.",
        "expRu": "Шаг 1: 2012 год — високосный, поэтому в феврале было 29 дней (важная деталь условия!).\nШаг 2: Ставка не менялась 19 дней, значит она менялась ровно 29 − 19 = 10 дней.\nШаг 3: Пусть p — число повышений ставки, тогда понижений было 10 − p.\nШаг 4: Составим уравнение для изменения дохода: −100p + 65(10 − p) = 155 -> 650 − 165p = 155 -> 165p = 495 -> p = 3.",
        "expIt": "Passaggio 1: Il 2012 era bisestile, quindi febbraio aveva 29 giorni.\nPassaggio 2: Il tasso è cambiato per 29 − 19 = 10 giorni.\nPassaggio 3: Sia p il numero di aumenti e 10 − p il numero di riduzioni: −100p + 65(10 − p) = 155 -> 650 − 165p = 155 -> 165p = 495 -> p = 3."
    },
    {
        "id": "logic-19-administrative-board-fractions-overlap",
        "title": "Guaranteed Overlap of Fractional Subsets (Pigeonhole)",
        "q": "A third of the members of the Administrative Board of a company voted in favor of the restructuring plan; three quarters of the members of the same Board voted in favor of the budget approval. Therefore we can be sure that:",
        "options": [
            "at least one member of the Board voted in favor of the budget approval and in favor of the restructuring plan",
            "those who voted in favor of the restructuring plan also voted in favor of the budget approval",
            "no members of the Board voted against the restructuring plan and against the budget approval",
            "some members of the Board voted against the restructuring plan and against the budget approval",
            "those who voted in favor of the budget approval also voted in favor of the restructuring plan"
        ],
        "ans": 0,
        "expEn": "Step 1: Add the fractions of the Board in the two groups: 1/3 + 3/4 = 4/12 + 9/12 = 13/12 > 1.\nStep 2: Because the sum of the two fractions strictly exceeds 1 (100% of the Board), the two groups CANNOT be disjoint: their overlap must be at least 13/12 − 1 = 1/12 of the Board (at least 1 member).\nStep 3: Thus 'at least one member voted in favor of both' MUST be true (Option A). Options B–E are all possible to falsify with a 12-member board.",
        "expRu": "Шаг 1: Сложим доли совета директоров в двух группах: 1/3 + 3/4 = 4/12 + 9/12 = 13/12 > 1.\nШаг 2: Так как сумма долей строго больше 1 (100% совета), эти два множества не могут не пересекаться — их пересечение составляет не меньше 13/12 − 1 = 1/12 совета (как минимум 1 человек).\nШаг 3: Значит, гарантированно верно, что хотя бы один член совета проголосовал за оба решения (вариант A).",
        "expIt": "Passaggio 1: Sommiamo le due frazioni del Consiglio: 1/3 + 3/4 = 13/12 > 1.\nPassaggio 2: Poiché la somma supera l'intero, i due gruppi devono sovrapporsi per almeno 1/12 del Consiglio (almeno un membro).\nPassaggio 3: È quindi certamente vera l'opzione A."
    },
    {
        "id": "logic-20-archaebacteria-doubling-pond",
        "title": "Exponential Doubling Time Shift (Archaebacteria)",
        "q": "Archaebacteria are single-celled organisms that live in ponds and reproduce by fission (i.e. each bacterium splits in two identical organisms). If you put one archaebacterium in a certain pond, it will reproduce by fission once a day; in 30 days, the whole pond surface will be completely covered by bacteria. How many days will it take to cover the whole surface, if we initially put two bacteria in the pond?",
        "options": [
            "30 days",
            "15 days",
            "It depends on the pond surface area",
            "29 days",
            "28 days"
        ],
        "ans": 3,
        "expEn": "Step 1: When starting with 1 bacterium, after Day 1 there are 2 bacteria, and from that state it takes 29 more days (30 − 1) to cover the whole pond.\nStep 2: Starting directly with 2 bacteria simply skips Day 1, so the pond will be completely covered in 29 days (Option D).\n(Classic trap: dividing 30 by 2 to get 15 days assumes linear growth instead of exponential doubling!)",
        "expRu": "Шаг 1: Если начать с 1 бактерии, то через 1 день их станет 2, и с этого момента до полного заполнения пруда останется ровно 29 дней.\nШаг 2: Начав сразу с 2 бактерий, мы просто экономим первый день — пруд заполнится за 29 дней (вариант D).\n(Классическая ловушка — поделить 30 на 2 и выбрать 15 дней.)",
        "expIt": "Passaggio 1: Partendo da 1 batterio, dopo il primo giorno ci sono 2 batteri e servono altri 29 giorni per coprire lo stagno.\nPassaggio 2: Iniziando direttamente con 2 batteri si risparmia esattamente 1 giorno, quindi servono 29 giorni (opzione D)."
    },
    {
        "id": "logic-21-exam-registration-contrapositive",
        "title": "Necessary Condition & Contrapositive (De Morgan's Law)",
        "q": "To successfully register for an exam, it is necessary that each student follows an online procedure or arrives two hours before the exam on the chosen date. This is equivalent to saying that:",
        "options": [
            "if a student does not use the online procedure or does not arrive two hours before the exam, the registration will not be successful",
            "if the registration for the exam is not successful, it means that the student has not followed the online procedure and has not arrived two hours before the exam",
            "it is sufficient to follow the online procedure and to arrive two hours before the exam to register successfully",
            "if a student does not use the online procedure and does not arrive two hours before the exam, the registration will not be successful",
            "if the registration for the exam is not successful, it means that the student has not followed the online procedure"
        ],
        "ans": 3,
        "expEn": "Step 1: Translate 'To achieve R, it is necessary that O or A' into formal logic: R -> (O OR A).\nStep 2: Take the contrapositive, which is always logically equivalent: NOT(O OR A) -> NOT R.\nStep 3: Apply De Morgan's Law to negate the OR: NOT(O OR A) is equivalent to (NOT O) AND (NOT A).\nStep 4: Therefore: 'if a student does not use the online procedure AND does not arrive two hours before the exam, the registration will not be successful' (Option D).",
        "expRu": "Шаг 1: Запишем условие символически: «Для успешной регистрации R необходимо O или A» означает R → (O ИЛИ A).\nШаг 2: Возьмём логически равносильную контрапозицию: НЕ(O ИЛИ A) → НЕ R.\nШаг 3: По закону де Моргана отрицание «ИЛИ» превращается в «И»: (НЕ O) И (НЕ A) → НЕ R.\nШаг 4: То есть если студент не прошёл онлайн-процедуру И не пришёл за два часа до экзамена, регистрация не будет успешной (вариант D).",
        "expIt": "Passaggio 1: «Per R è necessario O oppure A» si scrive R → (O ∨ A).\nPassaggio 2: La contronominale equivalente è ¬(O ∨ A) → ¬R.\nPassaggio 3: Per le leggi di De Morgan, ¬(O ∨ A) equivale a (¬O ∧ ¬A): se lo studente non usa la procedura online E non arriva due ore prima, l'iscrizione non ha successo (opzione D)."
    },
    {
        "id": "logic-22-orange-solution-chemical-deduction",
        "title": "Eliminating Contradictory Scenarios (Chemical Solution)",
        "q": "A chemist is studying an orange-colored solution and realizes that it contains sodium or potassium (or both). She also knows that, if the solution does NOT contain sodium, it must contain iron; and that, if it contains potassium, it contains iodine as well. Which of the proposed scenarios is possible?",
        "options": [
            "The solution contains only sodium",
            "The solution does not contain sodium nor iodine",
            "The solution contains sodium and potassium, but does not contain iodine",
            "The solution contains only potassium and iron",
            "The solution contains only iron and iodine"
        ],
        "ans": 0,
        "expEn": "Step 1: List the three rules:\n(1) Sodium OR Potassium (at least one).\n(2) No Sodium -> Iron.\n(3) Potassium -> Iodine.\nStep 2: Test every scenario:\n• A (only sodium): satisfies (1) since Sodium is present; (2) and (3) are vacuously satisfied -> POSSIBLE!\n• B (no sodium, no iodine): by (1) must have Potassium, then by (3) must have Iodine -> contradiction.\n• C (sodium & potassium, no iodine): violates (3).\n• D (only potassium & iron): has Potassium without Iodine -> violates (3).\n• E (only iron & iodine): violates (1) (neither Sodium nor Potassium).\nStep 3: Only Option A is possible.",
        "expRu": "Шаг 1: Запишем три правила:\n(1) Есть Натрий ИЛИ Калий (хотя бы один).\n(2) Нет Натрия → есть Железо.\n(3) Есть Калий → есть Йод.\nШаг 2: Проверим каждый вариант:\n• A (только натрий): правило (1) выполнено, а (2) и (3) не нарушены — ВОЗМОЖНО!\n• B (нет натрия и нет йода): по (1) обязан быть калий, тогда по (3) обязан быть йод — противоречие.\n• C и D: есть калий, но нет йода — нарушают (3).\n• E: нет ни натрия, ни калия — нарушает (1).\nШаг 3: Единственный возможный сценарий — A.",
        "expIt": "Passaggio 1: Le tre regole sono: (1) Sodio ∨ Potassio; (2) ¬Sodio → Ferro; (3) Potassio → Iodio.\nPassaggio 2: Verifichiamo le opzioni:\n• A (solo sodio): soddisfa tutte e tre le regole -> POSSIBILE.\n• B forza Potassio e quindi Iodio (contraddizione); C e D violano la (3); E viola la (1).\nPassaggio 3: Solo l'opzione A è possibile."
    },
    {
        "id": "logic-23-two-arms-scale-spheres",
        "title": "Balancing a Two-Arm Scale via Algebraic Substitution",
        "q": "We want to balance a two-arms scale by using some spheres with the same size but different weight depending on their color (white, red, or green). The first attempt indicates that 2 white spheres together with 1 red sphere balance 2 red spheres and 1 green sphere exactly. Now we put 1 white sphere, 1 red and 1 green on the left plate of the scale, and 2 white spheres on the right one. Which of the listed actions allows us to balance the scale?",
        "options": [
            "Adding one red sphere on the left plate",
            "The scale is already balanced",
            "Adding one white sphere on the left plate",
            "Adding one green sphere on the right plate",
            "Adding one white sphere on the right plate"
        ],
        "ans": 4,
        "expEn": "Step 1: Translate the first balanced scale into an equation (W = white, R = red, G = green):\n2W + R = 2R + G.\nStep 2: Subtract R from both sides to get the key equivalence: 2W = R + G.\nStep 3: Evaluate the second setup:\n• Left plate: W + R + G = W + (2W) = 3W.\n• Right plate: 2W.\nStep 4: To balance 3W on the left with 2W on the right, we must add 1 white sphere to the right plate (Option E).",
        "expRu": "Шаг 1: Запишем первое равновесие в виде уравнения (W — белый, R — красный, G — зелёный):\n2W + R = 2R + G.\nШаг 2: Уберём по одному красному шарику с обеих чаш: 2W = R + G.\nШаг 3: Посчитаем вес на втором взвешивании:\n• Слева: W + (R + G) = W + 2W = 3W.\n• Справа: 2W.\nШаг 4: Для равновесия нужно добавить 1 белый шарик на правую чашу (вариант E).",
        "expIt": "Passaggio 1: Dal primo equilibrio: 2W + R = 2R + G -> 2W = R + G.\nPassaggio 2: Nel secondo caso, sul piatto sinistro abbiamo W + (R + G) = W + 2W = 3W, mentre sul destro 2W.\nPassaggio 3: Per bilanciare la bilancia occorre aggiungere una sfera bianca sul piatto destro (opzione E)."
    },
    {
        "id": "logic-24-biscuit-iron-nrv-percentage",
        "title": "Scaling Nutritional Reference Values (NRV) per Unit",
        "q": "The table shows the nutritional values printed on a packet of biscuits (some data is missing). The last column indicates the percentage of the Nutritional Reference Values (NRV) of each nutrient for 100 g of product (i.e. the percentage of the suggested daily intake for that nutrient in 100 g of product).<div class=\"q-table-wrap overflow-x-auto my-3 rounded-xl border border-gray-200 dark:border-zinc-700\"><table class=\"q-data-table w-full border-collapse text-xs\"><thead class=\"q-table-head\"><tr><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-left\">Nutritional values for:</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">100 g</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">1 biscuit (8.5 g)</th><th class=\"px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-right\">%NRV (100 g)</th></tr></thead><tbody><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Fats</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">19 g</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Carbohydrates</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">66 g</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">5.6 g</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Fibres</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">2.4 g</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Proteins</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">0.6 g</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Iron</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">2.27 mg</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">18%</td></tr><tr><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-left\">Phosphorus</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">136 mg</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">&nbsp;</td><td class=\"px-3 py-2 border-t border-gray-200 dark:border-zinc-700/80 text-right\">20%</td></tr></tbody></table></div>What percentage of the NRV of iron does one biscuit contain?",
        "options": [
            "Between 15% and 18%",
            "18%",
            "Between 0.1% and 0.2%",
            "Approximately 1.5%",
            "Approximately 2.0%"
        ],
        "ans": 3,
        "expEn": "Step 1: The %NRV scales directly in proportion to the mass of the biscuit.\nStep 2: 100 g provides 18% of the daily NRV of iron. One biscuit weighs 8.5 g, which is 8.5 / 100 = 0.085 of a 100 g serving.\nStep 3: Multiply: 18% × 0.085 = 1.53%, which is approximately 1.5% (Option D).",
        "expRu": "Шаг 1: Процент от суточной нормы (%NRV) прямо пропорционален массе продукта.\nШаг 2: В 100 г печенья содержится 18% суточной нормы железа, а одно печенье весит 8,5 г (то есть 8,5 / 100 = 0,085 от 100 г).\nШаг 3: Умножаем: 18% × 0,085 = 1,53% ≈ 1,5% (вариант D).",
        "expIt": "Passaggio 1: La percentuale del VNR è direttamente proporzionale alla massa.\nPassaggio 2: 100 g forniscono il 18% del VNR di ferro, quindi 1 biscotto da 8,5 g fornisce 18% × (8,5 / 100) = 1,53%, cioè circa 1,5% (opzione D)."
    },
    {
        "id": "logic-25-ten-adults-age-sum-pigeonhole",
        "title": "Average & Pigeonhole Deduction on Integer Ages",
        "q": "The sum of the ages (taken as integer numbers) of ten people of age (i.e. 18 or older) is equal to 380 years. Therefore we can deduce that:",
        "options": [
            "at least one person is 39 years old or older",
            "all ten people are at least 19 years old",
            "all ten people must be younger than 40",
            "if one person is younger than 20, then at least one of the others is older than 40",
            "if one person is older than 40, then at least one of the others is younger than 20"
        ],
        "ans": 3,
        "expEn": "Step 1: Check the average age: 380 / 10 = 38. All ten people could be exactly 38 (which disproves A) or one could be 18 and another 58 (which disproves B and C). Also one could be 41 and the others 37–38 (which disproves E).\nStep 2: Now test Option D: suppose one person is younger than 20 (since ages are integers, that person is at most 19).\nStep 3: Then the remaining 9 people have a combined age of at least 380 − 19 = 361 years.\nStep 4: If all 9 remaining people were ≤ 40, their sum would be at most 9 × 40 = 360 < 361 — impossible! Therefore at least one of the others MUST be older than 40 (Option D).",
        "expRu": "Шаг 1: Средний возраст равен 380 / 10 = 38 лет. Сразу отсеиваем контрпримерами:\n• Все по 38 лет опровергает A.\n• Один 18-летний и один 58-летний опровергают B и C.\n• Один 41-летний и остальные около 37–38 лет опровергают E.\nШаг 2: Проверим D: если один человек младше 20 (то есть ему максимум 19 лет, так как возрасты целые), то сумма возрастов остальных 9 человек не меньше 380 − 19 = 361.\nШаг 3: Если бы все 9 были ≤ 40 лет, их сумма была бы не больше 9 × 40 = 360 < 361 — противоречие! Значит хотя бы один из остальных обязан быть старше 40 (вариант D).",
        "expIt": "Passaggio 1: La media è 380 / 10 = 38: avere dieci persone di 38 anni confuta A; esempi analoghi confutano B, C ed E.\nPassaggio 2: Verifichiamo D: se una persona ha meno di 20 anni (al massimo 19), la somma delle altre 9 è almeno 380 − 19 = 361.\nPassaggio 3: Se tutte le altre 9 avessero al massimo 40 anni, la loro somma sarebbe ≤ 9 × 40 = 360 < 361 (impossibile). Quindi almeno un'altra persona ha più di 40 anni (opzione D)."
    },
    {
        "id": "logic-26-uncle-scrooge-vault-combination",
        "title": "Combinatorial Enumeration with Constraints (Vault Code)",
        "q": "Uncle Scrooge forgot the combination that opens his electronic vault. He only remembers that:<br>• the combination is made by 4 different digits (from 0 to 9)<br>• it does not contain 4<br>• the third digit is half of the fourth<br>• the digits are in ascending order from the first one to the last one<br>What is the minimum number of attempts Uncle Scrooge has to make to be sure to open his vault?",
        "options": [
            "6",
            "4",
            "2",
            "5",
            "3"
        ],
        "ans": 4,
        "expEn": "Step 1: Let the 4 strictly ascending digits be d_1 < d_2 < d_3 < d_4, with d_4 = 2 · d_3 and no digit equal to 4.\nStep 2: List all possible pairs (d_3, d_4) with d_4 = 2 · d_3 ≤ 9:\n• (0, 0) -> digits not different.\n• (1, 2) -> impossible to pick two distinct digits d_1 < d_2 smaller than 1.\n• (2, 4) -> forbidden because 4 is not allowed.\n• (4, 8) -> forbidden because 4 is not allowed.\n• (3, 6) -> VALID! The only possible pair for the last two digits is (3, 6).\nStep 3: Choose two strictly ascending digits d_1 < d_2 from {0, 1, 2}: there are C(3, 2) = 3 choices — (0, 1), (0, 2), and (1, 2), giving 0136, 0236, and 1236.\nStep 4: To be 100% sure to open the vault in the worst case, he needs 3 attempts (Option E).",
        "expRu": "Шаг 1: Пусть 4 строго возрастающие цифры — это d_1 < d_2 < d_3 < d_4, где d_4 = 2 · d_3 и цифра 4 запрещена.\nШаг 2: Переберём все возможные пары (d_3, d_4) при d_4 ≤ 9:\n• (1, 2) — перед 1 нельзя поставить две разные цифры.\n• (2, 4) и (4, 8) — запрещены, так как содержат 4.\n• (3, 6) — единственная подходящая пара!\nШаг 3: Перед тройкой нужно выбрать две разные цифры в порядке возрастания из {0, 1, 2}. Это C(3, 2) = 3 комбинации: 0136, 0236 и 1236.\nШаг 4: Чтобы гарантированно открыть сейф, достаточно 3 попыток (вариант E).",
        "expIt": "Passaggio 1: Le 4 cifre sono strettamente crescenti d_1 < d_2 < d_3 < d_4, con d_4 = 2 · d_3 e senza la cifra 4.\nPassaggio 2: Tra le coppie (d_3, d_4) con d_4 = 2 · d_3 ≤ 9: (1,2) non lascia spazio a due cifre minori di 1; (2,4) e (4,8) contengono il 4; resta solo (3, 6).\nPassaggio 3: Le prime due cifre vanno scelte in {0, 1, 2} in ordine crescente: C(3, 2) = 3 combinazioni possibili (0136, 0236, 1236).\nPassaggio 4: Servono al minimo 3 tentativi per avere la certezza (opzione E)."
    },
    {
        "id": "logic-27-three-traits-contrapositive",
        "title": "Contrapositive of Multi-Trait Implication",
        "q": "A sample of a certain population is tested for three traits A, B and C. The results show that all people with trait A also have traits B and C.<br>Based on this information, we can infer that:",
        "options": [
            "A person with trait B or C certainly has trait A",
            "A person with both traits B and C certainly has trait A",
            "A person without trait A certainly does not have both traits B and C",
            "A person without trait B certainly does not have trait A",
            "A person who have trait B or trait C certainly does not have trait A."
        ],
        "ans": 3,
        "expEn": "Step 1: Write the given rule as an implication: Has A -> (Has B AND Has C).\nStep 2: Take the contrapositive: NOT(Has B AND Has C) -> NOT(Has A), which means if someone lacks B or lacks C, they cannot have A.\nStep 3: Even stronger: if someone lacks B (Option D), they certainly do not have both B and C, so they certainly do not have trait A.\nStep 4: Why the other options fail:\n• A and B reverse the implication (having B and/or C does not force having A).\n• C negates A rather than B/C.\n• E says having B or C forbids A, which is false.",
        "expRu": "Шаг 1: Запишем условие в виде импликации: признак A → (признак B И признак C).\nШаг 2: Если у человека нет признака B (вариант D), у него заведомо нет пары «B и C» одновременно, а значит и признака A у него точно быть не может (контрапозиция).\nШаг 3: Почему остальные варианты неверны:\n• A и B разворачивают импликацию в обратную сторону: наличие B и/или C не гарантирует A.\n• C переворачивает следствие в посылку.\n• E утверждает, что при наличии B или C не может быть A — это не следует из условия.",
        "expIt": "Passaggio 1: Scriviamo la regola come implicazione: A → (B E C).\nPassaggio 2: Per contronominale, chi non ha B (opzione D) non può avere insieme B e C, quindi non ha certamente il tratto A.\nPassaggio 3: Le altre opzioni invertono l'implicazione (A e B), negano la tesi invece dell'ipotesi (C) o introducono un divieto non previsto (E)."
    },
    {
        "id": "logic-28-hospital-confirmatory-test-fever",
        "title": "Existential Deduction from Universal & Partial Premises",
        "q": "In a hospital, every patient sent for a confirmatory diagnostic test is classified as a patient with suspected infection, and some patients sent for a confirmatory test have no fever.<br>Which conclusion must be true?",
        "options": [
            "Some patients with no fever are classified as having a suspected infection",
            "Every patient classified as having a suspected infection has no fever",
            "Some patients with a positive screening result are sent for a confirmatory test",
            "No patient with a fever is sent for a confirmatory test",
            "Every patient with no fever is classified as having a suspected infection"
        ],
        "ans": 0,
        "expEn": "Step 1: From the two premises, there is at least one patient who (1) was sent for a confirmatory test and (2) has no fever.\nStep 2: Because EVERY patient sent for a confirmatory test is classified as having a suspected infection, that same patient (or patients) is ALSO classified as having a suspected infection.\nStep 3: Thus 'Some patients with no fever are classified as having a suspected infection' MUST be true (Option A).\nStep 4: B and E overgeneralize 'some' into 'every'; C and D bring in unstated assumptions (screening results or fever presence).",
        "expRu": "Шаг 1: Из двух посылок следует, что существует хотя бы один пациент, направленный на подтверждающий тест и не имеющий температуры.\nШаг 2: Так как КАЖДЫЙ пациент, направленный на этот тест, относится к группе с подозрением на инфекцию, этот пациент тоже попадает в эту классификацию.\nШаг 3: Значит гарантированно верно 'Some patients with no fever are classified as having a suspected infection' (вариант A).\nШаг 4: B и E подменяют «некоторые» на «каждый», а C и D опираются на факты, которых нет в условии.",
        "expIt": "Passaggio 1: Esiste almeno un paziente inviato al test di conferma che non ha febbre.\nPassaggio 2: Poiché ogni paziente inviato al test è classificato con sospetta infezione, vale 'Some patients with no fever are classified as having a suspected infection' (opzione A).\nPassaggio 3: B ed E generalizzano indebitamente a «tutti», mentre C e D introducono ipotesi non date."
    },
    {
        "id": "logic-29-geochemistry-researchers-chain",
        "title": "Existential Chain (Geochemistry & Water-Safety)",
        "q": "All geochemistry researchers are field-trained. Some field-trained researchers are not certified divers. Every field-trained researcher who is not a certified diver has completed water-safety training.<br>Which statement must be true?",
        "options": [
            "Every geochemistry researcher has completed water-safety training.",
            "No certified diver has completed water-safety training.",
            "Some researchers have completed water-safety training.",
            "Some geochemistry researchers are not certified divers.",
            "Every field-trained researcher is a geochemistry researcher."
        ],
        "ans": 2,
        "expEn": "Step 1: Take the second and third premises together: some field-trained researchers are not certified divers, and every such researcher has completed water-safety training.\nStep 2: Therefore there exists at least one researcher who has completed water-safety training -> 'Some researchers have completed water-safety training' MUST be true (Option C).\nStep 3: Why the traps fail:\n• A assumes only non-divers are field-trained.\n• B assumes certified divers cannot have water-safety training.\n• D assumes the non-divers belong specifically to geochemistry.\n• E reverses the first universal statement.",
        "expRu": "Шаг 1: Соединим вторую и третью посылки: некоторые полевые исследователи не имеют сертификата дайвера, и каждый такой исследователь прошёл курс безопасности на воде.\nШаг 2: Значит как минимум один исследователь точно прошёл курс безопасности на воде — 'Some researchers have completed water-safety training' (вариант C).\nШаг 3: Почему остальные неверны:\n• A неверно, так как часть исследователей могут быть сертифицированными дайверами без этого курса.\n• B не запрещает дайверам проходить курс безопасности на воде.\n• D не гарантирует, что «не-дайверы» — именно геохимики.\n• E разворачивает первую посылку задом наперёд.",
        "expIt": "Passaggio 1: Alcuni ricercatori sul campo non sono sub certificati e ognuno di loro ha completato il corso di sicurezza in acqua.\nPassaggio 2: Ne segue che almeno un ricercatore ha completato il corso -> 'Some researchers have completed water-safety training' (opzione C).\nPassaggio 3: Le altre opzioni forzano conclusioni non garantite oppure invertono le premesse."
    },
    {
        "id": "logic-30-wildlife-reserve-counterexample",
        "title": "Identifying a Counterexample to a Universal Claim",
        "q": "A wildlife reserve classifies species as follows: lynx is nocturnal and protected, owl is nocturnal and protected, badger is nocturnal and not protected, deer is not nocturnal and protected, and hare is neither nocturnal nor protected.<br>Which species is a counterexample to the statement \"Every nocturnal species is protected\"?",
        "options": [
            "Lynx",
            "Owl",
            "Badger",
            "Deer",
            "Hare"
        ],
        "ans": 2,
        "expEn": "Step 1: A counterexample to 'Every nocturnal species is protected' must satisfy TWO conditions at once: (1) it IS nocturnal, and (2) it is NOT protected.\nStep 2: Check the species:\n• Lynx and Owl: nocturnal and protected (fit the rule, not counterexamples).\n• Badger: nocturnal AND not protected -> exact counterexample (Option C).\n• Deer: not nocturnal.\n• Hare: neither nocturnal nor protected.",
        "expRu": "Шаг 1: Контрпример к утверждению «Каждый ночной вид находится под охраной» должен одновременно быть (1) ночным и (2) не находиться под охраной.\nШаг 2: Проверим виды из списка:\n• Рысь (Lynx) и сова (Owl) ночные и охраняемые — правило не нарушают.\n• Барсук (Badger) ночной, но не охраняемый — точный контрпример (вариант C).\n• Олень (Deer) не ночной; заяц (Hare) ни ночной, ни охраняемый.",
        "expIt": "Passaggio 1: Un controesempio a «Ogni specie notturna è protetta» deve essere notturno ma NON protetto.\nPassaggio 2: Lince e gufo sono protetti; cervo non è notturno; lepre non è né notturna né protetta.\nPassaggio 3: Solo Badger (tasso) è notturno e non protetto (opzione C)."
    },
    {
        "id": "logic-31-sports-club-set-difference-a-minus-b",
        "title": "Set Difference (A \\ B)",
        "q": "At a sports club, the 12 members are Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia, Hana, Ivan, Luca, Mei and Noor. Set A contains members who borrowed equipment in May: Ana, Bruno, Chiara, Diego, Elena, Farid and Giulia. Set B contains members whose equipment was returned late: Bruno, Elena, Hana and Ivan.<br>Which list is exactly A minus B?",
        "options": [
            "{Bruno, Elena, Hana, Ivan}",
            "{Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia, Hana, Ivan}",
            "{Bruno, Elena}",
            "{Ana, Chiara, Diego, Farid, Giulia}",
            "{Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia}"
        ],
        "ans": 3,
        "expEn": "Step 1: The set difference A \\ B ('A minus B') consists of all elements that belong to A and DO NOT belong to B.\nStep 2: Start with A = {Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia} and remove any member present in B = {Bruno, Elena, Hana, Ivan}.\nStep 3: Bruno and Elena are removed, leaving {Ana, Chiara, Diego, Farid, Giulia} (Option D). (Hana and Ivan are in B, not in A, so they do not appear in A \\ B.)",
        "expRu": "Шаг 1: Разность множеств A \\ B («A без B») включает элементы, которые входят в A и НЕ входят в B.\nШаг 2: Берём A = {Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia} и убираем оттуда тех, кто есть в B = {Bruno, Elena, Hana, Ivan}.\nШаг 3: Вычёркиваем Bruno и Elena, остаётся {Ana, Chiara, Diego, Farid, Giulia} (вариант D). Hana и Ivan в A не входили, поэтому их в разности нет.",
        "expIt": "Passaggio 1: La differenza insiemistica A \\ B contiene gli elementi di A che NON appartengono a B.\nPassaggio 2: Da A = {Ana, Bruno, Chiara, Diego, Elena, Farid, Giulia} rimuoviamo Bruno ed Elena (presenti in B).\nPassaggio 3: Restano {Ana, Chiara, Diego, Farid, Giulia} (opzione D)."
    },
    {
        "id": "logic-32-science-fair-negation-each",
        "title": "Negating a Universal Statement ('Each ...')",
        "q": "During the science fair, the statement \"Each project included a volcano experiment\" is false.<br>What can we conclude about the projects in the science fair?",
        "options": [
            "None of the projects included a volcano experiment.",
            "All projects included a volcano experiment and another experiment.",
            "Some projects did not include a volcano experiment.",
            "Every project was solely a volcano experiment.",
            "The projects included at least two different experiments."
        ],
        "ans": 2,
        "expEn": "Step 1: The negation of 'Every/Each X has property P' is 'At least one (some) X does not have property P'.\nStep 2: Since 'Each project included a volcano experiment' is false, at least one project did NOT include a volcano experiment -> Option C ('Some projects did not include a volcano experiment').\nStep 3: Option A ('None') is too strong — some projects could still have a volcano experiment while at least one lacks it.",
        "expRu": "Шаг 1: Отрицание утверждения «Каждый объект обладает свойством P» — это «Хотя бы один (некоторые) объект не обладает свойством P».\nШаг 2: Раз «Каждый проект включал эксперимент с вулканом» ложно, хотя бы один проект его не включал — вариант C ('Some projects did not include a volcano experiment').\nШаг 3: Вариант A («Ни один») слишком силён: часть проектов могла содержать эксперимент с вулканом, но хотя бы один — нет.",
        "expIt": "Passaggio 1: Negare «Ogni progetto includeva l'esperimento del vulcano» significa che esiste almeno un progetto che NON lo includeva.\nPassaggio 2: Questo corrisponde a 'Some projects did not include a volcano experiment' (opzione C), mentre 'None' (A) è troppo forte."
    },
    {
        "id": "logic-33-donuts-not-all-equivalence",
        "title": "Equivalent Phrasing of 'Not All'",
        "q": "The statement \"Not all donuts come out with a hole\" is equivalent to which of the following statements?",
        "options": [
            "Some donuts do not come out with a hole",
            "Not everything with a hole is a donut",
            "Not everything without a hole is a donut",
            "All donuts come out with no hole",
            "Some donuts are better than others"
        ],
        "ans": 0,
        "expEn": "Step 1: In formal logic, 'Not all S are P' (¬∀x(S(x) -> P(x))) is logically equivalent to 'Some S are not P' (∃x(S(x) ∧ ¬P(x))).\nStep 2: Applying this directly to donuts and holes gives 'Some donuts do not come out with a hole' (Option A).\nStep 3: Option D ('All donuts have no hole') is stronger than needed; Options B and C talk about other objects with/without holes.",
        "expRu": "Шаг 1: В логике высказывание «Не все S являются P» равносильно «Некоторые S не являются P».\nШаг 2: Для пончиков и дырок получаем 'Some donuts do not come out with a hole' (вариант A).\nШаг 3: Вариант D («У всех нет дырки») избыточно силён, а B и C меняют субъект высказывания.",
        "expIt": "Passaggio 1: In logica, «Non tutti i S sono P» equivale a «Alcuni S non sono P».\nPassaggio 2: Otteniamo quindi 'Some donuts do not come out with a hole' (opzione A)."
    },
    {
        "id": "logic-34-office-computers-not-all-latest-os",
        "title": "Consequence of False Universal Claim (Office OS)",
        "q": "Given that the statement \"All computers in the office run the latest operating system\" is false, we can affirm that in the office:",
        "options": [
            "No computer runs the latest operating system.",
            "Only one computer runs the latest operating system.",
            "All computers run an outdated operating system.",
            "At least one computer does not run the latest operating system.",
            "Every computer runs a different operating system."
        ],
        "ans": 3,
        "expEn": "Step 1: Saying 'All computers run the latest OS' is FALSE means it is not the case that every single computer runs it.\nStep 2: Therefore there must be at least one computer that does NOT run the latest OS -> 'At least one computer does not run the latest operating system' (Option D).\nStep 3: A and C require zero computers with the latest OS, which is not forced; B and E are arbitrary.",
        "expRu": "Шаг 1: Если утверждение «Все компьютеры в офисе работают на последней ОС» ложно, значит не каждый компьютер на ней работает.\nШаг 2: Следовательно, хотя бы один компьютер не работает на последней ОС — 'At least one computer does not run the latest operating system' (вариант D).\nШаг 3: Варианты A и C требуют, чтобы таких компьютеров не было вообще, а B и E ниоткуда не следуют.",
        "expIt": "Passaggio 1: Se «Tutti i computer usano l'ultimo OS» è falsa, allora almeno un computer non usa l'ultimo OS.\nPassaggio 2: La conclusione certa è quindi l'opzione D ('At least one computer does not run the latest operating system')."
    },
    {
        "id": "logic-35-badge-codes-length-and-digits",
        "title": "Conjunctive Filter on Alphanumeric Strings",
        "q": "An access-control rule says that a badge code passes inspection when it contains more than four characters and at least three digits.<br>Choose the line in which all four codes pass inspection.",
        "options": [
            "Q7M3 - AB123 - R8ST - K4P6",
            "LM4567 - N8P901 - QR678 - S12T34",
            "A1B2 - CD789 - E6FG - H123J",
            "UV123 - W4XYZ - AB678 - C123D",
            "FG456 - H7IJK - L2M3 - NOP890"
        ],
        "ans": 1,
        "expEn": "Step 1: Every code in the winning line must satisfy BOTH: (1) length > 4 characters (so ≥ 5 chars) AND (2) count of digits ≥ 3.\nStep 2: Check Option B (LM4567 - N8P901 - QR678 - S12T34):\n• LM4567: 6 chars (> 4), 4 digits (≥ 3) ✓\n• N8P901: 6 chars (> 4), 4 digits (≥ 3) ✓\n• QR678: 5 chars (> 4), 3 digits (≥ 3) ✓\n• S12T34: 6 chars (> 4), 4 digits (≥ 3) ✓.\nStep 3: Every other option contains at least one code with ≤ 4 characters or < 3 digits (e.g. Q7M3 has 4 chars; W4XYZ has 1 digit; H7IJK has 1 digit). Thus Option B is correct.",
        "expRu": "Шаг 1: Каждый код в верной строке должен одновременно иметь (1) больше 4 символов (то есть ≥ 5) И (2) не меньше 3 цифр.\nШаг 2: Проверим вариант B (LM4567 - N8P901 - QR678 - S12T34):\n• LM4567: 6 символов, 4 цифры ✓\n• N8P901: 6 символов, 4 цифры ✓\n• QR678: 5 символов, 3 цифры ✓\n• S12T34: 6 символов, 4 цифры ✓.\nШаг 3: В остальных строках хотя бы один код не проходит (например, Q7M3 — 4 символа, W4XYZ и H7IJK — по 1 цифре). Ответ: B.",
        "expIt": "Passaggio 1: Ogni codice deve avere più di 4 caratteri (almeno 5) E almeno 3 cifre.\nPassaggio 2: Nell'opzione B (LM4567 - N8P901 - QR678 - S12T34) tutti e quattro i codici soddisfano entrambi i requisiti (lunghezze 6, 6, 5, 6 e cifre 4, 4, 3, 4).\nPassaggio 3: Tutte le altre righe contengono almeno un codice non valido. Risposta B."
    }
];
