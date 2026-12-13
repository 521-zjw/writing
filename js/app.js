var QUESTIONS = TASK1.concat(TASK2);
var STORAGE_KEY = "academic-writing-practice-v1";
var TYPE_FILTERS = {
  1: [
    ["all", "全部"],
    ["line", "折线图"],
    ["bar", "柱状图"],
    ["pie", "饼图"],
    ["table", "表格"],
    ["process", "流程图"],
    ["map", "地图"]
  ],
  2: [
    ["all", "全部"],
    ["opinion", "观点"],
    ["discuss", "双边讨论"],
    ["advantage", "优缺点"],
    ["problem", "问题 / 因果"],
    ["twopart", "双问题"]
  ]
};

var state = {
  filter: { 1: "all", 2: "all" },
  drawer: null,
  resultOpen: false,
  split: 46,
  timerId: null
};

function loadStore() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    var data = raw ? JSON.parse(raw) : null;
    if (!data || typeof data.drafts !== "object" || !data.drafts) return { drafts: {} };
    return data;
  } catch (error) {
    return { drafts: {} };
  }
}

var store = loadStore();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (error) {}
}

function draftOf(id) {
  if (!store.drafts[id]) store.drafts[id] = { text: "", updatedAt: 0, remaining: null, result: null };
  return store.drafts[id];
}

function questionById(id) {
  return QUESTIONS.filter(function (question) { return question.id === id; })[0] || null;
}

function siblings(question) {
  return QUESTIONS.filter(function (item) { return item.task === question.task; });
}

function parseRoute() {
  var match = (location.hash || "").match(/^#\/q\/([a-z0-9-]+)$/);
  if (match) return { name: "write", id: match[1] };
  return { name: "list" };
}

function el(tag, attrs, children) {
  var node = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (key) {
    var value = attrs[key];
    if (value == null || value === false) return;
    if (key === "class") node.className = value;
    else if (key.indexOf("on") === 0 && typeof value === "function") node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value);
  });
  (children || []).forEach(function (child) {
    if (child == null || child === false) return;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  });
  return node;
}

