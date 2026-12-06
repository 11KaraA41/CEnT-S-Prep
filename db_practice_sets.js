// Original CEnT-S-style practice banks. These are newly authored practice tasks,
// not official CISIA questions. Each subject below expands to exactly 50 items.
(function () {
    function rotateOptions(id, options) {
        let seed = 0;
        for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) >>> 0;
        const shift = seed % options.length;
        return { options: options.slice(shift).concat(options.slice(0, shift)), answer: (options.length - shift) % options.length };
    }

    function item(id, topic, q, correct, wrong, expEn, expRu) {
        const distinctWrong = [];
        for (const candidate of wrong.map(String)) {
            if (candidate !== String(correct) && !distinctWrong.includes(candidate)) distinctWrong.push(candidate);
        }
        for (let n = 1; distinctWrong.length < 4; n++) distinctWrong.push(`Alternative ${n}: none of the above`);
        const rotated = rotateOptions(id, [String(correct), ...distinctWrong.slice(0, 4)]);
        return { id, title: topic, topic, q, options: rotated.options, ans: rotated.answer, expEn, expRu };
    }

    function passageQuestion(id, topic, q, correct, wrong, expEn, expRu) {
        const result = item(id, topic, q, correct, wrong, expEn, expRu);
        return result;
    }

    const math = [];
    const ratios = [[3,5,64],[2,3,75],[4,5,81],[5,7,96],[3,4,112]];
    const discounts = [[120,15],[250,20],[160,25],[90,10],[300,30]];
    const equations = [[3,5,29],[4,7,39],[5,3,43],[6,8,50],[7,4,60]];
    const sequences = [[4,7,12],[9,5,10],[3,8,15],[12,4,9],[6,11,8]];
    const probabilities = [[5,3,2],[4,6,3],[7,3,4],[6,4,5],[8,2,3]];
    const rectangles = [[8,5],[12,7],[9,6],[15,4],[11,8]];
    const averages = [[12,18,6],[15,21,8],[9,17,5],[14,20,7],[11,19,9]];
    const journeys = [[84,1.5],[120,2],[150,2.5],[168,3],[210,3.5]];
    const increases = [[80,25],[120,15],[200,12],[160,30],[250,8]];
    const interests = [[500,4,3],[800,5,2],[1200,3,4],[750,8,2],[900,6,5]];
    const dnums = (n, deltas) => deltas.map((d) => n + d).filter((x) => x !== n);
    for (let i = 0; i < 5; i++) {
        let [a,b,total] = ratios[i], share = total * a / (a+b);
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Ratios',`A laboratory mixes solution A and solution B in the ratio ${a}:${b}. If the final mixture is ${total} mL, how much is solution A?`,`${share} mL`,[`${total-share} mL`,`${a+b} mL`,`${Math.round(total*a/b)} mL`,`${Math.round(total/2)} mL`],`There are ${a+b} equal parts. One part is ${total} ÷ ${a+b}; solution A contains ${a} parts, so its volume is ${share} mL.`,`Всего ${a+b} частей. Одна часть равна ${total} ÷ ${a+b}; раствор A занимает ${a} частей, то есть ${share} мл.`));
        let [price,pct] = discounts[i], sale = price * (100-pct)/100;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Percentages',`A jacket costs €${price} before a ${pct}% discount. What is its sale price?`,`€${sale}`,[`€${price-pct}`,`€${Math.round(price*(1+pct/100))}`,`€${Math.round(price*pct/100)}`,`€${price}`],`The discount is ${pct}% of ${price}, or €${price*pct/100}. Subtract it from the original price: €${price} − €${price*pct/100} = €${sale}.`,`Скидка составляет ${pct}% от ${price}, то есть €${price*pct/100}. Вычитаем её из исходной цены: €${price} − €${price*pct/100} = €${sale}.`));
        let [coef,add,rhs] = equations[i], x = (rhs-add)/coef;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Linear equations',`Solve the equation ${coef}x + ${add} = ${rhs}.`,`x = ${x}`,[`x = ${x+1}`,`x = ${x-1}`,`x = ${rhs/coef}`,`x = ${add}`],`Subtract ${add} from both sides: ${coef}x = ${rhs-add}. Divide by ${coef}: x = ${x}.`,`Вычтем ${add} из обеих частей: ${coef}x = ${rhs-add}. Разделим на ${coef}: x = ${x}.`));
        let [first,diff,n] = sequences[i], term = first+(n-1)*diff;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Sequences',`An arithmetic sequence starts ${first}, ${first+diff}, ${first+2*diff}, … What is its ${n}th term?`,term,[term-diff,term+diff,first+n*diff,first*diff],`The common difference is ${diff}. The ${n}th term is ${first} + (${n} − 1) × ${diff} = ${term}.`,`Разность равна ${diff}. ${n}-й член: ${first} + (${n} − 1) × ${diff} = ${term}.`));
        let [red,blue,draws] = probabilities[i], favorable=red+blue, totalBalls=red+blue+draws;
        const gcd=(a,b)=>b?gcd(b,a%b):a; const g=gcd(favorable,totalBalls);
        const prob=`${favorable/g}/${totalBalls/g}`;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Probability',`A bag contains ${red} red, ${blue} blue and ${draws} green counters. One counter is selected at random. What is the probability that it is red or blue?`,prob,[`${red}/${totalBalls}`,`${draws}/${totalBalls}`,`${favorable}/${red+blue}`,`${totalBalls-favorable}/${totalBalls}`],`Red and blue are mutually exclusive outcomes, so add their counts: ${red} + ${blue} = ${favorable}. There are ${totalBalls} counters in total; ${favorable}/${totalBalls} simplifies to ${prob}.`,`События «красный» и «синий» несовместны, поэтому складываем количества: ${red} + ${blue} = ${favorable}. Всего ${totalBalls} жетонов; дробь ${favorable}/${totalBalls} сокращается до ${prob}.`));
        let [base,height] = rectangles[i], area=base*height;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Geometry',`A rectangular display panel is ${base} cm wide and ${height} cm high. What is its area?`,`${area} cm²`,[`${2*(base+height)} cm²`,`${base+height} cm²`,`${area+base} cm²`,`${area/2} cm²`],`Area of a rectangle = width × height = ${base} × ${height} = ${area} cm².`,`Площадь прямоугольника равна ширине, умноженной на высоту: ${base} × ${height} = ${area} см².`));
        let [mean,addOne,count] = averages[i], missing=mean*(count+1)-addOne*count;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Statistics',`The mean of ${count} readings is ${mean}. After one more reading is added, the mean becomes ${addOne}. What was the added reading?`,missing,[missing+count,missing-count,mean,addOne],`The original total is ${count} × ${mean} = ${count*mean}. The new total is ${count+1} × ${addOne} = ${(count+1)*addOne}. The added reading is ${(count+1)*addOne} − ${count*mean} = ${missing}.`,`Сумма ${count} измерений равна ${count} × ${mean} = ${count*mean}. Новая сумма: ${count+1} × ${addOne} = ${(count+1)*addOne}. Добавленное значение: ${(count+1)*addOne} − ${count*mean} = ${missing}.`));
        let [distance,hours] = journeys[i], speed=distance/hours;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Rates',`A delivery vehicle travels ${distance} km in ${hours} hours at a constant speed. What is its speed?`,`${speed} km/h`,[`${distance*hours} km/h`,`${distance-hours} km/h`,`${Math.round(distance/(hours+1))} km/h`,`${speed*2} km/h`],`Speed = distance ÷ time = ${distance} ÷ ${hours} = ${speed} km/h.`,`Скорость = расстояние ÷ время = ${distance} ÷ ${hours} = ${speed} км/ч.`));
        let [start,inc] = increases[i], final=start*(100+inc)/100;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Percentages',`A sensor reading of ${start} units increases by ${inc}%. What is the new reading?`,final,[start+inc,Math.round(start*(1-inc/100)),start*inc/100,start],`An increase of ${inc}% multiplies the original value by 1.${String(inc).padStart(2,'0')}: ${start} × (1 + ${inc}/100) = ${final}.`,`Рост на ${inc}% означает умножение на 1 + ${inc}/100: ${start} × (1 + ${inc}/100) = ${final}.`));
        let [principal,rate,years] = interests[i], interest=principal*rate*years/100;
        math.push(item(`new-prac-math-${String(math.length+1).padStart(2,'0')}`,'Simple interest',`€${principal} is invested at ${rate}% simple interest per year. How much interest is earned in ${years} years?`,`€${interest}`,[`€${principal*rate/100}`,`€${principal+interest}`,`€${interest/years}`,`€${principal*years}`],`Simple interest = principal × rate × time = ${principal} × ${rate}/100 × ${years} = €${interest}.`,`Простые проценты = капитал × ставка × время = ${principal} × ${rate}/100 × ${years} = €${interest}.`));
    }

    const logic = [];
    const entities = [['lab samples','sterile containers'],['garden plants','shade houses'],['library books','catalogued items'],['field sensors','calibrated devices'],['museum objects','insured items']];
    const people = [['Mira','Jon','Lea'],['Omar','Nia','Pavel'],['Ari','Bea','Chen'],['Luca','Mina','Sara'],['Ivo','Ruth','Tariq']];
    const rules = [
        ['All {a} are {b}. Some {c} are {a}. Which conclusion must follow?','Some {c} are {b}.',['All {c} are {b}.','No {c} are {b}.','All {b} are {a}.','Some {a} are not {b}.']],
        ['If {a} is switched on, the alarm sounds. The alarm did not sound. What follows logically?','{a} was not switched on.',['{a} was switched on.','The alarm is broken.','The room was empty.','The alarm sounds only at night.']],
        ['Every {a} that passed inspection received a green label. A device has no green label. What must be true?','It did not pass inspection.',['It was not inspected.','It failed every test.','It is not a device.','It received a red label.']],
        ['No {a} is {b}. Some {c} are {a}. Which statement must be true?','Some {c} are not {b}.',['No {c} is {b}.','All {c} are {a}.','Some {b} are {c}.','All {a} are {c}.']],
        ['If {a}, then {b}. If {b}, then {c}. Which conclusion follows?','If {a}, then {c}.',['If {c}, then {a}.','If not {a}, then not {c}.','If {b} is false, then {a} is true.','{a} and {c} cannot both be true.']],
        ['Exactly one of {a}, {b} and {c} is true. {a} is false and {b} is false. Which statement follows?','{c} is true.',['{c} is false.','Both {a} and {c} are true.','At least two statements are true.','Nothing can be concluded.']],
        ['All {a} belong to set X. No member of X belongs to set Y. What follows about {a}?','No {a} belongs to set Y.',['Some {a} belongs to set Y.','All members of Y are {a}.','Some members of X are outside set X.','All {a} belong to Y.']],
        ['If a report is approved, it is signed. This report is signed. What can be concluded about approval?','It cannot be determined from the information.',['It was approved.','It was not approved.','It was approved only if unsigned.','Every signed report is approved.']],
        ['The route uses either bridge A or bridge B, but not both. Bridge A is closed. Which route must be used?','Bridge B.',['Bridge A.','Both bridges.','Neither bridge.','The information is insufficient.']],
        ['All {a} are checked before dispatch. This parcel was not checked before dispatch. What follows?','It is not one of the {a}.',['It is one of the {a}.','It was dispatched twice.','It was checked after dispatch.','All parcels are {a}.']]
    ];
    for (let i=0;i<5;i++) for (let t=0;t<10;t++) {
        const id=`new-prac-logic-${String(logic.length+1).padStart(2,'0')}`;
        const [stem,correct,wrong]=rules[t];
        const [a,b,c]=entities[i];
        let q=stem.replaceAll('{a}',a).replaceAll('{b}',b).replaceAll('{c}',c);
        if(t===5) q=stem.replaceAll('{a}',people[i][0]+' arrives early').replaceAll('{b}',people[i][1]+' brings a key').replaceAll('{c}',people[i][2]+' opens the archive');
        if(t===9) q=stem.replaceAll('{a}',a);
        const right=correct.replaceAll('{a}',a).replaceAll('{b}',b).replaceAll('{c}',c);
        const bad=wrong.map(x=>x.replaceAll('{a}',a).replaceAll('{b}',b).replaceAll('{c}',c));
        const expEn=`Use only the stated rule. ${right} follows directly; the other options add a condition or reverse an implication that was not given.`;
        const expRu=`Используем только указанное правило. Из него непосредственно следует: ${right}. Остальные варианты добавляют условие или обращают импликацию.`;
        logic.push(item(id,['Deduction','Conditionals','Necessary conditions','Quantifiers','Chains of implication','Truth statements','Set relations','Avoiding converse errors','Exclusive choice','Classifying rules'][t],q,right,bad,expEn,expRu));
    }

    const biology=[];
    const bioVariants=[
        [['human muscle cell','yeast cell','root hair cell','palisade cell','bacterial cell'],['A mitochondrion releases usable energy from organic molecules through cellular respiration.','A chloroplast makes proteins for the cell.','A ribosome stores hereditary information.','A vacuole produces ATP during photosynthesis.','A cell wall controls every gene.']],
        [['a freshwater protist','a red blood cell','a plant root cell','a saltwater alga','a kidney tubule cell'],['Water tends to enter the protist because its cytoplasm is more concentrated than the surrounding water.','Water must leave because freshwater contains more dissolved solute.','Solute and water cannot cross any cell membrane.','The membrane actively pumps water using chlorophyll.','The cell will immediately become a spore.']],
        [['a skin cell in a growing organism','a pollen mother cell','a bacterial cell','a mature red blood cell','a liver cell'],['Two genetically similar daughter cells are produced after one DNA replication and one division.','Four haploid cells are produced after two divisions.','Chromosome number is halved in every cell division.','The daughter cells contain no DNA.','Crossing over is required in every division.']],
        [['two heterozygous parents (Aa × Aa)','a homozygous dominant and a heterozygous parent (AA × Aa)','a heterozygous and a homozygous recessive parent (Aa × aa)','two homozygous recessive parents (aa × aa)','a homozygous dominant and recessive parent (AA × aa)'],['1/4','1/2','3/4','0','1']],
        [['an enzyme is heated far above its optimum temperature','an enzyme is cooled moderately','substrate concentration is increased while active sites remain available','an enzyme is diluted in buffer','a competitive inhibitor is removed'],['Its active-site shape may change, reducing the rate.','Its amino-acid sequence is automatically doubled.','It becomes a product and is consumed.','The reaction must become independent of temperature.','It starts storing the reaction energy as DNA.']],
        [['low light intensity','a shortage of carbon dioxide','a shortage of water','a leaf with fewer chloroplasts','a very low temperature'],['Increasing light may raise the photosynthesis rate until another factor becomes limiting.','The plant can photosynthesise without light.','Oxygen becomes the carbon source.','The rate is already at its maximum at zero light.','Chlorophyll is converted into glucose.']],
        [['a cell in metaphase of mitosis','a gamete after meiosis','a bacterial cell before binary fission','a cell in G1 before DNA replication','a neuron that has not divided'],['Its chromosomes are aligned near the cell equator and attached to spindle fibres.','Its homologous chromosomes have already separated in meiosis I.','It has no nuclear DNA.','It has completed cytokinesis twice.','It is guaranteed to have four nuclei.']],
        [['a food chain from grass to a hawk','a food chain from algae to small fish','a food chain from leaves to caterpillars','a food chain from plankton to whales','a food chain from seeds to mice'],['Less energy is available at the higher trophic level because organisms use and dissipate much of it.','Energy is recycled perfectly between every trophic level.','The top consumer contains all energy captured by producers.','Only matter, not energy, moves through the chain.','Every transfer increases usable energy.']],
        [['a red blood cell in a lung capillary','a platelet at a damaged vessel','a white blood cell in lymph','a red blood cell in a tissue capillary','a plasma protein in the liver'],['Oxygen diffuses from the alveolar air into the blood because its partial pressure is higher in the alveoli.','Carbon dioxide diffuses into the alveoli because its concentration is lower in the blood.','Oxygen is actively pumped through the capillary wall.','Haemoglobin is converted into glucose.','The capillary wall prevents all gas exchange.']],
        [['a bacterial population exposed to an antibiotic','a population of insects exposed to a pesticide','a population of weeds exposed to a herbicide','a virus population exposed to an antiviral drug','a fungal population exposed to a fungicide'],['Resistant individuals survive and leave more descendants, so resistance becomes more common.','The chemical teaches every individual to mutate in the needed way.','All individuals become resistant during their lifetime.','Natural selection stops because the population is small.','The treatment creates identical mutations in every cell.']]
    ];
    for(let i=0;i<5;i++) for(let t=0;t<10;t++){
        const id=`new-prac-bio-${String(biology.length+1).padStart(2,'0')}`;
        const [scenario,choices]=bioVariants[t];
        const context=scenario[i];
        const correct=choices[0];
        const wrong=choices.slice(1);
        const prompts=[
            `Which statement best explains the role or outcome in ${context}?`,
            `A student observes ${context}. Which interpretation is scientifically sound?`,
            `Which prediction is most consistent with what happens in ${context}?`,
            `During an investigation involving ${context}, which conclusion is justified?`,
            `Which statement about ${context} is best supported by cell biology?`
        ];
        const expEn=`The key principle is: ${correct} The alternatives confuse the relevant structure, process or direction of the effect.`;
        const expRu=`Ключевой принцип: ${correct} Остальные варианты неверно описывают структуру, процесс или направление эффекта.`;
        biology.push(item(id,['Cell respiration','Osmosis','Mitosis','Inheritance','Enzymes','Photosynthesis','Cell cycle','Ecology','Gas exchange','Natural selection'][t],prompts[i],correct,wrong,expEn,expRu));
    }

    const chemistry=[];
    const chemTemplates=[
        {topic:'Moles and molar mass',vals:[[18,18],[36,18],[44,44],[32,16],[58,58]],make:([m,M])=>({q:`How many moles are present in ${m} g of a substance with molar mass ${M} g mol⁻¹?`,a:`${m/M} mol`,w:[`${m*M} mol`,`${M/m} mol`,`${m/M+1} mol`,`1 mol`],en:`Amount n = mass ÷ molar mass = ${m} ÷ ${M} = ${m/M} mol.`,ru:`Количество вещества n = масса ÷ молярная масса = ${m} ÷ ${M} = ${m/M} моль.`})},
        {topic:'Solution dilution',vals:[[2,50,0.5],[1.5,40,0.3],[3,20,0.6],[0.8,100,0.2],[2.5,60,0.5]],make:([c1,v1,c2])=>{const v2=c1*v1/c2;return {q:`What final volume is needed to dilute ${v1} mL of a ${c1} mol L⁻¹ solution to ${c2} mol L⁻¹?`,a:`${v2} mL`,w:[`${c2*v1/c1} mL`,`${c1*v1*c2} mL`,`${v1-c1/c2} mL`,`${v1} mL`],en:`Use c₁V₁ = c₂V₂. Therefore V₂ = (${c1} × ${v1}) ÷ ${c2} = ${v2} mL.`,ru:`Используем c₁V₁ = c₂V₂. Тогда V₂ = (${c1} × ${v1}) ÷ ${c2} = ${v2} мл.`}}},
        {topic:'Stoichiometry',vals:[[2,1,4],[2,3,4],[1,2,2],[3,2,6],[4,1,8]],make:([needed,available,yielded])=>({q:`For the reaction 2H₂ + O₂ → 2H₂O, ${needed} mol of H₂ reacts with excess O₂. How many moles of H₂O form?`,a:`${needed} mol`,w:[`${needed/2} mol`,`${needed*2} mol`,`0 mol`,`${yielded} mol`],en:`The balanced equation has a 2:2 mole ratio between H₂ and H₂O. Thus ${needed} mol H₂ forms ${needed} mol H₂O.`,ru:`В уравнении соотношение H₂ и H₂O равно 2:2. Поэтому из ${needed} моль H₂ получается ${needed} моль H₂O.`})},
        {topic:'Acids and pH',vals:[1,2,3,4,5],make:(p)=>({q:`A dilute solution has [H⁺] = 10⁻${p} mol L⁻¹. What is its pH?`,a:`${p}`,w:[`${14-p}`,`${-p}`,`${p+1}`,`7`],en:`pH = −log₁₀[H⁺]. With [H⁺] = 10⁻${p}, pH = ${p}.`,ru:`pH = −log₁₀[H⁺]. Если [H⁺] = 10⁻${p}, то pH = ${p}.`})},
        {topic:'Atomic structure',vals:[[11,23],[17,35],[12,24],[19,39],[8,16]],make:([Z,A])=>({q:`An atom has proton number ${Z} and mass number ${A}. How many neutrons does its nucleus contain?`,a:`${A-Z}`,w:[`${Z}`,`${A}`,`${A+Z}`,`${A-Z+1}`],en:`Mass number = protons + neutrons. Neutrons = ${A} − ${Z} = ${A-Z}.`,ru:`Массовое число = протоны + нейтроны. Нейтроны = ${A} − ${Z} = ${A-Z}.`})},
        {topic:'Periodic trends',vals:[['Na','Cl'],['Mg','S'],['Li','F'],['Al','P'],['K','Br']],make:([left,right])=>({q:`Across the same period of the periodic table, which atom is generally smaller: ${left} or ${right}?`,a:`${right}`,w:[`${left}`,'They have equal radii','The atom with the lower proton number is always smaller','Atomic size does not change across a period'],en:`Across a period, nuclear charge increases while added electrons enter the same main shell. The greater attraction generally makes the atom on the right (${right}) smaller.`,ru:`В периоде заряд ядра растёт, а электроны добавляются в тот же основной слой. Притяжение усиливается, поэтому атом справа (${right}) обычно меньше.`})},
        {topic:'Chemical bonding',vals:[['MgO','magnesium and oxygen','electron transfer'],['NaCl','sodium and chlorine','electron transfer'],['CaF₂','calcium and fluorine','electron transfer'],['CO₂','carbon and oxygen','sharing electron pairs'],['H₂O','hydrogen and oxygen','sharing electron pairs']],make:([formula,atoms,bond])=>({q:`Which description best fits the bonding in ${formula}?`,a:`${bond}`,w:['A metallic lattice of positive ions and delocalised electrons','Hydrogen bonding as the only bond inside each molecule','A nucleus-to-nucleus attraction with no electrons involved','A mixture held together only by gravity'],en:`${formula} consists of ${atoms}. In this case the main bond is formed by ${bond}.`,ru:`${formula} состоит из элементов: ${atoms}. Основная связь здесь образуется посредством: ${bond}.`})},
        {topic:'Oxidation states',vals:[['H₂O','H',1],['CO₂','C',4],['NH₃','N',-3],['SO₂','S',4],['HCl','Cl',-1]],make:([compound,element,oxidation])=>({q:`What is the oxidation state of ${element} in ${compound}?`,a:`${oxidation>0?'+':''}${oxidation}`,w:[`${oxidation+2>0?'+':''}${oxidation+2}`,`${oxidation-2>0?'+':''}${oxidation-2}`,'0',`${-oxidation>0?'+':''}${-oxidation}`],en:`Assign the usual oxidation states to the other atoms and set the sum equal to the molecule's total charge (zero). This gives ${element} = ${oxidation>0?'+':''}${oxidation}.`,ru:`Назначьте остальным атомам обычные степени окисления и приравняйте сумму заряду молекулы (нулю). Получаем ${element}: ${oxidation>0?'+':''}${oxidation}.`})},
        {topic:'Gas laws',vals:[[2,6,3],[4,5,10],[3,8,12],[5,4,10],[6,3,9]],make:([p1,v1,p2])=>{const v2=p1*v1/p2;return {q:`A fixed amount of gas occupies ${v1} L at ${p1} atm. At constant temperature its pressure becomes ${p2} atm. What is the new volume?`,a:`${v2} L`,w:[`${p1*v1*p2} L`,`${p2*v1/p1} L`,`${v1+p1-p2} L`,`${p1+p2} L`],en:`Boyle's law gives P₁V₁ = P₂V₂. Thus V₂ = (${p1} × ${v1}) ÷ ${p2} = ${v2} L.`,ru:`По закону Бойля—Мариотта P₁V₁ = P₂V₂. Значит V₂ = (${p1} × ${v1}) ÷ ${p2} = ${v2} л.`}}},
        {topic:'Reaction rates',vals:[['powder','smaller particles','larger surface area'],['a concentrated solution','more reactant particles per unit volume','more frequent effective collisions'],['a catalyst','an alternative pathway with lower activation energy','more particles able to react'],['higher temperature','faster-moving particles','more frequent energetic collisions'],['a sealed vessel at higher gas pressure','more gas particles per unit volume','more frequent collisions']],make:([change,reason,result])=>({q:`A reaction is repeated with ${change}. Why is the initial reaction rate likely to increase?`,a:`${reason}, causing ${result}.`,w:['The equilibrium position is removed and products disappear.','The atoms lose their mass, so fewer collisions are needed.','The activation energy becomes infinite.','The reaction changes into a physical separation.'],en:`${change[0].toUpperCase()+change.slice(1)} can increase the number or energy of effective collisions (or lower activation energy in the catalyst case), so the initial rate rises.`,ru:`Изменение «${change}» увеличивает число или энергию эффективных столкновений (а катализатор снижает энергию активации), поэтому начальная скорость растёт.`})}
    ];
    for(let i=0;i<5;i++) for(const t of chemTemplates){const v=t.vals[i],r=t.make(v);chemistry.push(item(`new-prac-chem-${String(chemistry.length+1).padStart(2,'0')}`,t.topic,r.q,r.a,r.w,r.en,r.ru));}

    const physics=[];
    const physicsTemplates=[
        {topic:'Speed',vals:[[90,1.5],[120,2],[150,2.5],[180,3],[210,3.5]],make:([d,t])=>{const a=d/t;return {q:`A cart travels ${d} m in ${t} s at constant speed. What is its speed?`,a:`${a} m s⁻¹`,w:[`${d*t} m s⁻¹`,`${d-t} m s⁻¹`,`${t/d} m s⁻¹`,`${a*2} m s⁻¹`],en:`Speed = distance ÷ time = ${d} ÷ ${t} = ${a} m s⁻¹.`,ru:`Скорость = путь ÷ время = ${d} ÷ ${t} = ${a} м/с.`}}},
        {topic:'Acceleration',vals:[[0,4,3],[2,14,4],[5,17,2],[3,15,3],[8,20,4]],make:([u,v,t])=>{const a=(v-u)/t;return {q:`A cyclist's velocity increases from ${u} m s⁻¹ to ${v} m s⁻¹ in ${t} s. What is the average acceleration?`,a:`${a} m s⁻²`,w:[`${(v-u)*t} m s⁻²`,`${v/t} m s⁻²`,`${(u+v)/t} m s⁻²`,`${t/(v-u)} m s⁻²`],en:`a = change in velocity ÷ time = (${v} − ${u}) ÷ ${t} = ${a} m s⁻².`,ru:`a = изменение скорости ÷ время = (${v} − ${u}) ÷ ${t} = ${a} м/с².`}}},
        {topic:"Newton's second law",vals:[[2,6],[3,5],[4,2],[5,3],[6,4]],make:([m,a])=>({q:`What resultant force is needed to accelerate a ${m} kg trolley at ${a} m s⁻²?`,a:`${m*a} N`,w:[`${m+a} N`,`${m/a} N`,`${a/m} N`,`${m*a+2} N`],en:`Newton's second law: F = ma = ${m} × ${a} = ${m*a} N.`,ru:`Второй закон Ньютона: F = ma = ${m} × ${a} = ${m*a} Н.`})},
        {topic:'Work',vals:[[12,5],[20,3],[15,8],[25,4],[30,2]],make:([f,d])=>({q:`A constant force of ${f} N moves a box ${d} m in the same direction. How much work is done?`,a:`${f*d} J`,w:[`${f+d} J`,`${f/d} J`,`${f*d/2} J`,`${d/f} J`],en:`Work = force × displacement in the direction of the force = ${f} × ${d} = ${f*d} J.`,ru:`Работа = сила × перемещение вдоль силы = ${f} × ${d} = ${f*d} Дж.`})},
        {topic:'Power',vals:[[600,20],[900,30],[1200,40],[1500,25],[800,16]],make:([w,t])=>({q:`A motor transfers ${w} J of energy in ${t} s. What is its average power?`,a:`${w/t} W`,w:[`${w*t} W`,`${t/w} W`,`${w+t} W`,`${w/t+10} W`],en:`Power = energy transferred ÷ time = ${w} ÷ ${t} = ${w/t} W.`,ru:`Мощность = переданная энергия ÷ время = ${w} ÷ ${t} = ${w/t} Вт.`})},
        {topic:'Density',vals:[[200,50],[360,120],[540,90],[400,80],[750,150]],make:([m,v])=>({q:`A solid has mass ${m} g and volume ${v} cm³. What is its density?`,a:`${m/v} g cm⁻³`,w:[`${m*v} g cm⁻³`,`${v/m} g cm⁻³`,`${m-v} g cm⁻³`,`${m/v+1} g cm⁻³`],en:`Density = mass ÷ volume = ${m} ÷ ${v} = ${m/v} g cm⁻³.`,ru:`Плотность = масса ÷ объём = ${m} ÷ ${v} = ${m/v} г/см³.`})},
        {topic:'Pressure',vals:[[180,0.03],[240,0.04],[360,0.06],[500,0.05],[420,0.07]],make:([f,a])=>({q:`A force of ${f} N acts normally on an area of ${a} m². What pressure is produced?`,a:`${f/a} Pa`,w:[`${f*a} Pa`,`${a/f} Pa`,`${f/a/10} Pa`,`${f+a} Pa`],en:`Pressure = force ÷ area = ${f} ÷ ${a} = ${f/a} Pa.`,ru:`Давление = сила ÷ площадь = ${f} ÷ ${a} = ${f/a} Па.`})},
        {topic:"Ohm's law",vals:[[12,4],[9,3],[15,5],[20,4],[18,6]],make:([v,r])=>({q:`A component has a potential difference of ${v} V and resistance ${r} Ω. What current flows through it?`,a:`${v/r} A`,w:[`${v*r} A`,`${r/v} A`,`${v+r} A`,`${v/r+1} A`],en:`Ohm's law I = V ÷ R = ${v} ÷ ${r} = ${v/r} A.`,ru:`По закону Ома I = V ÷ R = ${v} ÷ ${r} = ${v/r} А.`})},
        {topic:'Waves',vals:[[2,3],[4,0.5],[6,0.25],[3,2],[5,0.4]],make:([f,l])=>({q:`A wave has frequency ${f} Hz and wavelength ${l} m. What is its speed?`,a:`${f*l} m s⁻¹`,w:[`${f/l} m s⁻¹`,`${f+l} m s⁻¹`,`${l/f} m s⁻¹`,`${f*l+2} m s⁻¹`],en:`Wave speed v = frequency × wavelength = ${f} × ${l} = ${f*l} m s⁻¹.`,ru:`Скорость волны v = частота × длина волны = ${f} × ${l} = ${f*l} м/с.`})},
        {topic:'Gravitational potential energy',vals:[[2,5],[4,3],[1.5,8],[3,4],[5,2]],make:([m,h])=>{const e=m*10*h;return {q:`A ${m} kg object is lifted ${h} m. Use g = 10 m s⁻². What is its gain in gravitational potential energy?`,a:`${e} J`,w:[`${m*h} J`,`${m*10/h} J`,`${m+h+10} J`,`${e/2} J`],en:`ΔEₚ = mgh = ${m} × 10 × ${h} = ${e} J.`,ru:`ΔEₚ = mgh = ${m} × 10 × ${h} = ${e} Дж.`}}}
    ];
    for(let i=0;i<5;i++) for(const t of physicsTemplates){const r=t.make(t.vals[i]);physics.push(item(`new-prac-phys-${String(physics.length+1).padStart(2,'0')}`,t.topic,r.q,r.a,r.w,r.en,r.ru));}

    const reading=[];
    const readingTexts=[
        ['Restoring an urban stream','A city restored a short section of a concrete-lined stream by adding shallow bends, stones and native plants. The project did not make the channel wider, but it slowed the water during ordinary rainfall and created small pools where aquatic insects could shelter. After two years, surveys recorded more insect species and fewer sudden changes in water temperature. Engineers caution that the work cannot prevent flooding during every extreme storm: the surrounding drainage network still sends large volumes of water into the stream. The project is therefore described as habitat improvement and partial flow management, not a complete flood-control system.','The channel was not widened.','Small pools offered shelter for aquatic insects.','The drainage network still sends large flows during extreme storms.','Habitat improvement and partial flow management.','Complete flood prevention in all storms.'],
        ['A quiet improvement to crop storage','A cooperative began storing grain in sealed containers rather than open sacks. The containers did not increase the quantity harvested, but they limited access by insects and reduced moisture exchange with humid air. Members measured losses over one season and found fewer damaged kernels. The result varied between farms because containers were opened at different frequencies and some lids did not seal properly. The cooperative now trains members to inspect seals and record opening dates. It has not claimed that sealed storage eliminates spoilage; its aim is to reduce avoidable losses while keeping the grain accessible.','The containers changed storage conditions, not the harvest.','Poorly sealed lids and frequent opening affected outcomes.','Inspect seals and record opening dates.','Sealed containers eliminate all spoilage.'],
        ['Mapping a migrating shoreline','A research team compared aerial photographs of a sandy coast taken at five-year intervals. Some stretches moved landward after storms, while others remained nearly stable behind rocky headlands. The team also measured vegetation and sediment size, but it could not isolate a single cause for every change. A new seawall was built midway through the study, making one local comparison especially difficult. The researchers present the map as a record of observed movement and a guide for further monitoring. They warn that a line on the map should not be treated as a precise forecast of where the shore will be in a particular year.','Some coastal stretches changed more than others.','Aerial photos show positions at intervals but do not establish one cause.','It complicates comparison of that local stretch.','It should not be read as a precise year-by-year prediction.','The map proves the entire coast will move at the same rate.'],
        ['Why a museum label changed','A museum shortened one display label after visitors repeatedly stopped reading halfway through it. Curators did not remove the object’s date or maker; instead, they moved a technical description to a nearby panel and began the main label with the object’s everyday use. In a small trial, more visitors could recall why the object mattered, though the trial did not measure whether they learned more historical detail overall. The museum plans to test other labels and ask visitors what remains unclear. Its goal is not to make every explanation simpler at any cost, but to help readers find the central idea before deciding whether to explore the detail.','They shortened the main label and moved technical detail elsewhere.','The date and maker remained.','Visitors better recalled why the object mattered.','Whether total historical detail learned increased.','Removing every technical term from the museum.'],
        ['A battery for a remote sensor','A weather station on a mountain used a small solar panel to charge its battery. In winter, short daylight and snow cover reduced charging, so the station sampled less often to conserve power. The change preserved its ability to report major temperature shifts, but it left gaps in fine-grained data. Researchers compared the winter record with a nearby station and found that broad cold spells appeared in both. They did not use the comparison to reconstruct every missing hour. Instead, they mark the gaps and discuss how sampling frequency affects the questions the data can answer.','Short daylight and snow reduced charging.','It preserved major temperature reports but left fewer detailed readings.','Broad cold spells were seen at both stations.','It cannot recover every unrecorded hour.','Sampling frequency places limits on interpretation.'],
        ['The return of a night pollinator','At a botanical garden, staff planted night-blooming flowers near a dark path and dimmed lights during the late evening. Moth visits increased over the next month, but the staff did not attribute the change to flowers alone. Weather was warmer than in the previous month, and a nearby construction site had also reduced nighttime noise. The garden plans to repeat the observations in another season and compare lit and dim paths. The early result is encouraging, yet the team treats it as a reason for a better-controlled study rather than proof that one intervention caused the increase.','Flowers and reduced lighting were introduced together.','Warmer weather and lower noise also changed.','Repeat observations and compare lit and dim paths.','One intervention caused the increase.','They regard it as promising but not causal proof.'],
        ['Reading tree rings carefully','A tree adds a growth ring in many temperate climates, and ring width can reflect conditions during a growing season. Researchers studying a dry valley compared rings from several trees rather than relying on a single trunk. Narrow rings appeared in years also recorded as dry in local archives, but disease and competition can affect an individual tree. By combining samples, the team reduced the influence of unusual local damage. The resulting chronology offers clues about past droughts; it does not measure rainfall directly, and the researchers report uncertainty where the records disagree.','Ring width can reflect growing-season conditions.','Disease and competition may affect a single tree.','Combining samples reduces the effect of individual anomalies.','It is indirect evidence and includes uncertainty.','Each narrow ring proves exactly how much rain fell.'],
        ['A safer crossing for frogs','During spring migration, frogs crossed a rural road to reach breeding ponds. Volunteers installed temporary barriers that guided many animals toward a tunnel under the road. Counts of road casualties fell at the monitored stretch, while tunnel use rose. The team did not count every frog in the surrounding landscape, so it cannot estimate the total population from these observations. The barriers also need daily checks: a fallen section can direct animals back onto the road. The project measures a local safety intervention, not a complete solution to habitat fragmentation.','The barriers guided frogs toward an under-road tunnel.','The monitored stretch had fewer casualties and more tunnel use.','The total landscape population was not counted.','The barriers need frequent maintenance.','It addresses one local crossing, not all fragmentation.'],
        ['When a forecast is useful','A public health office began issuing heat alerts when several forecast indicators crossed a threshold. The alert does not predict illness for a particular person; it prompts clinics and community groups to prepare for a higher-risk period. After the first summer, staff found that more calls were made to older residents, but they could not determine whether the alerts alone caused this change. Some districts had also expanded outreach teams. The office now records both alert dates and outreach activity so that later evaluations can distinguish a useful warning from the response it triggers.','It signals a period of elevated risk, not an individual diagnosis.','More calls were made to older residents.','Other outreach changes may explain part of the increase.','Track warnings and responses separately.','The alert alone caused every increase in calls.'],
        ['A repairable household appliance','A small manufacturer redesigned a kettle so that its heating element could be replaced with common tools. The new model costs slightly more to assemble, but the company expects fewer whole appliances to be discarded when the element fails. That expectation depends on replacement parts remaining available and owners choosing repair. The company has so far reported repair requests, not a long-term reduction in waste. An independent group is tracking product life spans to test whether the design changes disposal patterns. The redesign makes repair easier; it does not guarantee that every kettle will be repaired.','The heating element can be replaced with common tools.','It costs slightly more to assemble.','Parts availability and owner choices affect whether repairs happen.','Long-term waste reduction has not yet been demonstrated.','Every appliance will certainly be repaired.']
    ];
    const readingQuestionsPerPassage=[
        [
            ['What changed in the restored stream section?',0,'The passage says the team added bends, stones and native plants, but explicitly states that the channel was not widened. Choose the statement that preserves this distinction.','В тексте сказано, что в русло добавили изгибы, камни и местные растения. При этом автор отдельно уточняет: русло не расширяли. Поэтому выбираем утверждение о том, что его ширина не изменилась.'],
            ['According to the passage, why did insect surveys show improvement?',1,'The restored channel created small pools where aquatic insects could shelter. Later surveys found more insect species; the shelter is the relevant explanation in the passage.','После восстановления появились небольшие заводи, где водные насекомые могли укрываться. Спустя два года исследователи обнаружили больше видов насекомых. Связываем улучшение именно с появлением укрытий.'],
            ['What limitation remains during extreme storms?',2,'The engineers explain that the surrounding drainage network still sends large volumes of water into the stream. Slowing ordinary flows therefore cannot guarantee protection during every extreme storm.','Инженеры предупреждают: окружающая сеть водоотвода всё ещё направляет в ручей большой объём воды. Замедление обычного потока помогает, но при сильном ливне не гарантирует защиты от наводнения.'],
            ['Which description best captures the project’s stated purpose?',3,'The final sentence describes two aims: improving habitat and managing part of the flow. The warning about extreme storms rules out complete flood prevention.','В последнем предложении названы две цели: улучшить среду обитания и частично управлять потоком. Полной защитой от наводнений проект не называют: выше автор объясняет ограничение при сильных ливнях.'],
            ['Which claim would the researchers reject?',4,'The passage explicitly says the work cannot prevent flooding in every extreme storm. A claim that it prevents every extreme flood reverses that warning, so it is the claim to reject.','Нужно найти утверждение, с которым исследователи не согласились бы. В тексте прямо сказано, что работы не могут предотвратить наводнение при любом сильном ливне. Поэтому утверждение о защите от всех экстремальных наводнений противоречит тексту.']
        ],
        [
            ['What did the new containers directly change?',0,'They changed the storage environment, not the amount harvested.','Они изменили условия хранения, а не объём урожая.'],
            ['Why did losses differ between farms?',1,'Opening frequency and imperfect seals varied.','Частота открывания и качество уплотнения крышек различались.'],
            ['What is the cooperative doing next?',2,'It trains members to inspect seals and record openings.','Кооператив обучает проверять уплотнения и фиксировать открывания.'],
            ['Which claim is too strong for the evidence?',3,'The passage says the containers reduce losses, not eliminate all spoilage.','В тексте говорится о сокращении потерь, а не полном устранении порчи.'],
            ['What is the main idea?',0,'The method can reduce avoidable storage losses, but its effect depends on use.','Метод уменьшает предотвратимые потери, но результат зависит от использования.']
        ],
        [
            ['What general pattern did the team observe?',0,'Some coastal stretches moved while others were stable.','Одни участки берега смещались, другие оставались стабильными.'],
            ['What can aerial photographs establish here?',1,'They record positions over time, but do not isolate a cause.','Они фиксируют положение берега во времени, но не выделяют причину.'],
            ['Why was one local comparison difficult?',2,'The seawall was introduced during the study.','Во время исследования построили волнорез.'],
            ['How should readers use the map?',3,'It records movement and guides monitoring, but is not a precise forecast.','Карта показывает перемещение и помогает планировать наблюдения, но не даёт точного прогноза.'],
            ['Which conclusion is not supported?',4,'The passage says coast segments behaved differently.','В тексте говорится, что участки побережья менялись по-разному.']
        ],
        [
            ['What did curators change?',0,'They shortened the main label and moved detail to another panel.','Кураторы сократили основную подпись и перенесли подробности на соседнюю панель.'],
            ['What information did they keep?',1,'The date and maker remained on the main label.','Дата и имя создателя остались в подписи.'],
            ['What improved in the trial?',2,'Visitors more often recalled why the object mattered.','Посетители чаще вспоминали, почему предмет важен.'],
            ['What did the trial leave unanswered?',3,'It did not measure total historical detail learned.','В испытании не измеряли, сколько исторических подробностей усвоили в целом.'],
            ['What is the museum’s broader aim?',1,'It wants readers to find the main idea and then explore details.','Музей хочет, чтобы читатели сначала понимали основную идею, а затем изучали детали.']
        ],
        [
            ['What reduced the station’s winter charging?',0,'Short daylight and snow cover reduced the solar input.','Короткий световой день и снег уменьшали заряд от панели.'],
            ['What was the consequence of sampling less often?',1,'Major shifts remained visible, but the record had finer-detail gaps.','Основные изменения фиксировались, но подробных измерений стало меньше.'],
            ['What did comparison with the nearby station show?',2,'Both records showed broad cold spells.','Обе записи показывали продолжительные периоды похолодания.'],
            ['What could the team not do?',3,'It did not reconstruct each missing hour.','Команда не восстановила каждое пропущенное измерение.'],
            ['What general lesson does the passage draw?',4,'Sampling frequency determines which questions the data can answer.','Частота измерений влияет на то, на какие вопросы могут ответить данные.']
        ],
        [
            ['What two changes did the garden make?',0,'It planted night-blooming flowers and dimmed lights.','В саду посадили ночные цветы и приглушили освещение.'],
            ['What other conditions changed during the observation?',1,'The weather was warmer and nearby noise fell.','Погода была теплее, а шум поблизости уменьшился.'],
            ['What will the garden do next?',2,'Repeat the observations and compare lit with dim paths.','Повторит наблюдения и сравнит освещённые и затемнённые дорожки.'],
            ['Which statement overstates the result?',3,'Several changes occurred together, so one cause is not established.','Изменения происходили одновременно, поэтому единственная причина не установлена.'],
            ['How do the staff interpret the early result?',4,'It is encouraging but needs a controlled follow-up.','Результат обнадёживает, но требует контролируемого продолжения.']
        ],
        [
            ['What can tree-ring width reflect?',0,'It can reflect conditions during a growing season.','Ширина кольца может отражать условия сезона роста.'],
            ['Why can one tree be misleading?',1,'Disease and competition can affect its growth.','На рост дерева могут влиять болезнь и конкуренция.'],
            ['Why did the researchers use several trees?',2,'Combining samples reduces individual anomalies.','Объединение образцов уменьшает влияние особенностей одного дерева.'],
            ['What is a limitation of the chronology?',3,'It is indirect evidence and uncertainty remains where records disagree.','Это косвенное свидетельство; при расхождении записей остаётся неопределённость.'],
            ['Which interpretation is not justified?',4,'A narrow ring does not give an exact rainfall amount.','Узкое кольцо не указывает точное количество осадков.']
        ],
        [
            ['How were frogs directed toward the tunnel?',0,'Temporary barriers guided them to the under-road passage.','Временные барьеры направляли лягушек к подземному переходу.'],
            ['What changed at the monitored road stretch?',1,'Casualties fell and tunnel use increased.','Число погибших снизилось, а использование тоннеля выросло.'],
            ['Why can’t the team estimate the whole population?',2,'It did not count frogs across the surrounding landscape.','Команда не считала лягушек во всём окружающем ландшафте.'],
            ['Why must barriers be checked daily?',3,'A fallen section can redirect animals onto the road.','Упавший участок может направить животных обратно на дорогу.'],
            ['What does the project measure?',4,'A local crossing intervention, not a complete habitat solution.','Локальную меру на переходе, а не полное решение проблемы фрагментации.']
        ],
        [
            ['What does a heat alert communicate?',0,'It warns of a higher-risk period, not an individual diagnosis.','Оно предупреждает о периоде повышенного риска, а не ставит диагноз человеку.'],
            ['What outcome did staff observe?',1,'More calls were made to older residents.','Пожилым жителям звонили чаще.'],
            ['Why is the cause of that increase uncertain?',2,'Some districts also expanded their outreach teams.','Некоторые районы также расширили команды помощи.'],
            ['What will the office record separately?',3,'Alert dates and outreach activity.','Даты предупреждений и работу служб помощи.'],
            ['What is the purpose of separate records?',4,'They help distinguish the warning from the response it triggers.','Так можно отделить предупреждение от вызванной им реакции.']
        ],
        [
            ['What feature makes the kettle easier to repair?',0,'The heating element can be replaced with common tools.','Нагревательный элемент заменяется обычными инструментами.'],
            ['What cost does the redesign introduce?',1,'Assembly costs slightly more.','Сборка обходится немного дороже.'],
            ['What does the expected waste reduction depend on?',2,'Parts must remain available and owners must choose repair.','Запчасти должны оставаться доступными, а владельцы — выбирать ремонт.'],
            ['What has not yet been shown?',3,'A long-term reduction in discarded appliances.','Долгосрочное сокращение выброшенной техники.'],
            ['What is the most accurate conclusion?',4,'The redesign enables repair but cannot guarantee it.','Новая конструкция упрощает ремонт, но не гарантирует его.']
        ]
    ];
    const readingOptionsByPassage = [
        [
            ['The channel was not widened.','The channel was widened.','A lake replaced the stream.','The stream was moved underground.'],
            ['The pools provided shelter for aquatic insects.','The stones eliminated all insects.','The plants increased water temperature.','The stream was drained.'],
            ['The drainage network still sends large volumes into the stream.','The stream has no connection to city drains.','The project stopped all rainfall.','The channel was closed during storms.'],
            ['Habitat improvement and partial flow management.','Complete flood prevention in every storm.','A project to widen the channel.','A plan to remove aquatic life.'],
            ['The work prevents every extreme flood.','The project improved habitat.','The flow slowed during ordinary rainfall.','Some insects gained shelter.']
        ],
        ...Array.from({length:9}, (_, p) => readingQuestionsPerPassage[p + 1].map(([q, answer], j) => {
            const passage = readingTexts[p + 1][1];
            const statements = passage.split('. ').map(x => x.trim().replace(/[.]$/, '') + '.');
            const correctText = [
                'They changed storage conditions, not the harvest.', 'Poorly sealed lids and frequent opening affected outcomes.', 'Inspect seals and record opening dates.', 'Sealed containers eliminate all spoilage.', 'The method reduces avoidable losses, but results depend on use.',
                'Some coastal stretches changed more than others.', 'Aerial photos show positions at intervals but do not establish one cause.', 'A seawall was built midway through the study.', 'The map is not a precise year-by-year forecast.', 'The entire coast will move at the same rate.',
                'They shortened the main label and moved technical detail elsewhere.', 'The date and maker remained.', 'Visitors better recalled why the object mattered.', 'Whether visitors learned more historical detail overall.', 'Readers should find the central idea before exploring detail.',
                'Short daylight and snow cover reduced solar charging.', 'Sampling less often preserved major reports but left detail gaps.', 'Both stations recorded broad cold spells.', 'They did not reconstruct every missing hour.', 'Sampling frequency limits which questions data can answer.',
                'They planted night-blooming flowers and dimmed lights.', 'The weather was warmer and nighttime noise fell.', 'Repeat observations and compare lit and dim paths.', 'One intervention alone caused the increase.', 'The result is encouraging but does not prove causation.',
                'Ring width can reflect growing-season conditions.', 'Disease and competition can affect one tree.', 'Combining samples reduces individual anomalies.', 'The chronology is indirect evidence with uncertainty.', 'A narrow ring proves the exact rainfall amount.',
                'Temporary barriers guided frogs toward an under-road tunnel.', 'Casualties fell and tunnel use increased at the monitored stretch.', 'The team did not count frogs across the surrounding landscape.', 'A fallen barrier can direct animals onto the road.', 'The project measures a local crossing intervention.',
                'It warns of a higher-risk period, not an individual diagnosis.', 'More calls were made to older residents.', 'Some districts also expanded outreach teams.', 'Record alert dates and outreach activity separately.', 'The alert alone caused every increase in calls.',
                'The heating element can be replaced with common tools.', 'Assembly costs slightly more.', 'Parts availability and owner choices affect repair.', 'A long-term reduction in discarded appliances has not yet been shown.', 'The redesign enables repair but cannot guarantee it.'
            ][(p + 1) * 5 + j];
            const distractors = statements.filter(x => x !== correctText && x.length < 180).slice(0, 4);
            while (distractors.length < 4) distractors.push(['This is not stated in the passage.','The passage gives no evidence for this claim.','This conclusion goes beyond the evidence.','This reverses the passage’s conclusion.'][distractors.length]);
            return [correctText, ...distractors];
        }))
    ];
    readingTexts.forEach(([title,passage],p)=>{
        const questions=[];
        for(let j=0;j<5;j++){
            const [q,correctIndex,expEn,expRu]=readingQuestionsPerPassage[p][j];
            const choices=readingOptionsByPassage[p][j];
            const id=`new-prac-read-p${String(p+1).padStart(2,'0')}-q${String(j+1).padStart(2,'0')}`;
            questions.push(passageQuestion(id,'Reading comprehension',q,choices[0],choices.slice(1),expEn,expRu));
        }
        reading.push({id:`new-prac-read-p${String(p+1).padStart(2,'0')}`,title,passage,questions});
    });

    window.DB_PRACTICE_SETS = { Reading: reading, Math: math, Logic: logic, Biology: biology, Chemistry: chemistry, Physics: physics };
})();







