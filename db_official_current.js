// New official sample assembled from the user's photos, starting with Reading.
// Keep the photographed wording and answer order. Answers are reasoned from the
// passages, not copied from the options selected in the photographs.
// Replace textbook supplements as the user supplies the remaining sections.
window.OFFICIAL_SAMPLE_TEST = (() => {
    const reading = [
        {
            id: 'official-photos-reading-01',
            title: 'The Diamond Market',
            sourceFile: '20261119_213536.jpg',
            passage: "Discoveries presented a challenge for the industry: thanks to the South African discoveries, the worldwide supply of diamonds had increased by orders of magnitude, and De Beers owned up to 90 percent of the world’s diamonds. That put the company in the delicate position of somehow upholding the gems’ monetary value and their reputation as luxury items despite a glut of the gems, especially in the early 20th century as the World Wars and Great Depression dramatically reduced demand in Europe. (E. Blakemore, Are diamonds really ‘forever’?, National Geographic, March 21, 2024)",
            q: 'What is implicitly conveyed, in the text, about the impact of the South African discoveries on the diamond market?',
            options: [
                'They caused a significant increase in diamond prices',
                'They improved the economic conditions for diamond producers',
                'They resulted in a decrease in De Beers’ market share',
                'They led to threaten the value of diamonds as luxury goods',
                'They led to a drop in the overall quality of diamonds'
            ],
            ans: 3,
            expEn: 'The discoveries greatly increased supply. The resulting glut made it difficult to uphold both the monetary value of diamonds and their reputation as luxury items. The text does not say their quality declined or that De Beers lost market share.',
            expRu: 'Открытия резко увеличили предложение алмазов. Избыток поставил под угрозу их денежную стоимость и репутацию предметов роскоши. О снижении качества или доли De Beers в тексте не говорится.'
        },
        {
            id: 'official-photos-reading-02',
            title: 'Matisse’s Creative Slump',
            sourceFile: '20261119_213645.jpg',
            passage: 'In 1930, Henri Matisse, one of the giants of 20th-Century art, found himself in a discouraging creative slump. At the age of 60, the painter had been living in Nice, France, for 13 years, after spending years in Paris as an enfant terrible of the city’s avant garde art world. Isolated from the buzz of the Paris painting scene, Matisse focused on depicting alluring female models in interior studio setups, using vivid patterns and sparkling colours lit by the Mediterranean light. As he fell into a stylistic repetition, some critics, along with Matisse himself, wondered if the once-radical artist had lost his edge. «I have sat down several times to do some [painting]», he wrote to his daughter, Marguerite, in 1929. «But in front of the canvas, I am at a loss for ideas». (D. Bernard, Matisse’s The Dance: The masterpiece that changed history, BBC, January 19, 2023)',
            q: 'What is the focus of the text?',
            options: [
                'Matisse’s painting stagnation',
                'Matisse’s Parisian years',
                'Matisse’s incredible talent',
                'Matisse’s life as a landscape painter',
                'Matisse’s early life'
            ],
            ans: 0,
            expEn: 'The passage opens with Matisse’s creative slump and develops it through stylistic repetition, criticism and his own admission that he had no ideas. Paris and his earlier career provide background.',
            expRu: 'Главная тема — творческий застой Матисса: повторение стиля, сомнения критиков и признание художника, что у него нет идей. Парижский период служит лишь фоном.'
        },
        {
            id: 'official-photos-reading-03',
            title: 'Lion Conservation',
            sourceFile: '20261119_213805.jpg',
            passage: 'Conservation organizations are working to change attitudes toward lions through compensation initiatives. Some of these models offer communities financial rewards when their local lion populations rise, while others pay farmers to replace their livestock that have been killed by lions. Other conservationists have focused on creating protected areas for lions. In Botswana’s Selinda area, only a single lioness and her cub lived there when the land was turned into a protected reserve and photographic tourism camp. Now about a hundred lions roam the reserve. In Mozambique’s Zambezi Delta, where the effects of a protracted civil war caused lion numbers to plummet, the largest-ever lion translocation project brought in 24 lions from South Africa in 2018—they’re now settled in and starting to have cubs. (African Lion, National Geographic)',
            q: 'Which initiative by conservation organizations is excluded from the text?',
            options: [
                'Creating tourism camps on the lands populated by lions',
                'Turning land into protected reserves for lions',
                'Compensating farmers whose cattle were killed by lions',
                'Moving lions from other regions to sparsely populated regions',
                'Educating farmers on how to keep lions away without killing them'
            ],
            ans: 4,
            expEn: 'Tourism camps, protected reserves, compensation for livestock losses and translocation are all mentioned. The passage does not mention teaching farmers non-lethal ways to keep lions away.',
            expRu: 'В тексте перечислены туристические лагеря, заповедники, компенсация за погибший скот и переселение львов. Обучение фермеров способам отпугивания львов без их убийства не упоминается.'
        },
        {
            id: 'official-photos-reading-04',
            title: 'The Outer Reef',
            sourceFile: '20261119_214024.jpg',
            passage: 'The laid-back town of Port Douglas — an hour’s drive north of Cairns along the coastal highway — is a good jumping-off point for family tours of the reef. The Low Isles coral cays are an easier outing for smaller children, but older kids should head to the outer reef for snorkelling with clearer waters, more varied sea life and rich coral gardens. Beyond the shoals of multicoloured fish, families might spy sea turtles, giant clams and reef sharks. Try Sailaway, which runs boat tours accompanied by marine biologists. All ages are catered for, as long as children can swim. (P. Riddel, Why North Queensland is the ultimate Australian family adventure, National Geographic, March 6, 2024)',
            q: 'What is one advantage of visiting the outer reef according to the text?',
            options: [
                'It has calmer waters, making it safer for younger children',
                'It is closer to Port Douglas than the Low Isles',
                'It is the only location where you can see multicoloured fish',
                'It is less crowded compared to other parts of the reef',
                'It offers clearer waters for better snorkelling experiences'
            ],
            ans: 4,
            expEn: 'The passage explicitly recommends the outer reef for snorkelling with clearer waters. It does not claim that it is closer, less crowded or the only place to see colourful fish. The Low Isles, rather than the outer reef, are suggested for smaller children.',
            expRu: 'Автор прямо отмечает более прозрачную воду на внешнем рифе, подходящую для снорклинга. Близость, отсутствие толп и исключительность разноцветных рыб не заявлены. Для маленьких детей рекомендованы Low Isles.'
        },
        {
            id: 'official-photos-reading-05',
            title: 'Technology and Scientific Research',
            sourceFile: '20261119_214027.jpg',
            passage: 'New technology, especially during the past century, began to draw attention to fresh areas for scientific investigation. Marconi’s transmission of trans-Atlantic radio signals led to the discovery of the Heaviside layer of the ionosphere. Attempts to improve the design of electric motors through measurement of electrical quantities and mathematical analysis stimulated work on differential equations. Engineers’ studies of the elasticity of materials provoked physicists into thinking about the possibility that the ‘ether’ was an elastic medium which transmitted light. (P. L. Gardner, The Relationship between Technology and Science: Some Historical and Philosophical Reflections. Part II, International Journal of Technology and Design Education 5, 1995)',
            q: 'How is the relationship between scientific research and technological development described in the text?',
            options: [
                'Science and technology usually advance at the same rhythm',
                'Technological research is more fast-paced than scientific research',
                'New technologies stimulated research and opened up new scientific fields',
                'Scientific research struggles to keep up with advances in technologies',
                'Academic research finds concrete application in technology'
            ],
            ans: 2,
            expEn: 'The opening sentence states the central relationship: new technology drew attention to new areas of scientific investigation. Radio transmission, electric motors and elasticity studies illustrate technology stimulating science.',
            expRu: 'Первое предложение формулирует основную мысль: новые технологии открывали направления научных исследований. Радиосвязь, электродвигатели и изучение упругости — примеры влияния техники на науку.'
        },
        {
            id: 'official-photos-reading-06',
            title: 'A Cartography of Steel and Glass',
            sourceFile: '20261119_214211.jpg',
            passage: 'Skyscrapers are at their most perfect at night, full-fledged dreams of modernity that erase nature and replace it with a new landscape wrought of artifice, a cartography of steel and glass and light. But people live in them for the same reason that they travel to wild places: to escape the city. The highest buildings raise you above the mess and chaos of life at street level; they also raise you into something else. The sky may seem like an empty place, just as we once thought the deep ocean to be a lifeless void. But like the ocean, this is a vast habitat full of life — bats and birds, flying insects, spiders, windblown seeds, microbes, drifting spores. The more I stare at the city across miles of dusty, uplit air, the more I begin to think of these supertall buildings as machines that work like deep-sea submersibles, transporting us to inaccessible realms we cannot otherwise explore. (H. Macdonald, High Rise, 2020)',
            q: 'Which of the following is the best synonym for «cartography» as it is used in this context?',
            options: ['Reality', 'Design', 'Travel', 'Habitat', 'Nature'],
            ans: 1,
            expEn: 'Here “cartography” is used figuratively for the designed arrangement of the artificial landscape made of steel, glass and light. Of the listed words, “design” best captures this sense; “habitat” describes the sky later in the passage.',
            expRu: 'Здесь cartography — образное обозначение устройства, рисунка искусственного городского ландшафта из стали, стекла и света. Ближайший вариант — design. Слово habitat далее характеризует не городскую композицию, а небо как среду обитания.'
        },
        {
            id: 'official-photos-reading-07',
            title: 'The Florida Keys',
            sourceFile: '20261119_214239.jpg',
            passage: 'A 125-mile-long archipelago at the southernmost tip of the US, the Florida Keys are made up of around 1,700 laid-back islands. Stretching like a string of pearls across the teal waters of the Gulf of Mexico, the Keys are best known for sandy beaches and bohemian culture. Beyond sun-worshipping and sipping rum runners (the area’s signature cocktail), there are also boundless activities for outdoor enthusiasts keen to explore this palm-fringed paradise. From snorkelling and sailing to biking and kayaking, the Keys offer a multitude of fun ways to inject adventure into a classic Florida holiday. (P. Jones, The Top 3 adventures in the Florida Keys & Key West, National Geographic, March 3, 2024)',
            q: 'What does the phrase «palm-fringed paradise» refer to in the text?',
            options: [
                'The outdoor activities',
                'The signature cocktail',
                'The sandy beaches',
                'The Gulf of Mexico',
                'The Florida Keys'
            ],
            ans: 4,
            expEn: '“This palm-fringed paradise” refers back to the Florida Keys, the archipelago being described. The activities and beaches are features of the destination, not the complete referent.',
            expRu: 'Выражение «этот рай, окаймлённый пальмами» относится к описываемому архипелагу Florida Keys. Пляжи и развлечения — лишь его особенности.'
        },
        {
            id: 'official-photos-reading-08',
            title: 'Winsett’s Real Calling',
            sourceFile: '20261119_214404.jpg',
            passage: 'Winsett was not a journalist by choice. He was a pure man of letters, untimely born in a world that had no need of letters; but after publishing one volume of brief and exquisite literary appreciations, of which one hundred and twenty copies were sold, thirty given away, and the balance eventually destroyed by the publishers (as per contract) to make room for more marketable material, he had abandoned his real calling, and taken a sub-editorial job on a women’s weekly, where fashion-plates and paper patterns alternated with New England love-stories and advertisements of temperance drinks. (E. Wharton, The Age of Innocence, 1920)',
            q: 'What is conveyed by the text about Winsett?',
            options: [
                'That he had always been fascinated by love stories and fashion-plates',
                'That his ambitions were hindered by his family for many years',
                'That his book did not reach a wide audience, despite editorial efforts',
                'That his real calling was to work as a publisher, but he could not pursue it',
                'That he did not want to become a journalist but needed the job'
            ],
            ans: 4,
            expEn: 'The first sentence says journalism was not his choice. After his literary book sold poorly, he abandoned his real calling for a sub-editorial job. Option C adds editorial efforts that the passage never mentions.',
            expRu: 'В начале прямо сказано, что журналистика не была его выбором. После слабых продаж книги он оставил литературное призвание и устроился в журнал. Вариант C добавляет не упомянутые в тексте редакционные усилия.'
        },
        {
            id: 'official-photos-reading-09',
            title: 'Maine’s Lobsters',
            sourceFile: '20261119_214531.jpg',
            passage: 'Maine lobstermen have experienced a climate-driven lobster boom. That’s because climate change has been warming the Gulf of Maine more than three times faster than 99 percent of the ocean. Warmer waters initially meant more lobster, but by 2050 conditions may become challenging for lobsters to survive in. «They can stand quite a heat, but I don’t think they particularly like it», Lennie Young, an eighth-generation lobsterman from Corea, Maine says. «It’s just a waterborne bug, but it keeps you guessing. It doesn’t always do what you expect it to do». (C. Radke Stevens, Is climate change putting lobster roll in jeopardy?, National Geographic, July 24, 2024)',
            q: 'According to the text, what does «waterborne bug» refer to?',
            options: ['Aquatic insects', 'Lobstermen', 'Lobsters', 'Warmer waters', 'A climate-driven lobster boom'],
            ans: 2,
            expEn: 'The speaker is discussing lobsters, their response to heat and their unpredictable behaviour. “A waterborne bug” is his informal description of a lobster, not a separate aquatic insect.',
            expRu: 'Рыбак говорит об омарах, их реакции на тепло и непредсказуемом поведении. Waterborne bug — его разговорное обозначение омара, а не отдельного водного насекомого.'
        },
        {
            id: 'official-photos-reading-10',
            title: 'Choking under Pressure',
            sourceFile: '20261119_214637.jpg',
            passage: 'Have you ever been in a high-stakes situation in which you needed to perform but completely bombed? You’re not alone. Experiments in monkeys reveal that ‘choking’ under pressure is linked to a drop in activity in the neurons that prepare for movement. (...) The team set up a computer task in which rhesus monkeys received a reward after quickly and accurately moving a cursor over a target. Each trial gave the monkeys cues as to whether the reward would be small, medium-sized, large or ‘jackpot’. Jackpot rewards were rare and unusually big, creating a high-stakes, high-reward situation. (J. Coleman, Why do we crumble under pressure? Science has the answer, Nature, September 12, 2024)',
            q: 'With which word could «drop» be replaced within the given text?',
            options: ['Modification', 'Bead', 'Visit', 'Reduction', 'Advantage'],
            ans: 3,
            expEn: '“A drop in activity” means a decrease or reduction in activity. The other meanings of “drop”, such as a bead of liquid or a short visit, do not fit this context.',
            expRu: 'A drop in activity означает снижение активности, то есть reduction. Значения «капля» и «короткий визит» здесь не подходят.'
        }
    ].map((question) => ({ ...question, sourceKind: 'photo', answerSource: 'reasoned-from-passage' }));

    const math = [
        ['Equilateral triangle ABC has side 2 cm. D,E,F are midpoints of AB,BC,AC. Area of rhombus DECF?', ['√3 cm²','√2 cm²','2 cm²','1/√3 cm²','√3/2 cm²'], 4, 'The whole triangle area is √3 cm² and the rhombus is half of it.', 'Площадь всего треугольника равна √3 см², а ромб составляет её половину.'],
        ['How many Cartesian points satisfy (x+y)²=1, x²+y²=1 and x+y≤0?', ['One','Zero','Four','Two','Infinite'], 3, 'The equations give xy=0 and x+y=-1, yielding two points.', 'Получаем xy=0 и x+y=-1, то есть две точки.'],
        ['For distinct real cubic polynomials p and q, which is certainly correct?', ['deg(p+q)=3, deg(pq)=3','deg(p+q)=3, deg(pq)≤6','deg(p+q)=6, deg(pq)≤6','deg(p+q)=6, deg(pq)≤9','deg(p+q)≤3, deg(pq)=6'], 4, 'The sum has degree at most 3 and the product has degree 6.', 'Сумма имеет степень не выше 3, произведение — степень 6.'],
        ['If 0.35a = 0.2b, express b in terms of a.', ['0.0175a','175a','1.75a','17.5a','0.175a'], 2, 'Divide by 0.2 to get b=1.75a.', 'Делим на 0,2 и получаем b=1,75a.'],
        ['If log₄2=a and log₄3=b, what is log₄24?', ['3a+b','4ab','3ab','1+2b','b/(3a)'], 0, '24=2³·3, so the logarithm is 3a+b.', '24=2³·3, поэтому логарифм равен 3a+b.'],
        ['For x>0 and f(x)=log₁₀x, what is f(10·x⁻²)?', ['−2f(x)','2−2f(x)','1/f(x)','1−2f(x)','1/(2f(x))'], 3, 'log(10x⁻²)=1−2log x.', 'log(10x⁻²)=1−2log x.'],
        ['The system x+2y=3, 2x+ay=4 has no real solutions for which a?', ['only a=2','every a','only a=4','only a=0','a≠0'], 2, 'At a=4 the equations have proportional left sides but inconsistent constants.', 'При a=4 левые части пропорциональны, а свободные члены несовместимы.'],
        ['How many delegations can be formed by choosing 4 of 6 rowers?', ['5','15','720','4','6'], 1, 'The number is C(6,4)=15.', 'Количество равно C(6,4)=15.'],
        ['Shares A, B and C initially have the same price. They fall by 10%, 20%, 30% respectively in year one and 30%, 20%, 10% in year two. Which is highest now?', ['A and C, greater than B','C','A','B','All equal'], 3, 'A and C are 0.63 of the original price, B is 0.64.', 'A и C стоят 0,63 начальной цены, B — 0,64.'],
        ['If f(x)=|5−3x|, which expression equals f(2)?', ['f(4/3)','f(0)','f(−2)','f(−1)','f(1)'], 0, 'Both values equal 1.', 'Оба значения равны 1.']
    ].map((x,i)=>({id:`official-photos-math-${String(i+1).padStart(2,'0')}`,title:'Mathematics',sourceFile:`20261119_214${['757','829','833','836','839','853','855','858','901','903'][i]}.jpg`,sourceNumber:i+1,q:x[0],options:x[1],ans:x[2],expEn:x[3],expRu:x[4],sourceKind:'photo'}));
    const logic = [
        ['Each time the ECB raises its discount rate by one decimal point, Mark’s revenue falls by €100. A decrease of one decimal point increases his revenue by €65. In February 2012 (a leap year) the rate did not change on 19 days, and each change was one decimal point. The rate could change at most once per day. If Mark’s revenue rose by €155, how many times did the rate increase?', ['4','9','7','3','8'], 3],
        ['One third favored restructuring and three quarters favored the budget. Which is certain?', ['At least one favored both','All restructuring supporters favored budget','No member opposed both','Some opposed both','All budget supporters favored restructuring'], 0],
        ['Bacteria double daily and cover a pond in 30 days. Starting with two bacteria takes?', ['30 days','15 days','Depends on surface','29 days','28 days'], 3],
        ['Successful registration requires following the online procedure or arriving two hours early. Which is necessary?', ['Not online or not early means unsuccessful','Unsuccessful means neither','Online and early is sufficient','Neither online nor early means unsuccessful','Unsuccessful means not online'], 3],
        ['A solution contains sodium or potassium or both. No sodium implies iron. Potassium implies iodine. Which is possible?', ['Only sodium','Neither sodium nor iodine','Sodium and potassium without iodine','Only potassium and iron','Only iron and iodine'], 0],
        ['Weights satisfy 2W+R=2R+G. To balance W+R+G on the left against 2W on the right, what is needed?', ['Add red left','Already balanced','Add white left','Add green right','Add white right'], 4],
        ['A biscuit is 8.5g. Iron in 100g provides 18% NRV. One biscuit provides approximately?', ['15–18%','18%','0.1–0.2%','1.5%','2.0%'], 3],
        ['Ten adult ages are integers ≥18 and sum 380. Which statement is certain?', ['At least one ≥39','All ≥19','All <40','If one <20, another >40','If one >40, another <20'], 3],
        ['A combination consists of four distinct digits from 0 to 9, in ascending order. It excludes 4, and the third digit is half the fourth. How many attempts guarantee opening?', ['6','4','2','5','3'], 4]
    ].map((x,i)=>({id:`official-photos-logic-${String([1,2,3,4,5,7,8,9,10][i]).padStart(2,'0')}`,title:'Reasoning on Texts and Data',sourceFile:`20261119_214${['914','920','923','928','931','933','938','941','943'][i]}.jpg`,sourceNumber:[1,2,3,4,5,7,8,9,10][i],q:x[0],options:x[1],ans:x[2],expEn:[ 'There were 29−19=10 changes. Solving −100u+65(10−u)=155 gives u=3.', 'The proportions add to more than one, so the two groups must overlap.', 'Starting with two bacteria saves one doubling day.', 'The contrapositive of the necessary condition gives this result.', 'Sodium alone satisfies every condition.', '2W=R+G, so the left side is 3W. Add W to the right.', '18% × 8.5/100 = 1.53%.', 'If one age is at most 19 and the other nine are at most 40, the sum is at most 379.', 'The final digits must be 3 and 6. The first two are chosen from 0, 1, 2, yielding three possibilities.' ][i],expRu:[ 'Изменений было 29−19=10. Из −100u+65(10−u)=155 получаем u=3.', 'Сумма долей больше единицы, поэтому группы пересекаются.', 'Две бактерии сокращают время на один день удвоения.', 'Это противоположное обратное утверждение к необходимому условию.', 'Только натрий удовлетворяет всем условиям.', '2W=R+G, значит слева 3W. Справа нужно добавить W.', '18% × 8,5/100 = 1,53%.', 'Если один возраст не больше 19, а остальные не больше 40, сумма не превышает 379.', 'Последние цифры — 3 и 6. Первые две выбираются из 0, 1, 2, получается три варианта.' ][i],sourceKind:'photo'}));
    logic[6].visual = {
        type: 'table',
        columns: ['Nutritional values for:', '100 g', '1 biscuit (8.5 g)', '% NRV (100 g)'],
        rows: [['Fats','19 g','',''], ['Carbohydrates','66 g','5.6 g',''], ['Fibres','2.4 g','',''], ['Proteins','','0.6 g',''], ['Iron','2.27 mg','','18%'], ['Phosphorus','136 mg','','20%']]
    };

    const biology = [
        {
            q: 'Many biomolecules, including carbohydrates and amino acids, are chiral. What is a chiral molecule?',
            options: ['A molecule containing a carbon atom bound to four identical groups', 'A molecule that can not be represented using a Fisher projection', 'A molecule containing a carbon atom bound to four different groups', 'A molecule that can be found in different isotopic forms', 'A molecule containing a sulfhydryl group that can be oxidized'],
            ans: 2,
            expEn: 'Among the choices, C describes a common source of chirality. A chiral molecule is not superimposable on its mirror image; a stereogenic carbon alone does not guarantee that a molecule with multiple stereocentres is chiral.',
            expRu: 'Из предложенных вариантов C описывает распространённую причину хиральности. Хиральная молекула не совмещается со своим зеркальным изображением; при нескольких стереоцентрах возможны исключения, например мезо-формы.'
        },
        {
            q: 'Which one of the molecules proposed is produced both during photosynthesis and cellular respiration?',
            options: ['Glucose', 'H₂O', 'CO₂', 'ATP', 'O₂'], ans: 3,
            expEn: 'ATP is produced in the light reactions of photosynthesis and in cellular respiration. In photosynthesis it is subsequently used in the Calvin cycle.',
            expRu: 'АТФ образуется в световых реакциях фотосинтеза и при клеточном дыхании. При фотосинтезе она затем расходуется в цикле Кальвина.'
        },
        {
            q: 'In animal cells, where is respiration carried out?',
            options: ['In ribosomes', 'In peroxisomes', 'In lysosomes', 'In mitochondria', 'In the endoplasmic reticulum'], ans: 3,
            expEn: 'The Krebs cycle and oxidative phosphorylation occur in mitochondria. Glycolysis, an initial stage of cellular respiration, occurs in the cytosol.',
            expRu: 'Цикл Кребса и окислительное фосфорилирование проходят в митохондриях. Начальная стадия дыхания, гликолиз, происходит в цитозоле.'
        },
        {
            q: 'How is O₂ release by haemoglobin regulated in tissues?',
            options: ['At constant CO₂, a decrease in pH increases haemoglobin–O₂ affinity', 'High CO₂ and low pH lead to increased haemoglobin–O₂ affinity', 'High CO₂ and low pH lead to decreased haemoglobin–O₂ affinity', 'At constant pH, an increase in CO₂ increases haemoglobin–O₂ affinity', 'Low CO₂ and high pH lead to decreased haemoglobin–O₂ affinity'], ans: 2,
            expEn: 'The Bohr effect reduces haemoglobin’s oxygen affinity at higher CO₂ and lower pH, promoting oxygen release in active tissues.',
            expRu: 'Эффект Бора снижает сродство гемоглобина к кислороду при повышении CO₂ и снижении pH, облегчая отдачу кислорода тканям.'
        },
        {
            q: 'Which one of the following statements correctly describes the process of active transport across the plasma membrane?',
            options: ['It moves substances from an area of high concentration to an area of low concentration without using energy', 'It allows a substance to cross the cell membrane against its concentration gradient using energy', 'It allows a substance to cross the plasma membrane along its concentration gradient without requiring energy', 'It allows small, nonpolar molecules to diffuse through the lipid bilayer', 'It allows a substance to produce energy when it crosses the cell membrane'], ans: 1,
            expEn: 'Active transport uses energy directly or indirectly to move a substance against its electrochemical gradient.',
            expRu: 'Активный транспорт прямо или косвенно использует энергию для перемещения вещества против электрохимического градиента.'
        },
        {
            q: 'Which molecule, among those listed, is composed of the highest number of different chemical elements?',
            options: ['Saccharose', 'Fatty acid', 'Glycogen', 'Amino acid', 'Water'], ans: 3,
            expEn: 'Amino acids contain carbon, hydrogen, oxygen and nitrogen, and some also contain sulfur. The listed carbohydrates and typical fatty acids contain carbon, hydrogen and oxygen.',
            expRu: 'Аминокислоты содержат углерод, водород, кислород и азот, а некоторые ещё и серу. Указанные углеводы и обычные жирные кислоты состоят из углерода, водорода и кислорода.'
        },
        {
            q: 'Which of the double-strand DNA fragments proposed is most resistant to heat denaturation?',
            options: ['5′–A–C–T–G–A–A–T–C–G–3′ / 3′–T–G–A–C–T–T–A–G–C–5′', '5′–A–C–T–T–G–A–T–A–G–3′ / 3′–T–G–A–A–C–T–A–T–C–5′', '5′–C–A–C–A–A–G–T–A–A–3′ / 3′–G–T–G–T–T–C–A–T–T–5′', '5′–A–C–T–G–G–T–T–C–G–3′ / 3′–T–G–A–C–C–A–A–G–C–5′', '5′–A–C–T–G–G–G–T–C–G–3′ / 3′–T–G–A–C–C–C–A–G–C–5′'], ans: 4,
            expEn: 'All fragments have the same length. E has the most G–C pairs, which generally increases duplex stability and melting temperature.',
            expRu: 'Все фрагменты одинаковой длины. В варианте E больше всего пар G–C, что обычно повышает стабильность двойной цепи и температуру плавления.'
        },
        {
            q: 'In a marine ecosystem, tiger sharks feed on sea turtles, sea turtles feed on algae, and fish lay their eggs on algae. If most tiger sharks were killed by fishermen, what would most likely happen in this ecosystem?',
            options: ['A decrease in fish and an increase in algae', 'An increase in both sea turtles and algae', 'A decrease in sea turtles and an increase in algae', 'An increase in fish due to greater algae consumption', 'An increase in sea turtles and a decrease in fish'], ans: 4,
            expEn: 'Fewer sharks can allow turtles to increase. More grazing can reduce algae, leaving fish fewer places to lay eggs.',
            expRu: 'При уменьшении числа акул черепах может стать больше. Они будут потреблять больше водорослей, поэтому у рыб станет меньше мест для икрометания.'
        },
        {
            q: 'Which type of cell division involves two consecutive divisions not separated by a phase of DNA synthesis?',
            options: ['Binary fission', 'Cytokinesis', 'Interphase', 'Meiosis', 'Mitosis'], ans: 3,
            expEn: 'Meiosis I and meiosis II follow one round of DNA replication, with no DNA synthesis between the two divisions.',
            expRu: 'Мейоз I и мейоз II следуют после одного удвоения ДНК. Между этими делениями нового синтеза ДНК нет.'
        },
        {
            q: 'What is a characteristic property of muscle cells in voluntary muscles?',
            options: ['Lack of mitochondria', 'Lack of nuclei', 'Involuntary contraction', 'Presence of intercalated discs', 'Excitability'], ans: 4,
            expEn: 'Skeletal muscle cells are excitable: they respond to stimulation. They contain nuclei and mitochondria; intercalated discs are characteristic of cardiac muscle.',
            expRu: 'Клетки скелетных мышц обладают возбудимостью — способностью отвечать на раздражение. Они содержат ядра и митохондрии, а вставочные диски характерны для сердечной мышцы.'
        }
    ].map((question, index) => ({
        ...question,
        id: `official-photos-biology-${String(index + 1).padStart(2, '0')}`,
        title: 'Biology',
        sourceFile: `20261119_${['214952','214955','214958','215000','215003','215006','215009','215011','215014','215017'][index]}.jpg`,
        sourceNumber: index + 1,
        sourceKind: 'photo',
        answerSource: 'reasoned-from-question'
    }));

    const chemistry = [
        {
            q: 'Consider 1 mol of molecular chlorine reacting with 1 mol of molecular hydrogen according to the following equation: Cl₂ + H₂ → 2 HCl. How many molecules of HCl are produced?',
            options: ['4 × (6,022 × 10²⁵)', '6,022 × 10⁴⁶', '6,022 × 10²³', '4 × (6,022 × 10²²)', '2 × (6,022 × 10²³)'], ans: 4,
            expEn: 'The balanced equation produces 2 mol of HCl, or 2 × 6.022 × 10²³ molecules.', expRu: 'По уравнению образуется 2 моль HCl, то есть 2 × 6,022 × 10²³ молекул.'
        },
        {
            q: 'Which of the listed calcium compounds is the main component of natural pearls and can produce effervescence when reacting with HCl?',
            options: ['Ca(OH)₂', 'Ca(NO₃)₂', 'CaSO₄', 'CaCO₃', 'CaO'], ans: 3,
            expEn: 'Pearls contain calcium carbonate, which reacts with HCl to release CO₂.', expRu: 'Жемчуг содержит карбонат кальция. При реакции с HCl выделяется CO₂.'
        },
        {
            q: 'Consider the following reactions: 1. Na₂O + H₂O → 2 NaOH; 2. Na₂O + CO₂ → Na₂CO₃; 3. Na₂O + 2 HCl → 2 NaCl + H₂O. Which of these produces a salt?',
            options: ['Only 1 and 3', 'Only 1 and 2', 'Only 2 and 3', '1, 2 and 3', 'Only 1'], ans: 2,
            expEn: 'Reactions 2 and 3 produce the salts sodium carbonate and sodium chloride. Reaction 1 produces sodium hydroxide.', expRu: 'В реакциях 2 и 3 образуются соли — карбонат и хлорид натрия. В реакции 1 получается гидроксид натрия.'
        },
        {
            q: 'Which of the listed compounds has a higher mass percentage of oxygen than CO₂?',
            options: ['NO₂', 'CO', 'FeO₂', 'SO₂', 'H₂O₂'], ans: 4,
            expEn: 'The oxygen mass fraction is about 72.7% in CO₂ and 94.1% in H₂O₂.', expRu: 'Массовая доля кислорода в CO₂ примерно 72,7%, а в H₂O₂ — 94,1%.'
        },
        {
            q: 'Which of the following molecules has the same molecular geometry as ozone (O₃)?',
            options: ['SO₂', 'SO₃', 'NO₃⁻', 'SO₄²⁻', 'CO₂'], ans: 0,
            expEn: 'Both ozone and sulfur dioxide have a bent molecular geometry.', expRu: 'Озон и диоксид серы имеют угловую форму молекулы.'
        },
        {
            q: 'Lithium (Li) and Oxygen (O) are elements in the same period of the periodic table. Lithium and Cesium (Cs) are both alkali metals. The first ionization energy of Li is:',
            options: ['lower than O and greater than Cs', 'greater than O and lower than Cs', 'lower than both O and Cs', 'equal to Cs and greater than O', 'greater than both O and Cs'], ans: 0,
            expEn: 'First ionization energy generally increases across a period and decreases down a group. Thus Cs < Li < O.', expRu: 'Первая энергия ионизации обычно растёт слева направо в периоде и уменьшается вниз по группе: Cs < Li < O.'
        },
        {
            q: 'A vessel contains a mixture of only two gases, N₂ and CO₂, at atmospheric pressure and room temperature. Nitrogen represents 70% by volume, while carbon dioxide accounts for 40% by weight. What is the partial pressure of CO₂?',
            options: ['0,4 atm', '1 atm', '0,6 atm', '0,3 atm', '0,7 atm'], ans: 3,
            expEn: 'CO₂ makes up 30% by volume. For an ideal gas mixture its mole fraction is 0.30, so its partial pressure is 0.30 atm at a total pressure of 1 atm. The 40% mass fraction is approximate.', expRu: 'На CO₂ приходится 30% объёма. Для идеальной газовой смеси это мольная доля 0,30, поэтому при общем давлении 1 атм парциальное давление равно 0,30 атм. Массовая доля 40% указана приблизительно.'
        },
        {
            q: 'Which of the listed options is a redox reaction?',
            options: ['MgSO₄·7H₂O → MgSO₄·6H₂O + H₂O (heat)', 'Na₂CO₃ → Na₂O + CO₂ (heat)', 'NaOH + HCl → NaCl + H₂O', '2 H₂ + O₂ → 2 H₂O + heat', 'CuSO₄ + 5 H₂O → CuSO₄·5H₂O'], ans: 3,
            expEn: 'In reaction D hydrogen is oxidized from 0 to +1 and oxygen is reduced from 0 to −2.', expRu: 'В реакции D водород окисляется от 0 до +1, а кислород восстанавливается от 0 до −2.'
        },
        {
            q: 'Which of the following structures (numbered from 1 to 5) corresponds to Toluene?',
            options: ['2', '4', '1', '5', '3'], ans: 2,
            visual: { type: 'table', columns: ['Structure', 'Condensed structural formula'], rows: [['1', 'C₆H₅–CH₃'], ['2', 'C₆H₅–OH'], ['3', 'C₆H₅–COOH'], ['4', 'C₆H₅–CHO'], ['5', 'C₆H₅–CO–CH₃']] },
            expEn: 'Toluene is methylbenzene, C₆H₅–CH₃, shown as structure 1.', expRu: 'Толуол — метилбензол C₆H₅–CH₃, соответствующий структуре 1.'
        },
        {
            q: 'Slow weighing can lead to inaccurate measurement of NaOH in an analytical balance. This is because NaOH, when exposed to air for a prolonged time:',
            options: ['absorbs H₂O from air humidity due to its high hygroscopicity', 'corrodes the stainless-steel balance plate', 'absorbs O₂ from air due to its strong oxidizing character', 'reacts with O₂ from air due to its strong oxidizing character', 'reacts with H₂O from air humidity due to its high hygroscopicity'], ans: 0,
            expEn: 'NaOH absorbs water from humid air and also reacts with atmospheric CO₂, changing the sample mass and composition.', expRu: 'NaOH поглощает воду из влажного воздуха, а также реагирует с CO₂, из-за чего меняются масса и состав образца.'
        }
    ].map((question, index) => ({
        ...question,
        id: `official-photos-chemistry-${String(index + 1).padStart(2, '0')}`,
        title: 'Chemistry',
        sourceFile: `20261119_${['215024','215026','215029','215031','215034','215036','215039','215041','215052','215055'][index]}.jpg`,
        sourceNumber: index + 1,
        sourceKind: 'photo',
        answerSource: 'reasoned-from-question'
    }));

    const physics = [
        {
            q: 'An electron, free to move and initially still, inside a uniform and constant electrical field:',
            options: ['is not subjected to any force', 'starts moving in uniform linear motion in the same direction of the field', 'starts moving in uniformly accelerated linear motion in the same direction of the field', 'starts moving in uniformly accelerated linear motion in the opposite direction of the field', 'starts moving in uniform linear motion in the opposite direction of the field'], ans: 3,
            expEn: 'The electric force is constant, F = qE. Since an electron has negative charge, its acceleration is opposite to the field.', expRu: 'Электрическая сила постоянна: F = qE. Заряд электрона отрицателен, поэтому его ускорение направлено противоположно полю.'
        },
        {
            q: 'Two forces with magnitude 1 N and 2 N are applied at the same point particle with an angle of 60° between them. What is the magnitude of the resulting force?',
            options: ['5 N', '7 N', '3 N', '√7 N', '√5 N'], ans: 3,
            expEn: 'The cosine rule gives R² = 1² + 2² + 2·1·2·cos 60° = 7, so R = √7 N.', expRu: 'По теореме косинусов R² = 1² + 2² + 2·1·2·cos 60° = 7, значит R = √7 Н.'
        },
        {
            q: 'A car, initially still, starts moving with a constant acceleration of 2 m/s². At the same instant, the car is overtaken by a bicycle moving with a constant speed of 8 m/s. At what distance from the starting point will the car catch up with the bicycle?',
            options: ['6 m', '16 m', '32 m', '128 m', '64 m'], ans: 4,
            expEn: 'From the shared starting point, the car travels x = ½at² = t² and the bicycle x = 8t. They meet again at t = 8 s, at x = 64 m.', expRu: 'От общей начальной точки автомобиль проходит x = ½at² = t², велосипед — x = 8t. Повторно они встретятся при t = 8 с на расстоянии 64 м.'
        },
        {
            q: 'A force is acting on a point particle always perpendicularly to its displacement. Then, certainly:',
            options: ['the speed of the particle increases', 'the particle moves in a helical motion', 'the speed of the particle decreases', 'the work done on the particle is maximum', 'the work done on the particle is zero'], ans: 4,
            expEn: 'Work is the dot product of force and displacement. If they are perpendicular at every instant, the work done by this force is zero.', expRu: 'Работа равна скалярному произведению силы на перемещение. Если они всегда перпендикулярны, работа этой силы равна нулю.'
        },
        {
            q: 'On a table, there are some cylindrical containers with different sizes, all filled with water up to the brim. Ignoring the weight of the containers, which one of them has the highest pressure at the bottom?',
            options: ['The one with the largest total surface area', 'The one with the largest mass of water inside', 'The highest one', 'The one with the largest volume', 'The one with the largest diameter'], ans: 2,
            expEn: 'Hydrostatic pressure at the bottom is p = p₀ + ρgh. With the same liquid and open containers, it depends on water height, so the tallest container has the greatest pressure.', expRu: 'Давление на дне открытого сосуда p = p₀ + ρgh. При одинаковой жидкости оно зависит от высоты столба воды, поэтому больше всего давление в самом высоком сосуде.'
        }
    ].map((question, index) => ({
        ...question,
        id: `official-photos-physics-${String(index + 1).padStart(2, '0')}`,
        title: 'Physics',
        sourceFile: `20261119_${['215102','215104','215107','215109','215111'][index]}.jpg`,
        sourceNumber: index + 1,
        sourceKind: 'photo',
        answerSource: 'reasoned-from-question'
    }));

    const targets = [
        { key: 'Reading', title: 'Reading Comprehension', count: 10, timeMinutes: 30, received: reading },
        { key: 'Math', title: 'Mathematics', count: 15, timeMinutes: 30, received: math, bank: window.DB_MATH_TEXTBOOK },
        { key: 'Logic', title: 'Reasoning on Texts and Data', count: 15, timeMinutes: 30, received: logic, bank: window.DB_LOGIC_TEXTBOOK },
        { key: 'Biology', title: 'Biology', count: 10, timeMinutes: 20, received: biology },
        { key: 'Chemistry', title: 'Chemistry', count: 10, timeMinutes: 20, received: chemistry },
        { key: 'Physics', title: 'Physics', count: 5, timeMinutes: 10, received: physics }
    ];

    const sections = targets.map(({ key, title, count, timeMinutes, received = [], bank = [] }) => {
        const questions = received.map((question) => ({ ...question }));
        if (!received.length) return { key, title, timeMinutes, targetCount: count, receivedCount: 0, questions: [] };
        const seen = new Set(questions.map((question) => question.q.trim().toLowerCase()));
        for (const candidate of bank) {
            if (questions.length >= count) break;
            const fingerprint = String(candidate.q || '').trim().toLowerCase();
            if (!fingerprint || seen.has(fingerprint) || !Array.isArray(candidate.options)
                || new Set(candidate.options).size !== candidate.options.length
                || !Number.isInteger(candidate.ans) || candidate.ans < 0 || candidate.ans >= candidate.options.length) continue;
            seen.add(fingerprint);
            questions.push({
                ...JSON.parse(JSON.stringify(candidate)),
                id: `official-photos-${key.toLowerCase()}-textbook-${String(questions.length + 1).padStart(2, '0')}`,
                sourceKind: 'textbook',
                sourceQuestionId: candidate.id
            });
        }
        if (questions.length < received.length) throw new Error(`Official test: ${key} data error`);
        return { key, title, timeMinutes, targetCount: count, receivedCount: received.length, questions };
    });

    return {
        id: 'official-sample-photos-20261119',
        title: 'CEnT-S Official Sample Test 1',
        subtitle: '65 questions · 140 minutes',
        durationMinutes: 140,
        assemblyInProgress: false,
        sections
    };
})();
