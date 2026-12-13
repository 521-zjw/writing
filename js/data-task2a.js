var TASK2 = [
  {
    id: "t2-opinion-afternoon",
    task: 2,
    type: "opinion",
    typeLabel: "观点",
    demand: "opinion",
    title: "中学每周一个无课下午",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some people think that secondary schools should set aside one afternoon each week with no scheduled lessons, so that students can work on their own projects. To what extent do you agree or disagree?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "题目问的是中学是否应该每周留出一个没有排课的下午，让学生做自己的项目。这是观点题，开头就要表态。比较稳的立场是部分同意：这个下午有价值，但必须有任务和检查，不能变成无人管理的空闲。\n\n主体一段写独立做事的能力：选题、查资料、把工作做完，这些是上课听讲替代不了的。举一个具体项目，例如做一个小型调查或模型，不要只说 “it is good for their future”。\n\n另一段写风险：如果没有成果要求，下午会变成睡觉或玩手机。所以学校可以规定要交一个短成果，老师在开始时给 10 分钟建议、结束时看结果。结尾重申：同意留出下午，条件是时间被用于项目而不是空耗。",
    band6: "Some people think secondary schools should leave one afternoon each week free of lessons so that students can work on their own projects. I agree with this idea because students need time to work independently, and a full timetable does not give them that time.\n\nFirst, a free afternoon can teach students how to plan. In normal lessons, the teacher decides the topic, the materials and the deadline. When students run their own projects, they have to choose a question, find information and finish the work on time. This skill is useful at university and in a job. For example, a student who spends the afternoon building a simple survey about local transport learns more than the correct answer in a textbook. The student also learns what to do when the first plan fails.\n\nAlso, many teenagers are tired after five full days of classes. One afternoon without new content can reduce that pressure and give them space to think. However, the time should not become empty free time. If there is no task, some students will only use their phones. Schools should ask for a short result, such as a page of notes or a small model. Teachers can give brief advice at the start and check the work at the end of the month.\n\nIn conclusion, I agree that secondary schools should set aside one afternoon for student projects. It can build independence and lower pressure, but only if the school makes the purpose of that time clear.",
    bandHigh: "Secondary schools are often criticised for filling every hour with taught lessons. I partly agree that one unscheduled afternoon a week should be kept for students' own projects, provided the time is structured rather than simply cancelled.\n\nAn afternoon without a fixed lesson gives students practice in directing their own work. In ordinary classes, the teacher chooses the question and the pace. A personal project forces a student to narrow a topic, decide what evidence is needed and judge when the work is good enough. Those habits matter more, later on, than remembering one more explanation. A pupil who uses the time to test which household materials keep a drink cold, for instance, has to plan a fair comparison and record the result, even if the science is simple.\n\nThe risk is that an empty slot becomes homework left unfinished or time on a phone. That is why the afternoon should have a visible product: a short log, a prototype or a two-minute explanation to the class once a month. Teachers need not lecture, but they should help students set a realistic aim at the start and notice who is stuck. Used in this way, the session also reduces the feeling that school is only a sequence of tests.\n\nI would therefore support the policy in secondary schools, as long as the free afternoon is tied to a project that someone will actually look at. Independence grows when students must finish something, not when lessons are merely removed. A checked project is the point of the afternoon; an empty gap in the timetable is not.",
    patterns: [
      { en: "I partly agree that ..., provided ...", zh: "部分同意时，把条件和立场放在同一句。" },
      { en: "In ordinary classes, X happens. A project forces students to ...", zh: "用对比说明新做法多了什么，而不是只说 it is beneficial。" },
      { en: "The risk is that ... That is why ...", zh: "先承认风险，再给出你的限制条件。" },
      { en: "A pupil who uses the time to ..., for instance, has to ...", zh: "例子要带出一个具体动作，不要只写 for example, it is good。" },
      { en: "I would support the policy, as long as ...", zh: "结尾重复立场，并留下条件。" }
    ],
    lexis: [
      { en: "set aside", zh: "专门留出", ex: "Schools should set aside one afternoon." },
      { en: "unscheduled", zh: "未排课的", ex: "One unscheduled afternoon is enough." },
      { en: "timetable", zh: "课程表", ex: "A full timetable leaves little space." },
      { en: "direct one's own work", zh: "自己安排工作", ex: "Students practise directing their own work." },
      { en: "visible product", zh: "看得见的成果", ex: "The afternoon should have a visible product." },
      { en: "realistic aim", zh: "做得到的目标", ex: "Teachers help students set a realistic aim." },
      { en: "independence", zh: "独立做事的能力", ex: "Independence grows when students must finish something." },
      { en: "provided that", zh: "前提是", ex: "I agree, provided that the time is checked." }
    ],
    coverage: [
      { label: "无课下午", terms: ["afternoon", "unscheduled", "free of lessons", "free afternoon"] },
      { label: "学生自己的项目", terms: ["project"] },
      { label: "中学", terms: ["secondary", "school", "pupil", "teenager"] },
      { label: "独立或计划能力", terms: ["independent", "independence", "plan", "direct"] },
      { label: "需要约束或检查", terms: ["check", "product", "result", "purpose", "structured"] }
    ]
  },
  {
    id: "t2-opinion-home",
    task: 2,
    type: "opinion",
    typeLabel: "观点",
    demand: "opinion",
    title: "新员工大部分时间居家办公",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "In many companies, staff in their first two years of work are allowed to work from home for most of the week. Some people think this harms young employees' career development. To what extent do you agree or disagree?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "对象不是所有员工，而是工作头两年的年轻人，而且是一周大部分时间在家。立场要扣住这个限定。\n\n可以部分同意：居家办公能让人把工作做完，但新人特别需要旁边有人可以问、能看到别人怎么处理邮件和会议。如果一周只去办公室一天，这些机会会变少。\n\n另一段写并非全无好处：少通勤、更容易集中写东西。所以更合理的做法不是禁止居家，而是新人每周有固定的共同在岗日，并配一个可以请教的同事。\n\n例子用具体场景：听资深同事怎么改一封投诉邮件，比在家看员工手册清楚。",
    band6: "In many companies, people in their first two years can work from home for most of the week. Some people think this harms young employees' career development. I partly agree, because new staff need to learn from other people, not only finish tasks alone.\n\nFirst, early careers depend on watching how experienced colleagues work. In an office, a new employee can hear how a manager answers a difficult client or how a report is improved. At home, the same employee may only see the final email. For example, learning how to respond to a complaint is easier if you sit near someone who does it every day. If young staff are at home four days a week, they miss these small lessons. This can slow their progress even if their own tasks are completed on time.\n\nHowever, working from home is not always bad. It saves commuting time and can help people concentrate on writing. A young employee with a quiet home may produce better work than in a noisy office. The problem is the amount of time, not the idea itself. Companies could ask new staff to be in the office on two or three fixed days, and give each of them a colleague they can ask for help.\n\nIn conclusion, I agree that too much home working can harm career development in the first two years. Some home days are useful, but new employees still need regular time with the people they are learning from. A fixed office day protects that contact without ending flexible work altogether.",
    bandHigh: "Allowing almost any employee to work from home has become normal, but I agree that doing so for most of the week is risky for staff in their first two years. Early career development depends on contact that a laptop at the kitchen table does not provide.\n\nNew employees learn a job by seeing judgements being made, not only by submitting work. In an office they notice which questions a senior colleague asks before answering a client, or how a draft is cut down. Those habits are rarely written in a handbook. Someone who joins a customer-support team, for instance, will pick up the tone of a careful reply much faster by hearing it once or twice than by reading a policy document alone. Four days at home each week removes most of those chances, so competence on paper can grow while professional judgement lags behind.\n\nThere is a fair counter-argument. Travel time is real, and a quiet room can be a better place to write than a crowded desk. That benefit, however, does not require newcomers to be absent for most of the week. A better rule is a small number of home days after the first months, plus one named colleague who reviews work and is available for questions. The aim is not to watch young staff, but to keep them inside the conversations where standards are set.\n\nI would therefore limit, rather than ban, home working for employees who are still new. Career development in those years is social as well as technical, and a mostly empty office cannot teach it.",
    patterns: [
      { en: "I agree that doing X for most of the week is risky for this group, because ...", zh: "把题目里的限定（头两年、一周大部分时间）放进立场句。" },
      { en: "They learn by seeing judgements, not only by submitting work.", zh: "用 not only 把表面完成任务和真正学会区分开。" },
      { en: "There is a fair counter-argument. That benefit, however, does not require ...", zh: "先承认对方合理的一点，再说明它推不出那么强的结论。" },
      { en: "A better rule is ..., plus ...", zh: "有反对意见时，给出一个可执行的折中，而不是只说 government should。" },
      { en: "I would limit, rather than ban, ...", zh: "rather than 用来精确你的立场，避免绝对化。" }
    ],
    lexis: [
      { en: "work from home", zh: "居家办公", ex: "New staff work from home most of the week." },
      { en: "career development", zh: "职业发展", ex: "This can slow career development." },
      { en: "colleague", zh: "同事", ex: "Each new employee needs a colleague to ask." },
      { en: "judgement", zh: "判断", ex: "They learn by watching judgements being made." },
      { en: "handbook", zh: "手册", ex: "These habits are not written in a handbook." },
      { en: "competence", zh: "能把任务做完的能力", ex: "Competence can grow while judgement lags behind." },
      { en: "counter-argument", zh: "反方理由", ex: "There is a fair counter-argument." },
      { en: "limit rather than ban", zh: "限制而不是禁止", ex: "I would limit, rather than ban, home working." }
    ],
    coverage: [
      { label: "居家办公", terms: ["work from home", "home working", "at home"] },
      { label: "新员工或头两年", terms: ["first two years", "new staff", "new employee", "young", "newcomers"] },
      { label: "职业发展", terms: ["career", "development", "progress"] },
      { label: "向同事学习", terms: ["colleague", "office", "senior", "learn"] },
      { label: "并非完全否定", terms: ["however", "not always", "counter", "rather than ban", "some home"] }
    ]
  },
  {
    id: "t2-opinion-buildings",
    task: 2,
    type: "opinion",
    typeLabel: "观点",
    demand: "opinion",
    title: "修旧楼还是建新地标",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Governments should spend more public money on repairing schools, libraries and clinics that already exist than on constructing new landmark buildings. To what extent do you agree or disagree?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "比较的是两类支出：修已经在用的学校、图书馆、诊所，和新建地标建筑。不是说地标永远不该建。\n\n同意的理由很具体：漏水的诊室、拥挤的教室会天天影响人；地标的收益常常是形象和旅游，而且不确定。公共钱有限时，先保证正在使用的建筑安全、能用。\n\n让步：一个设计好的公共建筑有时确实能带动一片街区，也可以成为文化场所。但那应该排在屋顶、供暖和基本容量之后，而不是用维修预算去换一座拍照的塔。\n\n立场句可以用 I agree that repair should come first。",
    band6: "Some people think governments should spend more money on repairing schools, libraries and clinics than on building new landmarks. I agree, because buildings that people already use should be safe and comfortable before a city pays for a famous new shape.\n\nFirst, poor repair has a direct effect on daily life. If a clinic roof leaks, patients and staff deal with that every week. If a school is overcrowded and the heating fails, children learn in worse conditions. Fixing these problems helps a large number of ordinary people. A new landmark may look impressive, but it does not replace a working classroom or a dry waiting room. Public money is limited, so the first duty is to maintain what is already open.\n\nHowever, landmark buildings are not always a waste. A well-designed museum or station can make a district easier to use and can attract visitors. The problem is priority. Cities sometimes announce an expensive tower while libraries close early because of broken lights or a lack of staff space. That choice is hard to justify. Repair does not need to take every last coin, but it should come before prestige projects.\n\nIn conclusion, I agree that governments should put more money into existing schools, libraries and clinics than into new landmarks. Iconic buildings can wait until the buildings people depend on are in good condition. A closed clinic or a cold classroom is a present failure, while a new skyline is only a possible benefit. Repairing a roof, replacing heating and adding a safe waiting room help residents every week. A landmark can still be built later, once those ordinary buildings are fit to use.",
    bandHigh: "When budgets are tight, I agree that repairing schools, libraries and clinics should take priority over the construction of landmark buildings. Prestige projects can be worthwhile, but they are a poor substitute for places the public already depends on.\n\nThe case for repair is straightforward. A leaking clinic, a library that closes because the electrics are unsafe, or a school that cannot heat its classrooms changes ordinary days immediately. The users are not optional visitors; they are pupils, patients and readers who have nowhere else to go. Money spent on a sound roof or an extra consulting room produces a benefit that is local, repeated and easy to see. A new landmark, by contrast, often promises a future gain in tourism or civic image, which may arrive late or not at all.\n\nThat does not mean a city should never build anything distinctive. A carefully planned library or station can lift a neglected area and become a genuine public room rather than a backdrop for photographs. The mistake is to fund that ambition while basic stock decays. A sensible rule is to clear the backlog of safety and capacity problems first, and only then consider an iconic project with a published cost and a clear public use.\n\nI would therefore put existing schools, libraries and clinics ahead of new landmarks. A skyline can be improved later; a building that fails the people inside it is already a public failure. Schools, libraries and clinics should be made safe and large enough before a city pays for a monument.",
    patterns: [
      { en: "I agree that A should take priority over B.", zh: "priority over 直接对应题目的比较。" },
      { en: "The benefit is local, repeated and easy to see.", zh: "把好处说具体，避免 important and necessary 连用。" },
      { en: "That does not mean a city should never ...", zh: "让步段先划清你没有把对方说得一无是处。" },
      { en: "The mistake is to fund A while B decays.", zh: "用 while 把两类支出的冲突写进一句。" },
      { en: "A skyline can be improved later; a failing building is already a problem.", zh: "结尾用分号对照轻重。" }
    ],
    lexis: [
      { en: "public money", zh: "公款", ex: "Public money is limited." },
      { en: "repair", zh: "修缮", ex: "Repair should come before new construction." },
      { en: "landmark", zh: "地标建筑", ex: "A landmark does not replace a clinic." },
      { en: "take priority over", zh: "优先于", ex: "Clinics take priority over towers." },
      { en: "prestige", zh: "为了面子的", ex: "Prestige projects can wait." },
      { en: "backlog", zh: "积压未做的事", ex: "Clear the backlog of repairs first." },
      { en: "capacity", zh: "容量、够不够用", ex: "The school lacks capacity." },
      { en: "civic image", zh: "城市形象", ex: "The gain in civic image is uncertain." }
    ],
    coverage: [
      { label: "修缮现有建筑", terms: ["repair", "repairing", "maintain"] },
      { label: "学校、图书馆或诊所", terms: ["school", "library", "clinic"] },
      { label: "地标", terms: ["landmark", "iconic", "tower", "prestige"] },
      { label: "公共资金", terms: ["money", "budget", "fund"] },
      { label: "优先顺序", terms: ["priority", "first", "before", "ahead"] }
    ]
  },
  {
    id: "t2-opinion-service",
    task: 2,
    type: "opinion",
    typeLabel: "观点",
    demand: "opinion",
    title: "毕业前必须做社区服务",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "University students should have to complete a set number of hours of community service before they are allowed to graduate. To what extent do you agree or disagree?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "关键是 have to 和 before they graduate：这是毕业的强制条件，不是鼓励志愿。立场可以不同意“一刀切的小时数卡毕业”，但同意大学应该提供并认可社区服务。\n\n反对强制的理由：有的学生已经打工、照顾家人，再加一套打卡小时会变成应付；服务如果只为凑数，社区得到的帮助也差。\n\n支持的理由：校园容易和周围社区脱节，一段真实的服务，例如给社区中心做数据整理或给孩子补课，能让学生看到专业以外的责任。\n\n折中：设为可以抵学分的选项，或对申请奖学金的人要求，而不是所有人不过线就不能毕业。如果选完全同意，也要写谁来保证岗位质量，否则论证会空。",
    band6: "Some people think university students should complete a fixed number of community-service hours before they can graduate. I disagree with making this a rule for every student, although I think service itself is valuable.\n\nFirst, a compulsory number of hours can be unfair. Many students already work part-time or look after family members. If the university adds another requirement, those students may have to choose between paid work and unpaid service. They might also do the hours quickly and carelessly, only to tick a box. That does not help the community very much. For example, a student who turns up late at a community centre just to record the hours gives less help than a volunteer who actually wants to be there.\n\nOn the other hand, community service can teach students about life outside the campus. Helping in a library programme or supporting older residents can build patience and a sense of responsibility. Universities should offer these chances and give credit to students who take them. The activity is better when students choose it and when the organisation needs the help.\n\nIn conclusion, I do not agree that a set number of service hours should block graduation. Universities ought to encourage community service and recognise it, but they should not force every student to complete the same hours. A voluntary placement, with proper supervision and credit, would keep the benefit and drop the penalty. Students who already work or care for relatives should not risk their degree because they cannot add unpaid hours. The community is also better served by people who have chosen the task.",
    bandHigh: "Community service can be a serious part of a university education, but I disagree that a fixed number of hours should be a condition of graduation. A requirement that is identical for every student is too blunt an instrument.\n\nThe practical problem is that students do not have the same spare time. Someone who works evenings to pay rent, or who cares for a relative, may be unable to add a block of unpaid hours without dropping a course or a shift. If the penalty is being refused a degree, the rule punishes circumstances rather than laziness. It also invites box-ticking. Organisations then receive helpers whose main aim is a signature on a form, which can cost staff more time than it saves. A student sent to a community kitchen for the last ten hours of a quota is not necessarily a useful pair of hands.\n\nNone of this is an argument against service, however. Time spent tutoring children at a local centre, or sorting records for a neighbourhood clinic, can show students that their skills have a use beyond assessment. Although the hours should not be compulsory, the activity itself can still be serious. Universities should make those placements easy to find, train students briefly, and allow the work to count as credit where it is properly supervised. Choice, and a real task, matter more than a universal threshold.\n\nI would not, therefore, hold degrees hostage to a set number of hours. Encourage service, fund it and recognise it; do not make an identical quota the price of graduating. A supervised placement that students opt into is fairer than a rule that treats every timetable as the same.",
    patterns: [
      { en: "I disagree that X should be a condition of Y, although X itself can be valuable.", zh: "把“反对强制”和“不反对这件事”拆开。" },
      { en: "The rule punishes circumstances rather than laziness.", zh: "指出政策打错了对象。" },
      { en: "It also invites box-ticking.", zh: "用一个具体坏结果说明强制小时数的副作用。" },
      { en: "None of this is an argument against ...", zh: "转折到你仍然保留的部分。" },
      { en: "Encourage it and recognise it; do not make it the price of graduating.", zh: "结尾用两个动词把建议说死。" }
    ],
    lexis: [
      { en: "community service", zh: "社区服务", ex: "Community service can be valuable." },
      { en: "compulsory", zh: "强制的", ex: "A compulsory quota is unfair." },
      { en: "a condition of graduation", zh: "毕业的前提", ex: "Hours should not be a condition of graduation." },
      { en: "box-ticking", zh: "为了打卡而做", ex: "The rule invites box-ticking." },
      { en: "part-time", zh: "兼职的", ex: "Many students already work part-time." },
      { en: "placement", zh: "实践岗位", ex: "Universities should make placements easy to find." },
      { en: "credit", zh: "学分", ex: "The work could count as credit." },
      { en: "quota", zh: "统一指标", ex: "An identical quota is too blunt." }
    ],
    coverage: [
      { label: "社区服务", terms: ["community service", "service", "volunteer"] },
      { label: "毕业条件", terms: ["graduate", "graduation", "degree"] },
      { label: "小时数或强制", terms: ["hours", "compulsory", "requirement", "quota", "fixed"] },
      { label: "对学生不公平", terms: ["unfair", "work", "time", "rent", "family"] },
      { label: "服务仍有价值", terms: ["valuable", "credit", "encourage", "responsibility", "tutoring"] }
    ]
  },
  {
    id: "t2-discuss-museums",
    task: 2,
    type: "discuss",
    typeLabel: "双边讨论",
    demand: "discuss",
    title: "博物馆晚上开放是否该收费",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some people think public museums should charge an entry fee in order to stay open in the evenings. Others believe museums ought to remain free at all times. Discuss both these views and give your own opinion.",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "双边讨论，两段必须真正写两种观点，不能一段写优点一段写你的例子。题目的具体情境是：收费的目的是为了晚上继续开馆。不要写成泛泛的“博物馆该不该收费”。\n\n一方：晚上开馆要付工资、安全和照明，门票可以让白天仍免费或低价，晚上由愿意来的人分担成本。\n\n另一方：公共博物馆的意义就是谁都能进，收费会把收入低的人挡在晚上的时段外面，而晚上恰恰是上班的人能来的时间。\n\n自己的观点放在第三段或结尾：白天保持免费，晚上可以收较低的费用或用预约，收入指定用于延长开放，而不是进一般预算。这样两边都回应了。",
    band6: "Some people think public museums should charge visitors if that money is needed to stay open in the evening. Others believe museums should be free at all times. Both views are understandable, but I think a small evening charge is acceptable if daytime entry stays free.\n\nOn the one hand, evening opening is expensive. Museums have to pay staff, security and lighting after the normal day. If there is no extra income, some museums will simply close at five o'clock. A fee for evening entry could keep the doors open for people who work during the day. Supporters say it is fairer to ask those visitors to contribute than to shut the building.\n\nOn the other hand, public museums exist so that everyone can use them, not only people who can pay. An evening fee may exclude students and low-paid workers, and those are often the people who cannot visit in the afternoon. If the museum is free in the morning but costs money at the only time a worker can come, it is not really free for that person. Critics of fees worry that charges will slowly spread to the rest of the day.\n\nIn my opinion, museums should remain free in the daytime and may charge a modest fee after a set hour. The money should be used only to fund those extra hours. This keeps the main public purpose, while still making evening opening possible. Publishing that spending would also answer the fear that a small fee quietly becomes the normal ticket.",
    bandHigh: "Public museums are under pressure to open beyond the working day, and the question is who should pay for those hours. Some people argue for an evening entry fee; others insist that a public museum must be free whenever it is open. I see force in both arguments, but I would keep daytime entry free and allow only a modest, ring-fenced evening charge.\n\nThose who support a fee point to the real cost of late opening. Guards, technicians and front-of-house staff cannot be asked to work unpaid so that galleries stay lit until nine. Without some income, the likely result is not a principle preserved but doors that shut at five. An evening ticket, on this view, is a way for people who specifically want the later slot to fund it, rather than a tax on every school visit.\n\nOpponents are right that the evening is not a luxury slot for the rich. It is often the only time a shift worker or a commuter can attend. If that slot is the one that carries a price, the museum is free mainly for those with weekday afternoons. There is also a reasonable fear that a small charge becomes the normal charge. A public collection loses its point if income, not access, starts to decide the timetable.\n\nMy own view is a split timetable rather than a single rule. Core daytime hours should remain free, including for people on low incomes. After an advertised time, a low fee can be used solely to pay for the extended opening, and published in the annual accounts. That respects both the cost of the evening and the claim that the collection belongs to the public.",
    patterns: [
      { en: "Some people argue for A; others insist that B. I would ...", zh: "开头用分号把两个观点摆上，并预告自己的立场。" },
      { en: "On this view, a fee is a way to ..., rather than ...", zh: "写一方时用 on this view，表示这是他们的逻辑。" },
      { en: "Opponents are right that ...", zh: "第二段用 opponents 明确换边，避免看起来还在说同一方。" },
      { en: "My own view is a split timetable rather than a single rule.", zh: "自己的观点要是一个方案，不是再重复两边都有道理。" },
      { en: "That respects both the cost and the claim that ...", zh: "结尾说明你的方案如何同时回应两边。" }
    ],
    lexis: [
      { en: "entry fee", zh: "门票", ex: "An evening entry fee could fund later opening." },
      { en: "remain free", zh: "保持免费", ex: "Daytime entry should remain free." },
      { en: "exclude", zh: "把人排除在外", ex: "A fee may exclude low-paid workers." },
      { en: "modest", zh: "金额不高的", ex: "Only a modest charge is acceptable." },
      { en: "ring-fenced", zh: "专款专用的", ex: "The charge should be ring-fenced for evening hours." },
      { en: "extended opening", zh: "延长开放", ex: "The fee pays for extended opening." },
      { en: "access", zh: "能否进来", ex: "Access should not depend only on income." },
      { en: "opponent", zh: "持反对意见的人", ex: "Opponents fear that charges will spread." }
    ],
    coverage: [
      { label: "晚上开放", terms: ["evening", "late opening", "later slot"] },
      { label: "收费一方", terms: ["fee", "charge", "ticket"] },
      { label: "免费一方", terms: ["free", "remain free"] },
      { label: "谁会被挡住", terms: ["exclude", "low-paid", "worker", "income", "student"] },
      { label: "自己的观点", terms: ["in my opinion", "my own view", "i think", "i would"] }
    ]
  },
  {
    id: "t2-discuss-textbooks",
    task: 2,
    type: "discuss",
    typeLabel: "双边讨论",
    demand: "discuss",
    title: "课本和项目，哪种学得更多",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some people argue that schoolchildren learn more from carefully written textbooks than from class projects. Others think that designing and presenting a project teaches them more. Discuss both these views and give your own opinion.",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "两边都要具体。课本派：顺序清楚、事实经过核对、老师水平不一时仍然能保证最低质量。项目派：学生要自己定问题、做展示、面对别人的提问，记住的是自己整理过的内容。\n\n不要把项目写成永远更好。一个设计差的项目会花很多时间做海报，学科内容却很薄。课本的问题是学生可以只背结论，不会用。\n\n自己的观点：两者服务于不同的学习。新知识点用好的课本或讲义打底，然后用一个短项目检查学生能不能把知识用出来。年龄也可以提一句：低年级更需要清楚的课本，高年级更能从展示里学到东西。",
    band6: "Some people argue that schoolchildren learn more from well-written textbooks than from class projects. Others think that designing and presenting a project teaches more. I think both are useful, but they do different jobs.\n\nOn the one hand, a careful textbook gives students a clear path. The facts have been checked, the chapters follow an order, and a weaker teacher can still offer a decent lesson. For subjects such as basic science, students need correct terms before they do anything creative. If they only do projects, they may spend a long time on posters and still misunderstand the idea. Supporters of textbooks believe this structure is why children learn more.\n\nOn the other hand, a project asks students to use what they know. They have to choose a question, organise information and explain it to the class. For example, a group that tests which bag keeps ice frozen longest has to plan a fair test and speak about the result. That kind of work is easier to remember than a page they only read. Critics of textbooks say that reading alone does not show whether a child understands.\n\nIn my view, textbooks should come first when the knowledge is new, and a short project should follow. Children learn the content from the book and then prove they can use it. Schools do not need to choose only one method. A short project after the chapter is enough to test understanding, without replacing the checked explanation that weaker classes still need. Younger pupils in particular gain more from a clear book than from a long display.",
    bandHigh: "Schools are often pushed to pick a side between the textbook and the project. Some people argue that a carefully written book teaches more; others say that designing and presenting a project is the better lesson. I think the book and the project answer different weaknesses, so dropping either one is a mistake.\n\nA good textbook is a checked route through a subject. The sequence is deliberate, the definitions match, and the explanation does not depend entirely on how confident that day's teacher happens to be. In the early stages of science or a new language, this matters. Children who start with a project can spend their energy on display and still hold a wrong idea, because nobody has yet given them the distinction they need. Those who defend textbooks are really defending a minimum standard.\n\nA project does something a chapter cannot. Students have to decide what the question is, throw away a weak idea, and stand up to explain the result. A class that compares how long ice lasts in two bags, then answers questions from other pupils, finds out quickly whether the method was fair. The knowledge has been handled, not only highlighted. The danger is the project that takes three weeks and still contains almost no subject content.\n\nMy own view is to use the textbook to establish the idea and a short project to test whether students can apply it. Younger classes need more of the first; older students can carry more of the second. Learning is deeper when the clear explanation and the public piece of work are required to support each other.",
    patterns: [
      { en: "I think A and B answer different weaknesses, so dropping either one is a mistake.", zh: "自己的观点可以是“功能不同”，但要说清各管什么。" },
      { en: "Those who defend A are really defending ...", zh: "用一句话点破这一方真正在乎的东西。" },
      { en: "B does something a chapter cannot.", zh: "第二段第一句就换任务，不要再夸一遍课本。" },
      { en: "The danger is the project that takes time and still contains little content.", zh: "写完好处立刻补一个失败的样子，论证会更稳。" },
      { en: "Use A to establish the idea and B to test whether students can apply it.", zh: "结尾给出先后顺序，而不是 both are important。" }
    ],
    lexis: [
      { en: "textbook", zh: "课本", ex: "A textbook gives a checked route through the subject." },
      { en: "class project", zh: "课堂项目", ex: "A class project asks students to use the idea." },
      { en: "sequence", zh: "顺序", ex: "The sequence of chapters is deliberate." },
      { en: "minimum standard", zh: "最低限度的质量", ex: "Textbooks protect a minimum standard." },
      { en: "apply", zh: "运用", ex: "A project tests whether students can apply the idea." },
      { en: "fair test", zh: "公平的实验", ex: "They have to plan a fair test." },
      { en: "definition", zh: "定义", ex: "The definitions need to match." },
      { en: "establish", zh: "先把……立住", ex: "Use the book to establish the idea." }
    ],
    coverage: [
      { label: "课本", terms: ["textbook", "book", "chapter"] },
      { label: "项目或展示", terms: ["project", "present"] },
      { label: "学生", terms: ["student", "children", "pupil", "schoolchildren"] },
      { label: "课本的好处", terms: ["clear", "checked", "structure", "sequence", "standard"] },
      { label: "项目的好处", terms: ["explain", "use", "apply", "question", "remember"] },
      { label: "自己的观点", terms: ["in my view", "my own view", "i think", "both"] }
    ]
  },
  {
    id: "t2-discuss-cars",
    task: 2,
    type: "discuss",
    typeLabel: "双边讨论",
    demand: "discuss",
    title: "工作日禁车还是收日费",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some people believe city authorities should ban private cars from the centre on weekdays. Others think drivers should still be allowed to enter if they pay a daily charge. Discuss both these views and give your own opinion.",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "两种政策都是针对市中心、工作日、私家车。不要写成要不要修地铁这种更大的题。\n\n禁令派：空气、噪音、公交车能走得动；例外只留给救护、送货和行动不便的人。收费派：完全禁止会伤害必须开车的人，例如带着工具的维修工或夜间没有公交时的医护；收费让仍要进来的人为拥堵付钱，并用这笔钱改善公交。\n\n自己的观点要选一边或组合。比较清晰的是：工作日白天对穿过市中心的私家车收费，而不是一刀切禁掉；收入必须用于公交和自行车，否则收费只是另一笔税。居民和残疾人需要减免。",
    band6: "Some people believe private cars should be banned from city centres on weekdays. Others think drivers should still enter if they pay a daily charge. I prefer the charge, with strong public transport, rather than a complete ban.\n\nOn the one hand, a ban would cut noise and pollution and would help buses move. City centres are often too narrow for the number of cars that enter every morning. If private cars were removed on weekdays, walking and cycling would be safer. Supporters of a ban say that a fee still allows rich drivers to fill the same streets, so only a ban changes the place itself.\n\nOn the other hand, some people need a car for work. A repair worker carrying tools, or a person visiting a clinic with limited bus routes, cannot always switch to a train. A total ban on weekdays could hurt these journeys. A daily charge lets drivers enter when the trip is necessary, while encouraging others to leave the car at home. Critics of a ban think this is more practical.\n\nIn my opinion, authorities should charge private cars that enter the centre on weekdays instead of banning them completely. The money should improve buses, and there should be discounts for residents and disabled drivers. A charge changes behaviour without blocking every necessary trip. If the fee is too low, rich drivers will ignore it, so the price has to be high enough to move ordinary commuters onto buses. The buses themselves must then be frequent enough to be a real alternative. A ban can remain as a later step if the charge fails, but it should not be the first rule.",
    bandHigh: "City centres can either shut private cars out on weekdays or let them in at a price. Some people want a ban; others think a daily charge is enough. I would choose the charge, but only if it is high enough to change behaviour and the income is spent on alternatives.\n\nA ban deals directly with the problem people can see. Fewer private cars mean less noise, cleaner air and road space that buses can actually use. In a dense centre, even a reduced stream of cars can block junctions. Those who support a ban also distrust charges, because a wealthy driver can treat the fee as a parking habit and the streets stay full. Exemptions would still be needed for ambulances, deliveries and people who cannot use public transport.\n\nA daily charge starts from a different fact: not every weekday journey is a lazy commute. A technician with equipment, or a carer crossing a city with poor orbital bus routes, may have no serious alternative. Charging them nothing is unfair to everyone else, but forbidding the trip is harsher still. A fee makes the cost of the congestion visible. It fails when it is too cheap, or when the money disappears into general spending and the buses stay slow.\n\nMy own view is a weekday charge for private cars entering the centre, with clear exemptions, rather than a blanket ban. Publish what the fee raises and spend it on buses and safe cycling. Drivers who can switch will do so; drivers who cannot should not be treated as if a train already exists.",
    patterns: [
      { en: "I would choose A, but only if ...", zh: "选边时带上政策要生效的条件。" },
      { en: "Those who support a ban distrust charges, because ...", zh: "写这一方时写出他们为什么不接受另一方案。" },
      { en: "Not every journey is a lazy commute.", zh: "用一个具体出行反驳“开车的人都可以改坐公交”。" },
      { en: "A fee fails when it is too cheap, or when the money disappears.", zh: "支持某政策时，写明它在什么情况下会失败。" },
      { en: "Drivers who can switch will do so; drivers who cannot should not be punished.", zh: "结尾把两类司机分开。" }
    ],
    lexis: [
      { en: "ban", zh: "禁止", ex: "A weekday ban would remove most private cars." },
      { en: "daily charge", zh: "按日收费", ex: "A daily charge makes the cost visible." },
      { en: "city centre", zh: "市中心", ex: "The rule applies to the city centre." },
      { en: "congestion", zh: "拥堵", ex: "Drivers pay for the congestion they add." },
      { en: "exemption", zh: "豁免", ex: "Ambulances need an exemption." },
      { en: "public transport", zh: "公共交通", ex: "The income should improve public transport." },
      { en: "blanket ban", zh: "一刀切的禁令", ex: "I would not impose a blanket ban." },
      { en: "alternative", zh: "替代办法", ex: "Some trips have no real alternative." }
    ],
    coverage: [
      { label: "工作日市中心", terms: ["weekday", "centre", "center"] },
      { label: "禁止", terms: ["ban"] },
      { label: "收费", terms: ["charge", "fee"] },
      { label: "私家车", terms: ["private car", "driver"] },
      { label: "公交或必要出行", terms: ["bus", "public transport", "necessary", "delivery", "ambulance"] },
      { label: "自己的观点", terms: ["in my opinion", "my own view", "i would", "i prefer"] }
    ]
  },
  {
    id: "t2-discuss-rolemodels",
    task: 2,
    type: "discuss",
    typeLabel: "双边讨论",
    demand: "discuss",
    title: "运动员榜样还是身边的人",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "Some people say that successful professional athletes are good role models for teenagers. Others believe teenagers should look to people they know in their own family or neighbourhood. Discuss both these views and give your own opinion.",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "角色榜样题容易写成“运动员很努力所以是好人”。这里要比较两种榜样的不同作用。\n\n运动员：把长期训练和公开比赛的压力演给人看，激励范围大；但青少年看到的常常是广告和输赢，而且多数人成不了职业选手，单一榜样会把成功定义成名气。\n\n身边的人：父母、教练、邻居的做法能被天天观察到，也包括怎么对待失败和别人。缺点是如果身边的成年人本身不尊重人，近距离榜样也会有害。\n\n观点：两者可以同时存在。运动员适合作为某一种品质的远距离例子，例如长期坚持；日常的是非要靠青少年真正认识的人。不要要求所有运动员都道德完美，也不要把家人写成永远正确。",
    band6: "Some people say successful professional athletes are good role models for teenagers. Others believe young people should look to family members and neighbours. I think athletes can inspire teenagers, but the people close to them matter more in daily life.\n\nOn the one hand, athletes show what long practice looks like. Teenagers see them train for years and perform under pressure. A player who returns after an injury can teach the value of patience. Because these stories are on television, they reach young people who do not have a successful adult at home. Supporters of this view believe a public example can raise a teenager's ambition.\n\nOn the other hand, teenagers copy what they see every day. A parent who keeps a promise, or a neighbour who runs a small shop honestly, teaches behaviour that an athlete's interview cannot show. Professional sport is also full of money and advertising. If teenagers only admire winners, they may think success means fame. People who prefer local role models say that character is learnt at home and in the neighbourhood, not in a stadium.\n\nIn my opinion, athletes can be examples of effort, but they should not be the only models. Teenagers need people they know, because those people show how to behave on ordinary days, not only on a big occasion. A parent, a coach or a neighbour can be questioned and watched over time, which a television interview never allows. Fame is a weak guide to honesty. Schools can use an athlete's training as one story, and then point students back to the adults whose behaviour they actually live with.",
    bandHigh: "Teenagers are often told either to admire famous athletes or to ignore them and copy the adults next door. Both pieces of advice capture something, but they describe different kinds of example. Public athletes can model one narrow virtue; the people a teenager actually knows shape ordinary conduct.\n\nA successful athlete makes disciplined work visible at a scale that a household cannot. Young people who will never enter a stadium still see what it looks like to repeat a skill for years and to lose in public without disappearing. That can matter in a town where few adults have a celebrated skill. The weakness is the picture that travels with the athlete. Sponsorship, outrage and winning are easier to broadcast than the dull session in an empty gym, so the lesson teenagers receive is often fame rather than practice. Sporting success is also a poor definition of a good life for the great majority who will earn their living elsewhere.\n\nFamily and neighbours supply the examples that have to survive a normal week: whether an adult apologises, pays a worker properly, or keeps a commitment when nobody is watching. These models are stronger because they can be questioned. They are not automatically better. A household can teach cruelty as efficiently as care, which is why schools and clubs still matter.\n\nMy own view is that teenagers should treat athletes as illustrations of persistence, not as complete templates for character. The standard for honesty, kindness and reliability has to come from people whose lives they can actually see.",
    patterns: [
      { en: "A can model one narrow virtue; the people nearby shape ordinary conduct.", zh: "开头就限定每种榜样能负责的范围。" },
      { en: "The weakness is the picture that travels with the person.", zh: "写完激励之后，写青少年实际接收到的形象。" },
      { en: "These models are stronger because they can be questioned.", zh: "解释近距离榜样的机制，而不是只说 they are more real。" },
      { en: "They are not automatically better.", zh: "避免把家人写成天生正确。" },
      { en: "Treat A as an illustration of X, not as a complete template.", zh: "结尾用 not as 限制榜样的用途。" }
    ],
    lexis: [
      { en: "role model", zh: "榜样", ex: "Athletes are public role models." },
      { en: "teenager", zh: "青少年", ex: "Teenagers copy what they see daily." },
      { en: "neighbourhood", zh: "邻里", ex: "Local examples come from the neighbourhood." },
      { en: "discipline", zh: "长期自律", ex: "Sport can make discipline visible." },
      { en: "persistence", zh: "坚持", ex: "Treat the athlete as an example of persistence." },
      { en: "fame", zh: "名声", ex: "The lesson received is often fame." },
      { en: "conduct", zh: "日常行为", ex: "Known adults shape ordinary conduct." },
      { en: "template", zh: "整套模板", ex: "A celebrity is not a complete template." }
    ],
    coverage: [
      { label: "职业运动员", terms: ["athlete", "sport", "player"] },
      { label: "青少年", terms: ["teenager", "young people"] },
      { label: "家人或邻里", terms: ["family", "parent", "neighbour", "neighborhood", "neighbourhood"] },
      { label: "榜样", terms: ["role model", "example", "model"] },
      { label: "自己的观点", terms: ["in my opinion", "my own view", "i think"] }
    ]
  },
  {
    id: "t2-adv-groceries",
    task: 2,
    type: "advantage",
    typeLabel: "优缺点",
    demand: "outweigh",
    title: "一小时送达的食品杂货",
    minutes: 40,
    minWords: 250,
    timeAdvice: "You should spend about 40 minutes on this task.",
    prompt: "In some cities, supermarkets deliver groceries within an hour, and many residents now buy almost all of their food in this way. Do the advantages of this development outweigh the disadvantages?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    approach: "题目不是一般的网购，而是一小时内送到、而且很多人几乎所有食物都这样买。优点和缺点都要写，最后必须说哪一边 outweigh。\n\n优点：没有时间去超市的人、带小孩或行动不便的人能把新鲜食物买回家；减少一次大采购遗忘东西的问题。\n\n缺点：大量小订单带来更多摩托车和包装；街角菜店更难生存；人不再走路去买菜，也更少看到食物的实际样子。如果几乎所有食物都依赖一个平台，平台涨价或停服时家庭没有备选。\n\n立场可以选择缺点更重，或优点对特定人群更重但就“几乎所有食物”而言缺点更大。论证要扣住 almost all，而不是“偶尔用一次很方便”。",
    band6: "In some cities, supermarkets deliver groceries within an hour, and many people now buy almost all of their food this way. There are clear advantages, but I believe the disadvantages outweigh them when this becomes the normal way to shop.\n\nThe main advantage is convenience. Parents with small children, older people and workers with long hours can get food without a trip across the city. A delivery within an hour also helps when someone forgets an important item. For these residents, the service can make daily life easier and can even improve their diet if fresh food arrives instead of a takeaway meal.\n\nHowever, using the service for almost all food creates problems. Thousands of small orders mean more motorbikes, more bags and more packaging. Local food shops lose regular customers and may close, so the street has fewer choices. People also stop seeing what they buy. In addition, if a household depends on one company, a higher fee or a failed delivery becomes a real difficulty. The benefit of saving one shopping trip does not remove these costs.\n\nIn my view, the disadvantages outweigh the advantages when nearly all groceries arrive this fast. Occasional delivery is helpful. Making it the only habit is worse for streets, local shops and the families who then have no alternative. More riders, more bags and fewer corner shops are a high price for saving one weekly trip. A household that still has a nearby shop keeps a choice if the app fails or the fee rises. That backup matters more than the speed of a single order.",
    bandHigh: "Hour-long grocery delivery has moved, in some cities, from an emergency option to the way many households buy nearly all their food. The convenience is real, but I do not think the advantages outweigh the disadvantages once the service becomes the default.\n\nThe gain is easiest to see in particular lives. A night-shift worker, a parent who cannot easily leave a sleeping child, or a resident who finds the bus to a large supermarket exhausting can receive fresh food instead of skipping a meal or relying on a takeaway. Speed also reduces the old problem of a missing ingredient stopping a meal. For these uses, an hour is a genuine improvement on a next-day slot.\n\nThe trouble starts when almost every food purchase is made this way. Each small order adds a rider, a bag and often packaging that a single weekly shop would not have used. Corner shops lose the regular trade that kept them open, so a neighbourhood can end up with less choice even though an app lists thousands of items. Households also become exposed: if the platform raises the fee or the area is suddenly underserved, there may be no remaining shop within walking distance. Convenience for the individual order is bought by thinning the alternatives.\n\nOn balance, the disadvantages are greater when delivery replaces shopping rather than supplementing it. Cities should welcome the service for people who need it, but not treat a stream of one-hour food drops as a cost-free habit. The useful test is whether a local shop still exists after the app has taken the regular trade.",
    patterns: [
      { en: "The convenience is real, but the advantages do not outweigh the disadvantages once ...", zh: "首段就回答 outweigh，不要拖到最后才表态。" },
      { en: "The gain is easiest to see in particular lives.", zh: "优点用具体的人，而不是 people can save time。" },
      { en: "The trouble starts when almost every purchase is made this way.", zh: "把缺点扣在题目的 almost all 上。" },
      { en: "Convenience for one order is bought by thinning the alternatives.", zh: "用一句因果把个人方便和公共损失连起来。" },
      { en: "On balance, the disadvantages are greater when A replaces B rather than supplementing it.", zh: "结尾用 rather than 限定你的判断。" }
    ],
    lexis: [
      { en: "groceries", zh: "食品杂货", ex: "Groceries arrive within an hour." },
      { en: "convenience", zh: "方便", ex: "The convenience is real for night workers." },
      { en: "outweigh", zh: "超过、压过", ex: "The disadvantages outweigh the advantages." },
      { en: "packaging", zh: "包装", ex: "Small orders increase packaging." },
      { en: "corner shop", zh: "街角小店", ex: "Corner shops lose regular customers." },
      { en: "default", zh: "默认做法", ex: "Delivery has become the default." },
      { en: "alternative", zh: "别的选择", ex: "Families may have no alternative shop." },
      { en: "on balance", zh: "权衡之后", ex: "On balance, the costs are greater." }
    ],
    coverage: [
      { label: "快速配送食物", terms: ["deliver", "delivery", "grocer"] },
      { label: "优点", terms: ["advantage", "convenience", "benefit", "gain"] },
      { label: "缺点", terms: ["disadvantage", "problem", "trouble", "packaging"] },
      { label: "几乎全部这样买", terms: ["almost all", "nearly all", "almost every", "default"] },
      { label: "哪一边更重", terms: ["outweigh", "on balance"] }
    ]
  }
];