function paragraphs(value) {
  return String(value || "").trim().split(/\n\n+/).filter(Boolean).map(function (part) {
    return el("p", {}, [part.trim()]);
  });
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function formatTime(total) {
  var seconds = Math.max(0, total | 0);
  var minutes = Math.floor(seconds / 60);
  var rest = seconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(rest).padStart(2, "0");
}

function render() {
  stopTimer();
  var route = parseRoute();
  if (route.name === "write" && questionById(route.id)) renderWriter(questionById(route.id));
  else renderList();
}

function renderList() {
  document.title = "学术类写作练习";
  var app = document.getElementById("app");
  app.innerHTML = "";
  var task1 = QUESTIONS.filter(function (question) { return question.task === 1; });
  var task2 = QUESTIONS.filter(function (question) { return question.task === 2; });
  app.appendChild(el("main", { class: "home" }, [
    el("header", { class: "home-top" }, [
      el("div", {}, [
        el("p", { class: "eyebrow" }, ["ORIGINAL PRACTICE"]),
        el("h1", {}, ["学术类写作练习"]),
        el("p", { class: "lede" }, ["按机考写作的方式练习：左边是题目，右边是答题区，带倒计时和词数。题目、图表和范文都是原创的。"])
      ]),
      el("div", { class: "home-stats" }, [
        el("span", { class: "stat" }, ["Task 1 · " + task1.length + " 题"]),
        el("span", { class: "stat" }, ["Task 2 · " + task2.length + " 题"]),
        el("span", { class: "stat" }, ["草稿只存在这台浏览器"])
      ])
    ]),
    el("section", { class: "note" }, [
      el("p", {}, [el("strong", {}, ["原创练习题，不是官方真题。"]), " 这些题目和图表都是为本站写的练习材料，不是雅思官方试卷、剑桥真题，也不是出版的历年试题。本站与考试机构无关，不使用官方标志，估分也不是雅思成绩。"])
    ]),
    el("details", { class: "method" }, [
      el("summary", {}, ["估分是怎么算的"]),
      el("p", {}, ["点「完成并估分」之后，浏览器在本地打一个练习分，答案不会上传。四个小项各按 0.5 分一档，再取平均，并四舍五入到 0.5。"]),
      el("ul", {}, [
        el("li", {}, ["任务完成或任务回应：词数是否达到 150 或 250；是否写了总览、立场、双方观点、优缺点、原因、措施或两个问题；是否覆盖这道题列出的关键内容。"]),
        el("li", {}, ["连贯与衔接：是否分成合适的段数（段与段之间空一行），以及 However、Whereas、Although 这类连接是否有变化。"]),
        el("li", {}, ["词汇变化：实词是否丰富，有没有同一个词用得过多。"]),
        el("li", {}, ["句式变化：句子长短是否不同，有没有从句或较长的复合句。标点是否完整只作很粗的参考。"])
      ]),
      el("p", {}, ["它判断不了语法对错、例子好不好、论证深不深。词数太少，或回答主要是中文时，不给分数。"])
    ]),
    el("div", { class: "columns" }, [
      column(1, "Task 1", "小作文 · 至少 150 词", task1),
      column(2, "Task 2", "大作文 · 至少 250 词", task2)
    ])
  ]));
}

function column(task, title, subtitle, questions) {
  var filter = state.filter[task];
  var shown = questions.filter(function (question) { return filter === "all" || question.type === filter; });
  return el("section", { class: "column" }, [
    el("div", { class: "column-head" }, [
      el("h2", {}, [title]),
      el("span", { class: "qmeta" }, [subtitle + " · " + questions.length + " 题"])
    ]),
    el("div", { class: "chips" }, TYPE_FILTERS[task].map(function (item) {
      return el("button", {
        class: "chip" + (filter === item[0] ? " on" : ""),
        type: "button",
        onclick: function () {
          state.filter[task] = item[0];
          renderList();
        }
      }, [item[1]]);
    })),
    shown.length ? el("div", {}, shown.map(row)) : el("p", { class: "empty" }, ["这一类暂时没有题目。"])
  ]);
}

function row(question) {
  var draft = store.drafts[question.id];
  var words = draft && draft.text ? PracticeScorer.countWords(draft.text) : 0;
  var bits = ["建议 " + question.minutes + " 分钟", "至少 " + question.minWords + " 词"];
  if (words) bits.push("草稿 " + words + " 词");
  if (draft && draft.result && draft.result.band != null) bits.push("上次估分 " + draft.result.band.toFixed(1));
  return el("button", {
    class: "qrow",
    type: "button",
    onclick: function () { location.hash = "#/q/" + question.id; }
  }, [
    el("span", { class: "badge" + (question.task === 2 ? " t2" : "") }, [question.typeLabel]),
    el("span", {}, [
      el("span", { class: "qtitle" }, [question.title]),
      el("span", { class: "qmeta" }, [bits.join(" · ")])
    ]),
    el("span", { class: "go" }, [words ? "继续" : "练习"])
  ]);
}

function renderWriter(question) {
  document.title = "Task " + question.task + " · " + question.title;
  var group = siblings(question);
  var index = group.findIndex(function (item) { return item.id === question.id; });
  var draft = draftOf(question.id);
  if (draft.remaining == null) {
    draft.remaining = question.minutes * 60;
    draft.running = true;
  }
  var app = document.getElementById("app");
  app.innerHTML = "";

  var timer = el("div", { class: "timer", id: "timer" }, [formatTime(draft.remaining)]);
  var answer = el("textarea", {
    class: "answer",
    id: "answer",
    spellcheck: "false",
    autocomplete: "off",
    "aria-label": "英文作答"
  });
  answer.value = draft.text || "";
  answer.addEventListener("input", onAnswerInput);

  var wordbar = el("div", { class: "wordbar", id: "wordbar" }, []);
  var left = el("section", { class: "pane", id: "prompt-pane" }, [
    el("div", { class: "pane-head" }, ["题目  Question"]),
    el("div", { class: "pane-body", lang: "en" }, [
      el("p", { class: "advice" }, [question.timeAdvice]),
      el("p", { class: "prompt" }, [question.prompt]),
      question.image ? el("figure", { class: "figure" }, [
        el("img", { src: question.image, alt: question.alt || question.title }),
        el("figcaption", { class: "caption" }, ["原创练习图，不是官方考试图表。"])
      ]) : null,
      el("p", { class: "instruction" }, [question.instruction]),
      el("p", { class: "write-at" }, ["Write at least " + question.minWords + " words."])
    ])
  ]);
  var right = el("section", { class: "pane", id: "answer-pane" }, [
    el("div", { class: "pane-head" }, ["作答  Answer"]),
    el("div", { class: "answer-wrap" }, [answer]),
    wordbar
  ]);
  left.style.flexBasis = state.split + "%";
  right.style.flexBasis = (100 - state.split) + "%";

  var workspace = el("div", { class: "workspace", id: "workspace" }, [
    left,
    el("div", { class: "divider", id: "divider", title: "拖动调整左右宽度" }),
    right
  ]);

  var exam = el("div", { class: "exam" }, [
    el("header", { class: "topbar" }, [
      el("div", { class: "brand" }, ["学术写作练习"]),
      el("div", { class: "pill" }, ["Task " + question.task]),
      el("div", { class: "pill" }, [(index + 1) + " / " + group.length + "  " + question.typeLabel]),
      el("div", { class: "q-title" }, [question.title]),
      el("div", { class: "timer-wrap" }, [
        el("span", { class: "timer-label" }, ["建议用时"]),
        timer,
        el("button", { class: "top-btn", type: "button", id: "pause", onclick: toggleTimer }, [draft.running ? "暂停" : "继续"]),
        el("button", { class: "top-btn", type: "button", onclick: resetTimer }, ["重置计时"])
      ]),
      el("button", { class: "top-btn", type: "button", onclick: function () { location.hash = "#/"; } }, ["题目列表"])
    ]),
    el("p", { class: "narrow-note" }, ["这个界面按桌面机考布局设计，窗口较窄时左右栏会挤在一起。建议把窗口拉宽。"]),
    workspace,
    el("footer", { class: "bottombar" }, [
      el("button", { class: "btn", type: "button", disabled: index === 0, onclick: function () { goTo(group[index - 1]); } }, ["上一题"]),
      el("button", { class: "btn", type: "button", disabled: index === group.length - 1, onclick: function () { goTo(group[index + 1]); } }, ["下一题"]),
      el("span", { class: "spacer" }),
      materialButton("approach", "解题思路"),
      materialButton("band6", "Band 6 示范"),
      materialButton("bandHigh", "较高分示范"),
      materialButton("lexis", "句型与词汇"),
      el("button", { class: "btn-quiet", type: "button", onclick: confirmClear }, ["清空草稿"]),
      el("button", { class: "btn-primary", type: "button", id: "finish", onclick: finish }, ["完成并估分"])
    ])
  ]);
  app.appendChild(exam);
  paintWordbar();
  paintDrawer(question);
  paintResult(question);
  bindDivider();
  if (draft.running && draft.remaining > 0) startTimer();
  answer.focus();
}

function materialButton(name, label) {
  return el("button", {
    class: "btn" + (state.drawer === name ? " on" : ""),
    type: "button",
    onclick: function () {
      state.drawer = state.drawer === name ? null : name;
      var question = questionById(parseRoute().id);
      paintDrawer(question);
      paintMaterialState();
    }
  }, [label]);
}

function paintMaterialState() {
  var labels = { "解题思路": "approach", "Band 6 示范": "band6", "较高分示范": "bandHigh", "句型与词汇": "lexis" };
  document.querySelectorAll(".bottombar .btn").forEach(function (button) {
    var key = labels[button.textContent];
    if (!key) return;
    button.className = "btn" + (state.drawer === key ? " on" : "");
  });
}

function onAnswerInput() {
  var route = parseRoute();
  var draft = draftOf(route.id);
  draft.text = document.getElementById("answer").value;
  draft.updatedAt = Date.now();
  persist();
  paintWordbar();
}

function paintWordbar() {
  var bar = document.getElementById("wordbar");
  var question = questionById(parseRoute().id);
  if (!bar || !question) return;
  var count = PracticeScorer.countWords(draftOf(question.id).text || "");
  bar.className = "wordbar " + (count >= question.minWords ? "ok" : "low");
  bar.innerHTML = "";
  var status = count >= question.minWords ? "已达到字数要求" : "还差 " + (question.minWords - count) + " 词";
  bar.appendChild(el("span", {}, ["词数 Words: " + count + " / " + question.minWords + " · " + status]));
  bar.appendChild(el("span", { class: "local-hint" }, ["分段请空一行。草稿只保存在本机。"]));
}

function currentRemaining() {
  return draftOf(parseRoute().id).remaining;
}

function paintTimer() {
  var node = document.getElementById("timer");
  var pause = document.getElementById("pause");
  var draft = draftOf(parseRoute().id);
  if (!node) return;
  node.textContent = formatTime(draft.remaining);
  node.className = "timer" + (draft.remaining === 0 ? " done" : draft.remaining < 300 ? " warn" : "");
  if (pause) pause.textContent = draft.running ? "暂停" : (draft.remaining === 0 ? "时间到" : "继续");
}

function startTimer() {
  stopTimer();
  var draft = draftOf(parseRoute().id);
  draft.running = true;
  paintTimer();
  state.timerId = setInterval(function () {
    var current = draftOf(parseRoute().id);
    if (!current.running) return;
    current.remaining = Math.max(0, current.remaining - 1);
    if (current.remaining === 0) {
      current.running = false;
      stopTimer();
      persist();
    } else if (current.remaining % 5 === 0) {
      persist();
    }
    paintTimer();
  }, 1000);
}

function toggleTimer() {
  var draft = draftOf(parseRoute().id);
  if (draft.remaining <= 0) return;
  draft.running = !draft.running;
  persist();
  if (draft.running) startTimer();
  else {
    stopTimer();
    paintTimer();
  }
}

function resetTimer() {
  var question = questionById(parseRoute().id);
  var draft = draftOf(question.id);
  draft.remaining = question.minutes * 60;
  draft.running = true;
  persist();
  startTimer();
  paintTimer();
}

function goTo(question) {
  if (!question) return;
  state.drawer = null;
  state.resultOpen = false;
  location.hash = "#/q/" + question.id;
}

function confirmClear() {
  var question = questionById(parseRoute().id);
  var draft = draftOf(question.id);
  if (!draft.text) return;
  if (!window.confirm("清空这道题的草稿？已经保存的文字会被删掉。")) return;
  draft.text = "";
  draft.result = null;
  draft.updatedAt = Date.now();
  persist();
  var area = document.getElementById("answer");
  if (area) area.value = "";
  paintWordbar();
  state.resultOpen = false;
  paintResult(question);
}

function finish() {
  var question = questionById(parseRoute().id);
  var draft = draftOf(question.id);
  draft.text = document.getElementById("answer").value;
  draft.result = PracticeScorer.score(question, draft.text);
  draft.updatedAt = Date.now();
  draft.running = false;
  stopTimer();
  persist();
  paintTimer();
  state.resultOpen = true;
  paintResult(question);
}

function bindDivider() {
  var divider = document.getElementById("divider");
  var workspace = document.getElementById("workspace");
  if (!divider) return;
  divider.addEventListener("mousedown", function (event) {
    event.preventDefault();
    function move(ev) {
      var rect = workspace.getBoundingClientRect();
      var ratio = (ev.clientX - rect.left) / rect.width;
      state.split = Math.max(30, Math.min(68, ratio * 100));
      document.getElementById("prompt-pane").style.flexBasis = state.split + "%";
      document.getElementById("answer-pane").style.flexBasis = (100 - state.split) + "%";
    }
    function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    }
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  });
}

