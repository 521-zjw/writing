TASK2 = TASK2.concat([
  {
    id: "t2-adv-lectures",
    task: 2,
    type: "advantage",
    typeLabel: "优缺点",
    demand: "outweigh",
    title: "大学大课改成短录像",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some universities are replacing long lectures in large halls with short recorded lessons that students watch online. Do the advantages of this change outweigh the disadvantages?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "这是优缺点比重题。变化很具体：长的大课被短的线上录像取代，不是“电脑对学习好不好”。\n\n优点：可以暂停、重看难的一段；不同速度的学生不用被一次大课拖着走；教室可以留给讨论。\n\n缺点：录像没有当场提问；学生更容易攒着不看；大课里偶发的追问和同学的反应消失了。如果大学用录像省下教授的时间，却不安排小班，短视频就只是更便宜的讲授。\n\n立场要明确 outweigh。比较好写的是：优点更大，但只在录像配套提问课的时候；如果完全取代见面，缺点更大。选一个写到底。",
    band6: "Some universities are replacing long lectures with short recorded lessons that students watch online. There are advantages to this change, but I do not think they outweigh the disadvantages if the recordings simply replace contact with teachers.\n\nThe main advantage is control over time. Students can pause a difficult explanation and watch it again before a test. A short recording is also easier to fit around a part-time job than a two-hour lecture in a large hall. Universities can then use classrooms for smaller discussions instead of repeating the same talk. For a basic topic, a clear six-minute explanation may teach more than a long session that students cannot rewind.\n\nHowever, a recording cannot see that a room has become confused. In a live lecture, a student can ask a question and the answer helps everyone. Online, many students save the videos and never watch them carefully. They also lose the habit of appearing at a set time and concentrating with other people. If the university's real aim is to reduce teaching hours, the short lessons are just a cheaper lecture, not a better one.\n\nIn my view, the disadvantages outweigh the advantages when recordings replace lectures completely. Short videos are useful as preparation, but students still need a time when they can ask questions and be expected to attend. A file can repeat an explanation; it cannot notice that a class has misunderstood one word. Universities that keep a discussion after the recording get the benefit of replay without losing that correction. If the video is the only teaching, many students will leave it unopened until the exam.",
    bandHigh: "Replacing a long lecture in a crowded hall with a short recording looks, at first, like an obvious improvement. Students can replay the minute they missed, and the room can be kept for discussion. I am not convinced that these advantages outweigh the disadvantages if the recording becomes the whole of the teaching.\n\nThe benefit is real for content that is stable and sequential. A six-minute explanation of a formula, which a student can pause and test immediately, is often better than hearing it once from the back of a hall. Students who work paid shifts can study at a time when they are awake. Used this way, the recording removes the worst feature of the large lecture: one speed for several hundred people, and no rewind.\n\nWhat disappears is the correction of a live misunderstanding. A lecturer who sees blank faces can stop, try a second example and discover that the problem was a single word. A file cannot do that. There is also a study habit at stake. When every lesson can be watched later, a surprising number of students reach the week of the exam with a list of unopened links. The university then has the appearance of teaching without a moment at which anyone had to think in the company of others. The change saves money most cleanly when it deletes that moment.\n\nOn balance, the disadvantages are greater if short recordings simply stand in for lectures. They outweigh the costs only when they are preparation for a class in which students must still turn up and ask.",
    patterns: [
      { en: "I am not convinced that the advantages outweigh the disadvantages if ...", zh: "用 if 把 outweigh 的判断限定在一种做法上。" },
      { en: "The benefit is real for content that is stable and sequential.", zh: "优点不要写成对所有课都成立。" },
      { en: "What disappears is ...", zh: "缺点段用一个名词开头，直接说失去了什么。" },
      { en: "The change saves money most cleanly when it deletes that moment.", zh: "点出学校可能用这个变化省成本。" },
      { en: "They outweigh the costs only when they are preparation for a class.", zh: "结尾把“什么时候优点才更大”说清楚。" }
    ],
    lexis: [
      { en: "lecture", zh: "大课", ex: "Long lectures are being replaced." },
      { en: "recorded lesson", zh: "录好的课", ex: "Students watch a short recorded lesson." },
      { en: "pause", zh: "暂停", ex: "Students can pause a difficult minute." },
      { en: "rewind", zh: "倒回去再看", ex: "A live hall offers no rewind." },
      { en: "misunderstanding", zh: "理解错了", ex: "Live teaching can catch a misunderstanding." },
      { en: "unopened", zh: "点开都没点开的", ex: "Students arrive with unopened links." },
      { en: "stand in for", zh: "用来代替", ex: "Videos should not stand in for all teaching." },
      { en: "on balance", zh: "权衡之后", ex: "On balance, the loss is greater." }
    ],
    coverage: [
      { label: "录像短课", terms: ["record", "video", "online"] },
      { label: "原来的大课", terms: ["lecture"] },
      { label: "优点", terms: ["advantage", "benefit"] },
      { label: "缺点", terms: ["disadvantage", "disappears", "cannot", "lose"] },
      { label: "是否压过", terms: ["outweigh", "on balance", "not convinced"] }
    ]
  },
  {
    id: "t2-adv-apartments",
    task: 2,
    type: "advantage",
    typeLabel: "优缺点",
    demand: "outweigh",
    title: "住在市中心的极小公寓",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "A growing number of young workers are choosing to live in very small apartments close to their jobs in the city centre. Do the advantages of this choice outweigh the disadvantages?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "人是 young workers，选择是 very small apartments，地点是靠近市中心工作的地方。优点围绕通勤和城市生活，缺点围绕空间、健康和钱并不一定更省。\n\n优点：每天少一个小时通勤，工作日更从容；下班后还能用到市中心的馆和店。\n\n缺点：极小的房间很难在家做饭、请朋友或安静休息；租金按每平方米算往往更贵；一旦换工作到别处，这个“靠近”的好处立刻消失。长期住在放不下一张桌子的房间里，在家工作或学习会很差。\n\n可以判断优点对刚工作、经常加班的几年更大，但对“一直这样住”缺点更重。选一个清楚的 outweigh。",
    band6: "More young workers are choosing very small apartments near their jobs in the city centre. This choice has advantages, but I think the disadvantages outweigh them if the apartment is their only home for a long time.\n\nThe biggest advantage is time. A worker who can walk to the office may save an hour of commuting each day. That time can be used for sleep, exercise or cooking. Living centrally also makes it easier to meet friends or use a library after work. For a young employee in the first years of a demanding job, being close to the workplace can reduce stress.\n\nHowever, a very small flat creates daily limits. There may be no real table, little storage and nowhere for a guest to sit. Working from home or studying in the evening becomes difficult. Rents per square metre in the centre are often high, so the worker pays more and gets less space. If the job moves to another district, the main advantage disappears but the cramped room remains. Health can suffer when a person sleeps, eats and works in one small space.\n\nIn my opinion, the disadvantages outweigh the advantages as a long-term way of living. A small central flat can be a sensible short stage. It is a poor permanent home. The saved commute is valuable in a first job, but a room without a table, storage or space for a guest makes ordinary life harder every evening. High rent for that limited space is a further cost. If the job later moves, the worker keeps the cramped flat and gains a commute as well.",
    bandHigh: "Young workers who rent a very small apartment beside the office are buying back time. I accept that advantage, but I do not think it outweighs the disadvantages when the tiny flat becomes the whole of their housing for years.\n\nThe case for the choice is the day it gives back. A walk to work can replace an hour in a crowded carriage, and the evening is long enough to exercise or see someone without a last train to catch. In a first job with unpredictable hours, that margin is not a luxury. The city centre also concentrates the services a newcomer actually uses, from a late clinic to a cheap place to eat, so the small room is not the whole of the life.\n\nThe room still has to function as a home. A space that cannot hold a table, a second person and a proper night's quiet makes cooking, friendship and recovery all harder. Central rents are often high for each square metre, which means the worker may pay a premium in order to live with fewer of the ordinary supports of a household. The location advantage is also brittle: it depends on one job staying where it is. A transfer across the city leaves the resident with the cramped flat and a new commute. Over several years, the lost space matters more than the saved journey.\n\nOn balance, the disadvantages outweigh the advantages as a lasting arrangement. A tiny central flat is a reasonable bridge at the start of a career, not a good definition of how those workers should live.",
    patterns: [
      { en: "I accept that advantage, but I do not think it outweighs the disadvantages when ...", zh: "先承认优点，再用 when 把反超的条件说清。" },
      { en: "The case for the choice is the day it gives back.", zh: "优点集中写成一种收获，而不是列三个 good。" },
      { en: "The room still has to function as a home.", zh: "缺点段第一句把标准从通勤改成“它还是不是家”。" },
      { en: "The location advantage is brittle: it depends on ...", zh: "用冒号解释一个优点为什么不稳。" },
      { en: "It is a reasonable bridge, not a good definition of how to live.", zh: "结尾允许短期，否定长期。" }
    ],
    lexis: [
      { en: "apartment", zh: "公寓", ex: "Very small apartments are close to the office." },
      { en: "commute", zh: "通勤", ex: "A walk replaces a long commute." },
      { en: "cramped", zh: "狭窄的", ex: "The cramped room remains after a job move." },
      { en: "square metre", zh: "每平方米", ex: "The rent per square metre is high." },
      { en: "premium", zh: "更高的价钱", ex: "Workers pay a premium for less space." },
      { en: "brittle", zh: "一变就没了的", ex: "The location advantage is brittle." },
      { en: "long-term", zh: "长期的", ex: "It is a weak long-term home." },
      { en: "on balance", zh: "总体来看", ex: "On balance, the lost space matters more." }
    ],
    coverage: [
      { label: "小公寓", terms: ["apartment", "flat", "small", "tiny"] },
      { label: "靠近工作", terms: ["job", "office", "work", "centre", "center"] },
      { label: "年轻人", terms: ["young"] },
      { label: "优点如通勤", terms: ["advantage", "commute", "time", "walk"] },
      { label: "缺点如空间", terms: ["disadvantage", "space", "cramped", "rent"] },
      { label: "哪边更重", terms: ["outweigh", "on balance"] }
    ]
  },
  {
    id: "t2-prob-shops",
    task: 2,
    type: "problem",
    typeLabel: "问题与措施",
    demand: "problems-solutions",
    title: "社区小店关掉之后",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "In many neighbourhoods, small local shops are closing because residents prefer large out-of-town shopping centres. What problems does this cause, and what can be done about them?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "问题—措施题，两问都要写够。原因题目已经给了：居民更爱去城外大商场。不要再用整段重复原因。\n\n问题可以写两个：没有车或行动不便的人买不到日常东西；街道变空，人更少走路，社区里偶然的见面也少了。可选第三个：大商场一停业或公交一断，整个社区没有备份。\n\n措施要对应问题，不要突然写教育孩子。例如：降低小店的物业税或租金、允许商场班车的同时保证到本地商业街的公交、空店面以较低租金给日用品店。措施要有执行者：市政府、公交公司、商场本身。",
    band6: "In many neighbourhoods, small shops are closing because people prefer large shopping centres outside the town. This causes real problems for daily life, but local government and the centres themselves can reduce the damage.\n\nThe first problem is access. Older residents and people without a car lose an easy place to buy bread, medicine or a newspaper. A shopping centre may be cheaper, but the bus there can be infrequent. When the last local shop closes, a short walk becomes a planned trip. Another problem is the street itself. Empty shops make a neighbourhood feel unused. People walk less, and they meet their neighbours less often. If every household drives out of town for ordinary goods, the area has no backup when the bus is cancelled or the centre reduces its hours.\n\nSeveral measures are possible. Councils can cut business taxes for small shops that sell daily goods, so rents and costs are easier to survive. Bus routes should connect neighbourhoods to centres without making the local street impossible to reach. Shopping centres could also be required to support a delivery or a shuttle for people who cannot travel, funded from their own business. Empty units can be offered at a lower rent to a grocer or a pharmacy.\n\nThese steps will not bring back every shop. They can, however, stop a neighbourhood from depending on one distant building for basic needs. A lower tax, a usable bus and a cheap empty unit are practical ways to keep bread, medicine and a meeting place within walking distance. Residents can still choose the large centre for a weekly shop. The local street only needs enough trade to survive.",
    bandHigh: "Once residents do most of their shopping in large centres on the edge of town, the small shops on the walk from home start to close. The problems are practical before they are sentimental, and they can be reduced without pretending that every old shop should be preserved.\n\nThe sharpest problem is that ordinary goods move out of walking distance. An older person, or anyone without a car, may face an infrequent bus in order to buy bread or collect a prescription. What used to be a ten-minute errand becomes an appointment. A second problem is the loss of a fallback. If the centre cuts late opening, or a bus route is withdrawn, the neighbourhood has nowhere else to buy basic items. Empty frontages also thin out the street: fewer reasons to walk mean fewer casual meetings and a road that feels unused after six. The preference for the centre is understandable; the result is a place that only works for people who can leave it.\n\nThe useful measures match those problems. Local authorities can reduce business rates for shops that sell daily necessities, which attacks the cost gap without banning the centre. Bus timetables should include the local row of shops, not only the retail park. As a condition of further expansion, a centre can fund a shuttle or a delivery round for residents who cannot travel. Vacant units can be let, for a limited period, at a lower rent to a grocer or pharmacy.\n\nNone of this restores every closed shop. It does keep basic trade inside the neighbourhood, so a preference for the large centre does not become a community with no shop at all.",
    patterns: [
      { en: "The problems are practical, and they can be reduced without pretending that ...", zh: "开头同时预告问题和措施，并限制你的目标。" },
      { en: "The sharpest problem is that ... A second problem is ...", zh: "问题用序数排开，每段不要混进措施。" },
      { en: "The useful measures match those problems.", zh: "措施段第一句声明一一对应。" },
      { en: "Authorities can ..., which attacks ...", zh: "每个措施后面用 which 说明它打在哪个问题上。" },
      { en: "None of this restores every shop. It does keep ...", zh: "结尾承认做不到全部，避免措施写成万能。" }
    ],
    lexis: [
      { en: "neighbourhood", zh: "社区、街区", ex: "Small shops are closing in many neighbourhoods." },
      { en: "out-of-town", zh: "城外的", ex: "Out-of-town centres draw regular customers away." },
      { en: "access", zh: "是否去得了", ex: "The first problem is access to basic goods." },
      { en: "errand", zh: "跑一趟腿", ex: "A short errand becomes a long trip." },
      { en: "business rates", zh: "商业房产税", ex: "Councils can reduce business rates for small shops." },
      { en: "shuttle", zh: "接驳班车", ex: "The centre could fund a shuttle." },
      { en: "vacant", zh: "空着的", ex: "Vacant units can be let more cheaply." },
      { en: "fallback", zh: "退一步还有的选择", ex: "The street loses its fallback." }
    ],
    coverage: [
      { label: "小店关闭", terms: ["small shop", "local shop", "closing", "close"] },
      { label: "大商场", terms: ["shopping centre", "shopping center", "centre", "center"] },
      { label: "造成的问题", terms: ["problem"] },
      { label: "买东西不方便", terms: ["bus", "car", "walk", "access", "distance"] },
      { label: "措施", terms: ["measure", "tax", "rent", "bus", "shuttle", "council", "authorit"] }
    ]
  },
  {
    id: "t2-cause-sleep",
    task: 2,
    type: "problem",
    typeLabel: "原因与影响",
    demand: "causes-effects",
    title: "越来越多成年人睡不够",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "A rising number of working adults report that they regularly sleep for less than six hours a night. What are the causes of this trend, and what effects can it have on society?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "这是原因和影响，不是要求你写怎么治疗失眠。两问都要展开。\n\n原因选两个能解释“趋势”的，不要只写个人焦虑：一是工作时间延伸到晚上，消息和邮件让人睡前还在回应；二是班次和通勤变长，可用的夜晚被切短。屏幕是原因的一部分，但要连到工作或习惯，避免只说 phones are bad。\n\n影响写到社会而不只是“人会累”：工作场所出错和事故、医疗系统要处理可以预防的疲劳、家庭里成年人对孩子更没耐心。用 can，因为题目是 can it have。\n\n一段原因，一段影响，结尾用一两句把两边扣上，不要变成解决方案大段。",
    band6: "More working adults say they regularly sleep for less than six hours a night. This trend has clear causes, and it can affect society as well as the individual.\n\nOne cause is the way work now continues after people leave the office. Email and messages arrive in the evening, and many employees feel they should reply before morning. A second cause is time spent travelling. If a worker leaves home early and returns late, the night is already short before any leisure begins. Screens make this worse because people stay on them in bed, but the deeper reason is that work and commuting occupy hours that used to be for sleep. Shift work has the same effect, since the hours available for rest keep changing.\n\nThe effects can spread beyond tired workers. People who sleep too little make more mistakes, which matters in jobs such as driving, nursing and construction. Health services may have to treat problems that start with long-term fatigue. At home, exhausted adults have less patience with children and partners, so the cost is not only lower productivity. A society in which regular short sleep is normal may also start to treat rest as a weakness.\n\nIn short, late work, travel and irregular hours are pushing sleep below six hours, and the results can include more errors, more health demand and more strain in families. The trend is social because the hours are set by employers, journeys and shifts, not only by personal choice. Tired drivers, nurses and parents then pass the cost on to other people. A culture that praises the shortest night will make the pattern even harder to reverse.",
    bandHigh: "A growing share of working adults now say that a night of less than six hours is normal for them. The causes sit in the organisation of the day, and the effects do not stop at the person who is tired.\n\nThe first cause is that work no longer ends when the building closes. Messages arrive after dinner, and in many jobs the employee who answers them is treated as the committed one. Sleep is what remains after that last reply. Travel tightens the same evening. A long commute eats the margin in which someone might have gone to bed at a consistent hour, and shift patterns move the margin altogether, so the body never keeps one timetable. Screens matter, but mainly as the tool that lets the working day follow people into the bedroom. The trend is therefore not a sudden dislike of sleep; it is a day that has been stretched until six hours looks like the realistic maximum.\n\nThe social effects follow from that arithmetic. Fatigue raises the chance of error in driving, care and any job where attention is the safety system. Health services then meet illnesses and accidents that shorter nights help to produce, which is a public cost, not a private mood. Households pay as well: adults who are chronically short of sleep are less patient with children and less able to share the evening's work. A culture can begin to admire the person who sleeps least, and once that happens the trend defends itself.\n\nLate work, long journeys and irregular shifts are cutting nights short. The likely effects are more mistakes, heavier demand on health care, and families with less energy left for each other.",
    patterns: [
      { en: "The causes sit in ..., and the effects do not stop at the individual.", zh: "开头同时框住原因和影响两个问题。" },
      { en: "Sleep is what remains after that last reply.", zh: "用一个具体画面解释原因，比 people are busy 清楚。" },
      { en: "The trend is not A; it is B.", zh: "纠正一个太简单的原因，显示你在选择。" },
      { en: "The social effects follow from that.", zh: "影响段明确换题，避免还在写原因。" },
      { en: "A culture can begin to admire the person who sleeps least.", zh: "社会影响可以写到观念，但要接在具体后果之后。" }
    ],
    lexis: [
      { en: "working adult", zh: "在职成年人", ex: "More working adults sleep under six hours." },
      { en: "trend", zh: "趋势", ex: "The trend has organisational causes." },
      { en: "commute", zh: "通勤", ex: "A long commute shortens the evening." },
      { en: "shift work", zh: "轮班", ex: "Shift work stops the body keeping one timetable." },
      { en: "fatigue", zh: "疲劳", ex: "Fatigue raises the chance of error." },
      { en: "productivity", zh: "产出", ex: "The cost is not only lower productivity." },
      { en: "chronically", zh: "长期地", ex: "Adults who are chronically short of sleep." },
      { en: "strain", zh: "压力、紧张", ex: "Families live with more strain." }
    ],
    coverage: [
      { part: "a", label: "原因", terms: ["cause", "because", "reason", "due to"] },
      { part: "a", label: "工作或通勤", terms: ["work", "email", "message", "commute", "shift"] },
      { part: "b", label: "对社会的影响", terms: ["effect", "society", "social", "mistake", "health", "famil"] },
      { part: "b", label: "睡眠不足", terms: ["sleep", "six hours", "tired", "fatigue"] }
    ]
  },
  {
    id: "t2-prob-plastic",
    task: 2,
    type: "problem",
    typeLabel: "问题与措施",
    demand: "problems-solutions",
    title: "生鲜食品仍用塑料包装",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Fresh food is still widely sold in plastic packaging. What problems does this create, and how can these problems be reduced?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "问题要和“生鲜仍用塑料”直接有关，不要写成所有塑料的百科。\n\n问题：大量一次性包装进入垃圾和水道；有些包装比食物本身更难处理；为了上架好看而过度包装，生菜只吃一半盒子还在。也可以写一个反面：塑料确实延长了一些食物的保存，所以措施不是幻想明天零塑料，而是减少不必要的那一部分。\n\n措施：超市对散装菜提供可反复使用的盒或纸袋并让散装更便宜；对明显过度的包装收费；改进本地回收里真正收得了的种类，而不是只印一个标志。责任放在超市和市政，而不是只责备顾客。",
    band6: "Fresh food is still widely sold in plastic packaging. This creates environmental problems, but supermarkets and city authorities can reduce them without pretending that every piece of plastic will vanish.\n\nThe main problem is waste. A cucumber, a salad or a pack of tomatoes often comes in a tray and a film that are used once and then thrown away. Much of this plastic is difficult to recycle, so it reaches landfill or rivers. Another problem is unnecessary wrapping. Some food would stay fresh enough without a box, especially when people buy it and eat it within a day. Plastic can protect food on a long journey, but a lot of packaging is there to make the shelf look neat, not to stop the food from spoiling. Customers then carry home more plastic than food waste saved.\n\nThese problems can be reduced in practical ways. Supermarkets can sell more loose fruit and vegetables at a lower price than packed versions, and provide paper bags or boxes that customers return. A small charge on obviously excessive packs would push both shops and shoppers towards simpler wrapping. Cities should also collect the types of plastic they can actually process, and say clearly which ones they cannot. Otherwise a recycling symbol only confuses people.\n\nPlastic will not disappear from fresh food overnight. Less of it, and less of the useless kind, is a realistic reduction. Loose vegetables, a returned box and a clear recycling list would cut waste without pretending that every long journey can be made with no wrapping at all. Shops, not only customers, have to change what the shelf treats as normal.",
    bandHigh: "Plastic around fresh food is often defended as the price of keeping that food edible. The defence is sometimes true, and it still leaves serious problems, most of which can be reduced without a fantasy of zero packaging next year.\n\nThe first problem is volume. Trays and films used for a single salad become waste the same day, and much of that plastic is hard to recycle in ordinary collections, so it ends up in landfill or in waterways. The second problem is the gap between protection and display. A wrap that stops fruit being crushed on a long trip has a function; a second box that exists so the shelf looks orderly does not. Shoppers can easily leave with more packaging than the food waste they avoided, especially when the item will be eaten within a day. There is also a quieter effect: once every vegetable is sealed, people get used to the idea that loose food is unsafe or poor, and the excessive pack becomes the normal product.\n\nReduction has to change that normal product. Supermarkets can price loose produce below the packed equivalent and offer boxes that are returned and reused, which makes the lower-waste choice the easy one. A charge aimed only at clearly excessive wrapping would discourage the decorative layer without banning a film that genuinely extends life. Councils, for their part, should publish the short list of plastics they really process, instead of implying that every symbol is collected.\n\nFresh food will still need some protection. The problem shrinks when the useless layer is removed and the remaining plastic is limited, reusable or actually recycled.",
    patterns: [
      { en: "The defence is sometimes true, and it still leaves serious problems.", zh: "先承认塑料有时有用，避免措施写成废除一切包装。" },
      { en: "The first problem is volume. The second is the gap between protection and display.", zh: "两个问题用不同的标准，不要都叫 bad for the environment。" },
      { en: "Reduction has to change the normal product.", zh: "措施段说明你要改变的是默认选项。" },
      { en: "A charge aimed only at excessive wrapping would ..., without banning ...", zh: "措施写清打在哪一层，避免一刀切。" },
      { en: "The problem shrinks when ..., not when we pretend ...", zh: "结尾把可行的减少和空想分开。" }
    ],
    lexis: [
      { en: "packaging", zh: "包装", ex: "Fresh food is still sold in plastic packaging." },
      { en: "landfill", zh: "填埋", ex: "Hard-to-recycle plastic reaches landfill." },
      { en: "excessive", zh: "过度的", ex: "A charge can target excessive wrapping." },
      { en: "loose", zh: "散装的", ex: "Loose vegetables can be cheaper than packed ones." },
      { en: "recycle", zh: "回收", ex: "Not every symbol means the item is recycled." },
      { en: "edible", zh: "仍能吃的", ex: "Packaging is defended as keeping food edible." },
      { en: "reusable", zh: "可反复使用的", ex: "Returned boxes are reusable." },
      { en: "waterway", zh: "河道、水道", ex: "Some plastic ends up in waterways." }
    ],
    coverage: [
      { label: "生鲜和塑料包装", terms: ["fresh", "plastic", "packaging", "wrap"] },
      { label: "问题", terms: ["problem", "waste", "landfill", "recycl"] },
      { label: "并非所有包装都没用", terms: ["protect", "fresh", "journey", "edible"] },
      { label: "措施", terms: ["supermarket", "charge", "loose", "recycl", "council", "price"] }
    ]
  },
  {
    id: "t2-prob-graduates",
    task: 2,
    type: "problem",
    typeLabel: "问题与措施",
    demand: "problems-solutions",
    title: "毕业生离开小城镇",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Many young graduates leave smaller towns and move to large cities for work. What problems does this cause for the towns they leave, and what measures could encourage graduates to stay?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "问题问的是他们离开之后，小镇承受什么，不是大城市拥不拥挤。措施问的是怎样鼓励留下，不是怎样禁止离开。\n\n问题：有技能的年轻人走了，本地诊所、学校和公司更难招人；留下的人口变老，新的店铺和活动更少，镇看起来没有前途，于是下一批人也走。这是一个循环。\n\n措施要让“留下”有工作而不只是有感情：远程岗位但在本地有共享办公室、对在小镇执业若干年的护士或教师减免学费、镇政府把一部分专业服务留在本地而不是全部外包给大城市。交通让人每周去一次城市也可以，这样不必彻底搬走。\n\n不要写“提高意识”这种无法执行的措施。",
    band6: "Many young graduates leave smaller towns to work in large cities. The towns they leave face several problems, but practical measures could make staying a real choice.\n\nThe main problem is a loss of skills. When nurses, teachers and engineers move away, local schools, clinics and firms find it harder to recruit. A second problem is age. If young adults go, the town grows older, and there are fewer people to start shops, clubs or new services. The place can then feel as if it has no future, so the next group of graduates also leaves. Families are split, and parents grow old with their children far away. These problems become a circle: fewer jobs for skilled people, and fewer skilled people to create jobs.\n\nMeasures should break that circle rather than simply tell graduates to be loyal. Shared offices with good internet would let people take city jobs while living in the town. Governments could reduce student debt for graduates who work for several years in a local school or clinic. Town authorities can also keep some professional contracts in the town instead of sending all the work to big-city firms. Better weekly trains would allow people to commute sometimes without moving house.\n\nGraduates will still leave for some careers. The aim is to stop leaving from being the only sensible decision. Shared offices, debt relief for local nurses and teachers, and a few professional contracts kept in the town would give skilled work an address outside the city. A weekly train can widen choices without forcing a permanent move. The town then keeps more of the people it educated.",
    bandHigh: "Smaller towns lose more than a few ambitious individuals when their graduates move to large cities for work. The departure creates a skills gap and an older population, but staying can be made rational without ordering anyone to remain.\n\nThe immediate problem is recruitment. A clinic, a school or a small engineering firm cannot easily replace a nurse, a science teacher or a designer who has gone. Vacancies last longer, and the remaining staff carry extra work, which pushes yet another person to look at the city. Over time the town's age profile shifts. With fewer adults in their twenties and thirties, there is less demand for the cafés, childcare and evening classes that make a place feel alive, so the next graduate sees even less reason to return. Families live the same distance as a personal cost: care for older parents falls on whoever did not leave.\n\nEncouragement has to change the job, not the slogan. A shared workspace with reliable broadband lets a graduate accept employment that is formally based in the city while spending the week in the town. Debt relief for those who practise for a set number of years in local health or education makes the lower salary less punishing. Town councils can reserve a portion of professional contracts for local providers instead of automatically buying every service from a city firm. A train that makes a weekly commute possible is another measure: it widens the labour market without requiring a change of address.\n\nSome specialised careers will always sit in large cities. The useful goal is that leaving ceases to be the default for every graduate who wants skilled work.",
    patterns: [
      { en: "The town loses more than a few individuals.", zh: "开头把问题从个人选择提升到小镇承受的后果。" },
      { en: "These problems become a circle: fewer jobs, and fewer people to create them.", zh: "用循环说明问题会自己加重。" },
      { en: "Measures should change the job, not the slogan.", zh: "措施段拒绝空泛的“鼓励年轻人”。" },
      { en: "Debt relief for those who stay for a set number of years makes the lower salary less punishing.", zh: "措施要有对象、期限和它改变的成本。" },
      { en: "The goal is that leaving ceases to be the default.", zh: "结尾把目标说成改变默认选项，而不是留住每一个人。" }
    ],
    lexis: [
      { en: "graduate", zh: "毕业生", ex: "Graduates leave for city jobs." },
      { en: "recruit", zh: "招聘", ex: "Clinics cannot recruit replacements." },
      { en: "skills gap", zh: "技能缺口", ex: "The town is left with a skills gap." },
      { en: "ageing population", zh: "老龄化", ex: "The population ages as young adults go." },
      { en: "shared workspace", zh: "共享办公", ex: "A shared workspace supports remote jobs." },
      { en: "debt relief", zh: "减免债务", ex: "Debt relief can offset a lower local salary." },
      { en: "contract", zh: "合同、业务", ex: "Some professional contracts can stay local." },
      { en: "default", zh: "默认的做法", ex: "Leaving should not be the default." }
    ],
    coverage: [
      { label: "毕业生离开", terms: ["graduate", "leave", "move"] },
      { label: "小镇的问题", terms: ["problem", "town", "recruit", "skill", "older", "age"] },
      { label: "工作或服务变少", terms: ["job", "clinic", "school", "firm"] },
      { label: "留下的措施", terms: ["measure", "debt", "office", "workspace", "train", "broadband", "contract", "salary"] }
    ]
  },
  {
    id: "t2-two-tracking",
    task: 2,
    type: "twopart",
    typeLabel: "双问题",
    demand: "two-part",
    title: "家长用手机看孩子在哪",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Many parents use smartphone applications to see where their children are during the day. Why has this practice become more common, and do you think it is a positive or negative development?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "两个问题：为什么更常见，以及你认为是正向还是负向。不要用整篇只回答一边。\n\n原因：手机本身便宜而且孩子也带着；父母工作时间长，不能自己接送；新闻里的个别案件让人高估风险；应用把“看位置”变得只要点一下。\n\n判断：对年幼孩子在陌生路程上，短期使用是正向的安全工具；如果一直跟踪到青少年，而且孩子不能关掉，它会损害信任，也让孩子缺少自己做决定的机会。可以写成总体偏负向，或“年龄越小越合理”。选一个明确判断。\n\n例子：知道十岁的孩子是否上车是一回事；十六岁每离开教室都被看一次是另一回事。",
    band6: "Many parents now use phone applications to see where their children are during the day. This has become more common for practical reasons, but I think it is a negative development when it continues into the teenage years.\n\nThe practice has spread because the technology is ordinary. Most children carry a phone, and the app is cheap or free, so location sharing takes one tap. Parents also work long hours and cannot always collect their children in person. News reports about rare crimes make the journey home feel more dangerous than it is. Together, these causes make constant checking seem like normal care rather than a special decision.\n\nI think the overall development is more negative than positive. For a young child on a new route, a temporary check can be reassuring and can help a parent know that a bus was missed. The problem is nonstop tracking of older children. Teenagers need to go to a friend's house or stay late at school without feeling watched every minute. If they cannot switch the app off, they learn that trust is unnecessary. Family arguments then move from “where were you?” to “why did you turn it off?”, which harms the relationship.\n\nIn conclusion, tracking became common because phones, busy parents and fear arrived together. It is positive only as a short-term safety tool for younger children. As a permanent watch on teenagers, it is a negative development. Knowing that a ten-year-old caught the bus is different from watching a sixteen-year-old leave every classroom. Trust has to start somewhere, and an app that cannot be switched off never allows that start.",
    bandHigh: "Seeing a child's location on a phone has moved from a special precaution to an ordinary feature of parenting. It has become common for practical reasons, and I think the development is negative once it is treated as the default way to care for a teenager.\n\nThe rise is easy to explain. Handsets are now cheap enough that children carry them, and an application makes a live location as simple as opening a message. Working parents who cannot wait at a school gate still want evidence that the journey happened. Public discussion of unusual crimes does the rest: it raises the felt risk of an ordinary walk home, so a tool that costs nothing and promises reassurance spreads quickly. What used to require a phone call now refreshes itself.\n\nThat convenience is not the same as a good habit. A short-lived check can be positive when a young child is learning a new route, because it answers a specific worry and can then be stopped. Continuous tracking of teenagers answers a worry that has no natural end. The child who cannot disable it never practises coming home on time without being observed, and the parent never practises trusting a report. Conflict shifts from the missed bus to the decision to turn the signal off. Safety is purchased by removing the very independence the child is old enough to need.\n\nThe practice spread because the phone, the working day and a heightened sense of danger coincided. It remains a reasonable temporary aid for younger children. As an always-on condition of teenage freedom, it is a negative development.",
    patterns: [
      { en: "This has become common for practical reasons, and I think it is negative once ...", zh: "第一段就把两个问题都认领。" },
      { en: "What used to require a phone call now refreshes itself.", zh: "解释“为什么现在更常见”，对比旧做法。" },
      { en: "A short-lived check can be positive when ... Continuous tracking is different.", zh: "判断题里可以分级，但最后要有总判断。" },
      { en: "Safety is purchased by removing independence.", zh: "用一句把好处的代价说透。" },
      { en: "It remains reasonable for A. As a condition of B, it is negative.", zh: "结尾再次分开回答“为何流行”和“好不好”。" }
    ],
    lexis: [
      { en: "application", zh: "应用程序", ex: "Parents use a location application." },
      { en: "track", zh: "追踪位置", ex: "Nonstop tracking changes the relationship." },
      { en: "reassurance", zh: "让人放心", ex: "The app offers instant reassurance." },
      { en: "precaution", zh: "预防措施", ex: "It began as a special precaution." },
      { en: "default", zh: "默认做法", ex: "Tracking has become the default." },
      { en: "trust", zh: "信任", ex: "Teenagers also need to be trusted." },
      { en: "independence", zh: "独立", ex: "The cost is lost independence." },
      { en: "temporary", zh: "临时的", ex: "A temporary check is different from an always-on watch." }
    ],
    coverage: [
      { part: "a", label: "为什么更常见", terms: ["because", "reason", "phone", "common", "technology", "work", "fear", "crime"] },
      { part: "b", label: "正或负的判断", terms: ["positive", "negative", "trust", "independence", "reassur"] },
      { part: "b", label: "孩子或青少年", terms: ["child", "teenager", "children"] }
    ]
  },
  {
    id: "t2-two-libraries",
    task: 2,
    type: "twopart",
    typeLabel: "双问题",
    demand: "two-part",
    title: "图书馆开设数字技能课",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Public libraries in some towns now run workshops on using smartphones, online banking and video calls, as well as lending books. Why are libraries making this change, and how useful is it for older residents?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "第一问是图书馆为什么变，第二问是对老年居民有多有用。两问都要有例子。\n\n原因：很多办事转到网上，不会用的人需要一个免费、近、不被推销的地方；图书馆本来就是公共学习的地方，借书量下降后它要用新服务证明自己还该得到经费。\n\n对老年人：非常有用，如果课是面对面、可以重复问、用他们自己的手机练网上银行和视频通话。用处有限，如果一次课人太多、语速像卖产品，或者老人回家没有人可以再问。所以“有用”要加条件。\n\n不要把老年人写成都不懂技术。",
    band6: "Some public libraries now teach people how to use smartphones, online banking and video calls, as well as lending books. They are making this change because everyday tasks have moved online, and the workshops can be very useful for older residents if the teaching is patient.\n\nLibraries are changing because many services now expect internet skills. Paying a bill, booking a doctor's appointment or speaking to family in another town often requires a phone and an account. People who never learnt these steps have few free places to ask. A library is local, it does not try to sell a product, and it already exists to help the public learn. At the same time, fewer people borrow books every week, so libraries need a new reason for towns to fund them. Digital workshops fit that role.\n\nFor older residents, the change is useful when it is practical. A small class where someone can try online banking on their own phone, and ask the same question twice, can remove a real barrier. Video-call practice helps people see relatives. The workshops are less useful if the group is huge or the teacher speaks too fast. An older person who goes home and has nobody to ask may forget the steps. Libraries should therefore offer repeat sessions and simple notes.\n\nOverall, libraries run these classes because public life now needs digital skills and libraries are trusted places to teach them. For older residents, the workshops are highly useful when the teaching is slow, repeated and done on the device they actually own.",
    bandHigh: "Libraries that add workshops on smartphones, online banking and video calls are responding to a shift in public life, not abandoning books on a whim. The change is understandable, and for older residents it is useful to the extent that the teaching is slow, repeatable and free of sales pressure.\n\nThe reason for the change is that ordinary tasks have been redesigned around accounts and apps. A bill, a medical booking or a conversation with a grandchild may all assume a handset and a password. People who missed that shift need a place to learn it without buying anything. The public library is one of the few rooms in a town that is already local, staffed and associated with learning rather than with a contract. Falling book loans add a second reason: a library that only points to quiet shelves is easier to cut, whereas a workshop shows the council a service that residents are queuing to use.\n\nOlder residents benefit when that service respects how skills are actually learnt. A class of eight, using the person's own phone, can make online banking less frightening and can turn a video call into something that has been tried once with help nearby. The same workshop is weakly useful if forty people watch a fast demonstration and leave with a leaflet. Memory fades when there is no second session and no number to call. Age is not the obstacle; a single rushed hour is.\n\nLibraries are changing because civic tasks and their own survival both now depend on digital help. For older residents, the workshops are genuinely useful if they are small, repeated and practised on the device that will be used at home.",
    patterns: [
      { en: "They are changing because ..., and the workshops are useful if ...", zh: "开头两问都出现，第二问先带上条件。" },
      { en: "A library is local, it does not sell a product, and it already helps people learn.", zh: "原因写成这个场所独有的三点。" },
      { en: "It is useful when ... It is less useful if ...", zh: "“有多有用”用对比两种上课方式来回答，避免只说 very useful。" },
      { en: "Age is not the obstacle; a single rushed hour is.", zh: "避免把老年人本身写成问题。" },
      { en: "The workshops are genuinely useful if they are small, repeated and practised on the person's own device.", zh: "结尾把有用性的条件收成一句。" }
    ],
    lexis: [
      { en: "workshop", zh: "小型培训", ex: "Libraries run digital workshops." },
      { en: "online banking", zh: "网上银行", ex: "The class practises online banking." },
      { en: "video call", zh: "视频通话", ex: "A video call can be practised once with help." },
      { en: "lend", zh: "借出", ex: "Libraries still lend books." },
      { en: "fund", zh: "提供经费", ex: "Towns need a reason to fund libraries." },
      { en: "barrier", zh: "障碍", ex: "The class removes a practical barrier." },
      { en: "repeat session", zh: "可以再上一遍的课", ex: "Repeat sessions matter more than one lecture." },
      { en: "sales pressure", zh: "推销压力", ex: "The room is free of sales pressure." }
    ],
    coverage: [
      { part: "a", label: "图书馆为何改变", terms: ["because", "reason", "online", "fund", "digital", "service"] },
      { part: "a", label: "图书馆", terms: ["library", "libraries"] },
      { part: "b", label: "对老年人是否有用", terms: ["older", "useful", "benefit"] },
      { part: "b", label: "具体技能", terms: ["smartphone", "phone", "banking", "video"] }
    ]
  },
  {
    id: "t2-two-peer",
    task: 2,
    type: "twopart",
    typeLabel: "双问题",
    demand: "two-part",
    title: "学生给同学的作业打分",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "In some secondary schools, students give a grade and a short comment on their classmates' homework. Why might a school introduce this method, and what problems could it create?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "第一问是学校为什么可能引入，不是你是否喜欢。用 might：为了让学生看到标准、为了老师在大班里仍能让每份作业得到及时反馈。\n\n第二问是可能造成的问题：同学不公平，朋友给高分；差评伤害关系；学生还不会判断对错，错误的评语会把同学带偏；有的学生不愿意把自己的作业给全班看。\n\n两问分段。可以在结尾用一两句说：如果只当作练习标准、正式分数仍由老师给，问题会小一些。题目没有要求你表态，但一个限制性的结尾是加分，不要因此漏掉问题。",
    band6: "In some secondary schools, students give a grade and a short comment on their classmates' homework. A school might introduce this method to help students understand quality, but it can also create problems of fairness and accuracy.\n\nSchools may use peer grading because students learn by judging work, not only by receiving a mark. When a pupil explains what is missing in a classmate's answer, that pupil has to remember the standard. The method also saves time in a large class. A teacher cannot write a careful comment on every book overnight, so a short peer comment gives faster feedback. For example, two students swapping a history paragraph can notice a missing example more quickly than if both wait a week for the teacher.\n\nThe method can create several problems. Friends may give each other high grades, and students who dislike each other may be too harsh. A wrong comment is also a risk: if the reviewer does not understand the topic, the writer may “correct” something that was already right. Some teenagers feel embarrassed when classmates see their mistakes. Relationships in the class can suffer if a low grade is taken as a personal insult rather than as advice.\n\nA school might therefore introduce peer comments so that students see how work is judged and get a faster response. The problems of bias, wrong advice and embarrassment are real, especially if the student grade is recorded as the official mark. Used only as practice, with the teacher still giving the grade that counts, the method is easier to defend. Friends, harsh comments and simple mistakes in the subject all become smaller risks when the number is not final.",
    bandHigh: "Asking secondary students to grade a classmate's homework, and to add a short comment, is usually introduced for two professional reasons. It can teach judgement, and it can produce faster feedback. Both reasons are plausible, and both can go wrong in predictable ways.\n\nA school might adopt the method because looking at someone else's answer makes the success criteria visible. A student who has to say why a paragraph lacks evidence is practising the same distinction the teacher wants in the next essay. There is also a workload reason that should be admitted honestly. In a class of thirty, detailed marking of every exercise is slow, and a peer comment returned the next day may be more useful than a perfect comment returned after the topic has moved on. Swapping a single history paragraph, for instance, can reveal a missing comparison while the lesson is still fresh.\n\nThe problems follow from giving that power to people who are still learning the subject and who are also friends. Grades drift upwards inside friendship groups and sometimes downwards outside them, so the number stops meaning one thing across the class. A confident but wrong comment can push a classmate to change a correct point. There is a social cost as well: homework errors become semi-public, and a blunt sentence can damage a relationship that the subject lesson never intended to test. The method is especially damaging if the student grade is entered as the official result rather than treated as practice.\n\nSchools introduce peer comments to sharpen judgement and speed up response. The problems of bias, inaccurate advice and embarrassment are built into the method whenever the comment is treated as a verdict instead of as a first reading.",
    patterns: [
      { en: "A school might introduce this for two reasons. Both can go wrong.", zh: "第一问用 might，并预告第二问。" },
      { en: "There is also a workload reason that should be admitted.", zh: "学校的动机可以包括省时间，这样更真实。" },
      { en: "The problems follow from giving that power to people who are still learning and who are also friends.", zh: "问题从方法本身的两个身份推出来：学生，以及同学。" },
      { en: "The method is especially damaging if the grade becomes official.", zh: "把最严重的情况单独标出来。" },
      { en: "The problems are built in whenever the comment is treated as a verdict.", zh: "结尾把两问收束到一个区分：练习，还是裁决。" }
    ],
    lexis: [
      { en: "peer", zh: "同学之间的", ex: "Peer comments can be faster than teacher comments." },
      { en: "grade", zh: "分数", ex: "Students give a grade and a short comment." },
      { en: "feedback", zh: "反馈", ex: "The aim is faster feedback." },
      { en: "criterion", zh: "标准", ex: "Judging work makes the criteria visible." },
      { en: "bias", zh: "偏向", ex: "Friendship creates bias in the grades." },
      { en: "harsh", zh: "过严的", ex: "Some comments are too harsh." },
      { en: "embarrassed", zh: "难堪的", ex: "Students may feel embarrassed." },
      { en: "verdict", zh: "最终裁决", ex: "A peer note should not be treated as a verdict." }
    ],
    coverage: [
      { part: "a", label: "学校为什么用这个方法", terms: ["because", "reason", "might", "learn", "feedback", "standard", "criteri"] },
      { part: "a", label: "同学互评", terms: ["classmate", "peer", "student"] },
      { part: "b", label: "可能的问题", terms: ["problem", "bias", "unfair", "embarrass", "wrong", "friend"] },
      { part: "b", label: "分数或评语", terms: ["grade", "comment", "mark"] }
    ]
  }
]);