function paintDrawer(question) {
  var existing = document.getElementById("drawer");
  if (existing) existing.remove();
  if (!state.drawer || !question) return;
  var workspace = document.getElementById("workspace");
  var body;
  var title;
  if (state.drawer === "approach") {
    title = "解题思路";
    body = paragraphs(question.approach);
  } else if (state.drawer === "band6") {
    title = "Band 6 示范";
    body = [el("p", { class: "sample-note" }, ["这是一篇句式比较直白的教学示范，大约按 Band 6 的任务完成和连贯来写。真实考试里这个分数通常还会有一些语法或用词错误。本站估分看不出那些错误。"])].concat(paragraphs(question.band6));
  } else if (state.drawer === "bandHigh") {
    title = "较高分示范（大约 Band 7–7.5）";
    body = [el("p", { class: "sample-note" }, ["用来对照总览、比较、立场和用词变化。它不是满分范文，也不是官方范文。"])].concat(paragraphs(question.bandHigh));
  } else {
    title = "句型与词汇";
    body = [el("h4", {}, ["可用句型"])].concat(question.patterns.map(function (item) {
      return el("div", { class: "pattern", lang: "en" }, [
        el("div", { class: "en" }, [item.en]),
        el("div", { class: "zh" }, [item.zh])
      ]);
    })).concat([el("h4", {}, ["可用表达"])]).concat(question.lexis.map(function (item) {
      return el("div", { class: "lex-item" }, [
        el("div", { class: "en", lang: "en" }, [item.en + "  "]),
        el("span", { class: "zh" }, [item.zh]),
        el("div", { class: "ex", lang: "en" }, [item.ex])
      ]);
    }));
  }
  workspace.appendChild(el("aside", { class: "drawer", id: "drawer" }, [
    el("div", { class: "drawer-head" }, [
      el("h3", {}, [title]),
      el("button", { class: "btn", type: "button", onclick: function () { state.drawer = null; paintDrawer(question); paintMaterialState(); } }, ["关闭"])
    ]),
    el("div", { class: "drawer-body sample" }, body)
  ]));
}

function paintResult(question) {
  var existing = document.getElementById("overlay");
  if (existing) existing.remove();
  if (!state.resultOpen) return;
  var result = draftOf(question.id).result;
  if (!result) return;
  var cardChildren = [
    el("div", { class: "unofficial" }, ["非官方练习估分"]),
    el("h2", {}, ["不是雅思成绩"])
  ];
  if (result.blocked || result.band == null) {
    cardChildren.push(el("ul", { class: "comments" }, result.comments.map(function (comment) {
      return el("li", {}, [comment]);
    })));
  } else {
    var tone = result.band >= 7 ? "good" : result.band >= 6 ? "mid" : "low";
    cardChildren.push(el("div", { class: "band-row" }, [
      el("div", { class: "band " + tone, id: "score-band" }, [result.band.toFixed(1)]),
      el("div", { class: "band-caption" }, ["估计约 Band " + result.band.toFixed(1), el("br"), "四项平均后按 0.5 分档"])
    ]));
    cardChildren.push(el("p", { class: "facts" }, [
      "词数 " + result.words + " / " + result.minWords
      + " · " + result.paragraphs + " 段"
      + " · 要点 " + result.coverageHits + "/" + result.coverageTotal
      + " · 较多样的连接 " + result.flexLinkers + " 处"
    ]));
    cardChildren.push(el("div", { class: "criteria" }, result.criteria.map(function (item) {
      return el("div", { class: "criterion" }, [
        el("span", {}, [item.name]),
        el("div", { class: "meter" }, [el("span", { style: "width:" + (item.band / 9 * 100) + "%" })]),
        el("strong", {}, [item.band.toFixed(1)])
      ]);
    })));
    cardChildren.push(el("ul", { class: "comments" }, result.comments.map(function (comment) {
      return el("li", {}, [comment]);
    })));
    cardChildren.push(el("p", { class: "fine-print" }, ["句式一项只看句子是否有变化、是否大体完整，不判断语法对错。 " + result.disclaimer]));
  }
  cardChildren.push(el("div", { class: "score-actions" }, [
    el("button", { class: "btn", type: "button", onclick: function () { state.drawer = "band6"; state.resultOpen = false; paintResult(question); paintDrawer(question); paintMaterialState(); } }, ["对照 Band 6"]),
    el("button", { class: "btn-primary", type: "button", onclick: function () { state.resultOpen = false; paintResult(question); var area = document.getElementById("answer"); if (area) area.focus(); } }, ["返回修改"])
  ]));
  document.getElementById("app").appendChild(el("div", { class: "overlay", id: "overlay" }, [
    el("article", { class: "score-card", role: "dialog", "aria-label": "非官方练习估分" }, cardChildren)
  ]));
}

window.addEventListener("hashchange", function () {
  state.drawer = null;
  state.resultOpen = false;
  render();
});

window.addEventListener("pagehide", function () {
  var route = parseRoute();
  if (route.name !== "write") return;
  var area = document.getElementById("answer");
  if (area) draftOf(route.id).text = area.value;
  persist();
});

document.addEventListener("keydown", function (event) {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    var route = parseRoute();
    if (route.name === "write") finish();
  }
  if (event.key === "Escape" && state.resultOpen) {
    state.resultOpen = false;
    paintResult(questionById(parseRoute().id));
  }
});

render();
