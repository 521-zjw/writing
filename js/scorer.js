/* Unofficial in-browser estimate. It does not judge grammar accuracy or argument quality. */
var PracticeScorer = (function () {
  var STOP = {
    a: 1, an: 1, the: 1, of: 1, to: 1, in: 1, on: 1, for: 1, and: 1, or: 1, but: 1,
    if: 1, as: 1, at: 1, by: 1, from: 1, with: 1, into: 1, over: 1, after: 1, before: 1,
    about: 1, than: 1, then: 1, so: 1, that: 1, this: 1, these: 1, those: 1, it: 1,
    its: 1, their: 1, his: 1, her: 1, they: 1, them: 1, we: 1, you: 1, i: 1, is: 1,
    are: 1, was: 1, were: 1, be: 1, been: 1, being: 1, have: 1, has: 1, had: 1, do: 1,
    does: 1, did: 1, not: 1, no: 1, nor: 1, very: 1, just: 1, more: 1, most: 1, less: 1,
    least: 1, can: 1, could: 1, should: 1, would: 1, will: 1, may: 1, might: 1, also: 1,
    which: 1, who: 1, whom: 1, whose: 1, what: 1, when: 1, where: 1, why: 1, how: 1,
    there: 1, here: 1, such: 1, other: 1, another: 1, between: 1, during: 1, while: 1,
    both: 1, each: 1, few: 1, many: 1, much: 1, some: 1, any: 1, all: 1, own: 1, same: 1,
    than: 1, per: 1, via: 1, within: 1, without: 1, across: 1, among: 1, out: 1, up: 1,
    down: 1, off: 1, only: 1, still: 1, already: 1, often: 1, usually: 1, really: 1
  };

  var FLEX = [
    { name: "however", re: /\bhowever\b/i },
    { name: "although", re: /\b(although|even though|though)\b/i },
    { name: "whereas", re: /\bwhereas\b/i },
    { name: "while", re: /\bwhile\b|\bwhilst\b/i },
    { name: "contrast", re: /\b(in contrast|by contrast|on the other hand)\b/i },
    { name: "despite", re: /\b(despite|in spite of)\b/i },
    { name: "moreover", re: /\b(moreover|furthermore)\b/i },
    { name: "addition", re: /\b(in addition|additionally)\b/i },
    { name: "result", re: /\b(therefore|consequently|thus|hence|as a result)\b/i },
    { name: "compare", re: /\b(compared with|compared to|in comparison)\b/i },
    { name: "similarly", re: /\bsimilarly\b|\blikewise\b/i }
  ];

  var BASIC = [
    /\balso\b/i,
    /\bbut\b/i,
    /\bbecause\b/i,
    /\bfirst(ly)?\b/i,
    /\bsecond(ly)?\b/i,
    /\bfor example\b/i,
    /\bfor instance\b/i,
    /\bin conclusion\b/i,
    /\boverall\b/i
  ];

  var SUB = /\b(although|though|whereas|while|whilst|because|since|if|unless|which|who|whom|whose|when|after|before|until|whether|despite|whereas)\b/i;

  function countWords(text) {
    var tokens = tokenize(text);
    return tokens.length;
  }

  function tokenize(text) {
    return String(text || "")
      .replace(/[\u2019]/g, "'")
      .split(/\s+/)
      .map(function (word) { return word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""); })
      .filter(function (word) { return /[A-Za-z0-9]/.test(word); });
  }

  function roundBand(value) {
    return Math.round(value * 2) / 2;
  }

  function clamp(value, low, high) {
    return Math.max(low, Math.min(high, value));
  }

  function countParagraphs(text) {
    var cleaned = String(text || "").replace(/\r\n/g, "\n").trim();
    if (!cleaned) return 0;
    var blocks = cleaned.split(/\n\s*\n/).map(function (part) { return part.trim(); }).filter(Boolean);
    if (blocks.length >= 2) return blocks.length;
    var lines = cleaned.split(/\n/).map(function (part) { return part.trim(); }).filter(Boolean);
    var substantial = lines.filter(function (line) { return line.split(/\s+/).length >= 12; });
    if (substantial.length >= 3) return substantial.length;
    return 1;
  }

  function termHit(text, term) {
    var raw = String(term || "").trim();
    if (!raw) return false;
    var compact = text.replace(/,/g, "");
    if (/^\d+$/.test(raw)) {
      return new RegExp("(?:^|\\D)" + raw + "(?:\\D|$)").test(compact);
    }
    var pattern = raw.split(/\s+/).map(function (part) {
      return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("\\s+");
    return new RegExp(pattern, "i").test(text);
  }

  function groupHit(text, group) {
    return (group.terms || []).some(function (term) { return termHit(text, term); });
  }

  function paragraphBand(task, count) {
    if (task === 1) {
      if (count <= 1) return 4.5;
      if (count === 2) return 5.5;
      if (count === 3 || count === 4) return 7;
      if (count === 5) return 6.5;
      return 6;
    }
    if (count <= 1) return 4;
    if (count === 2) return 5;
    if (count === 3) return 6;
    if (count === 4 || count === 5) return 7;
    if (count === 6) return 6.5;
    return 6;
  }

  function linkerBand(flexCount, basicCount) {
    if (flexCount >= 5) return 8;
    if (flexCount === 4) return 7.5;
    if (flexCount === 3) return 7;
    if (flexCount === 2) return 6.5;
    if (flexCount === 1) return 6;
    if (basicCount >= 2) return 5.5;
    if (basicCount === 1) return 5;
    return 4;
  }

  function wordBand(words, minWords) {
    var ratio = words / minWords;
    if (ratio < 0.5) return 3;
    if (ratio < 0.75) return 4;
    if (ratio < 0.9) return 5;
    if (ratio < 1) return 5.5;
    if (ratio <= 2.2) return 7;
    return 6.5;
  }

  function coverageBand(ratio) {
    if (ratio >= 0.95) return 7.5;
    if (ratio >= 0.8) return 7;
    if (ratio >= 0.65) return 6.5;
    if (ratio >= 0.5) return 6;
    if (ratio >= 0.35) return 5;
    return 4;
  }

  function pointsBand(score) {
    if (score >= 0.9) return 7.5;
    if (score >= 0.7) return 7;
    if (score >= 0.5) return 6;
    if (score >= 0.3) return 5;
    return 4;
  }

  function stanceTest(text) {
    return /\b(i agree|i disagree|i do not agree|i don't agree|i strongly agree|i strongly disagree|i partly agree|i partially agree|in my opinion|in my view|i believe|i would argue|from my perspective|my own view|i support|i think|i prefer|i am not convinced|i am convinced|i favour|i favor)\b/i.test(text);
  }

  function structureInfo(question, text) {
    var demand = question.demand || question.type;
    if (question.task === 1) {
      var overview = /\b(overall|in general|it is clear|what stands out|the main (feature|trend|change|difference))\b/i.test(text);
      if (question.type === "process") {
        var sequence = /\b(first|then|next|after|before|finally|following|once|subsequently)\b/i.test(text);
        return {
          score: (overview ? 0.4 : 0) + (sequence ? 0.6 : 0),
          overview: overview,
          note: overview ? "" : "流程图需要一句总览，说明一共有几个阶段、有没有分支，再按顺序写。"
        };
      }
      var compare = /\b(while|whereas|compared|higher|lower|larger|smaller|more|less|than|contrast|similar|overtook|exceeded)\b/i.test(text);
      var number = /\d/.test(text);
      return {
        score: (overview ? 0.45 : 0) + (compare ? 0.35 : 0) + (number ? 0.2 : 0),
        overview: overview,
        note: overview ? "" : "Task 1 需要一句总览，先说出最主要的变化或对比，不要只把数字按年份报一遍。"
      };
    }
    if (demand === "opinion") {
      var stance = stanceTest(text);
      var reason = /\b(because|since|one reason|this is because|for this reason|as a result)\b/i.test(text);
      return {
        score: (stance ? 0.6 : 0) + (reason ? 0.4 : 0),
        note: stance ? "" : "这是观点题。开头或结尾需要写清楚你同意、不同意，还是部分同意。"
      };
    }
    if (demand === "discuss") {
      var one = /\b(some people|one view|on the one hand|supporters|proponents|there are those)\b/i.test(text);
      var other = /\b(other people|others|on the other hand|opponents|critics)\b/i.test(text);
      var own = stanceTest(text);
      return {
        score: (one ? 0.3 : 0) + (other ? 0.3 : 0) + (own ? 0.4 : 0),
        note: (one && other && own) ? "" : "双边讨论题要分别写到两种看法，并给出你自己的观点。"
      };
    }
    if (demand === "outweigh") {
      var advantage = /\b(advantage|advantages|benefit|benefits|positive aspect|merit|merits)\b/i.test(text);
      var disadvantage = /\b(disadvantage|disadvantages|drawback|drawbacks|downside|negative aspect)\b/i.test(text);
      var judge = /\b(outweigh|on balance|more significant|i believe the advantages|i believe the disadvantages|the advantages are greater|the disadvantages are greater)\b/i.test(text);
      return {
        score: (advantage ? 0.3 : 0) + (disadvantage ? 0.3 : 0) + (judge ? 0.4 : 0),
        note: (advantage && disadvantage && judge) ? "" : "这道题要同时写优点和缺点，并说明哪一边更重要，也就是是否 outweigh。"
      };
    }
    if (demand === "causes-effects") {
      var cause = /\b(cause|causes|reason|reasons|because|due to|stem from|result from)\b/i.test(text);
      var effect = /\b(effect|effects|impact|impacts|consequence|consequences|lead to|result in|affect)\b/i.test(text);
      return {
        score: (cause ? 0.5 : 0) + (effect ? 0.5 : 0),
        note: (cause && effect) ? "" : "这道题分成原因和影响两部分，两边都要写到。"
      };
    }
    if (demand === "problems-solutions") {
      var problem = /\b(problem|problems|issue|issues|challenge|difficulty|harm)\b/i.test(text);
      var solution = /\b(solution|solutions|measure|measures|address this|tackle|solve|recommend|one way|could be done|what can be done)\b/i.test(text);
      return {
        score: (problem ? 0.5 : 0) + (solution ? 0.5 : 0),
        note: (problem && solution) ? "" : "这道题要先写问题，再写可以采取的措施。只描述现象是不够的。"
      };
    }
    var partA = false;
    var partB = false;
    (question.coverage || []).forEach(function (group) {
      if (!groupHit(text, group)) return;
      if (group.part === "a") partA = true;
      if (group.part === "b") partB = true;
    });
    return {
      score: (partA ? 0.5 : 0) + (partB ? 0.5 : 0),
      note: (partA && partB) ? "" : "这是双问题，两个问号都要回答。只写其中一半，任务回应会明显下降。"
    };
  }

  function lexicalInfo(words) {
    var content = words.map(function (word) { return word.toLowerCase(); }).filter(function (word) {
      return word.length > 2 && !STOP[word] && !/^\d+$/.test(word);
    });
    if (content.length < 15) {
      return { band: 4, repeated: null, guiraud: 0 };
    }
    var freq = {};
    content.forEach(function (word) { freq[word] = (freq[word] || 0) + 1; });
    var types = Object.keys(freq).length;
    var guiraud = types / Math.sqrt(content.length);
    var band = 4.5;
    if (guiraud >= 10.2) band = 8;
    else if (guiraud >= 9.2) band = 7.5;
    else if (guiraud >= 8) band = 7;
    else if (guiraud >= 6.8) band = 6.5;
    else if (guiraud >= 5.8) band = 6;
    else if (guiraud >= 5) band = 5.5;
    else if (guiraud >= 4.3) band = 5;
    var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; })[0];
    var share = freq[top] / content.length;
    var repeated = null;
    if (freq[top] >= 7 && share >= 0.075) {
      band -= 0.5;
      repeated = { word: top, count: freq[top] };
      if (share >= 0.12) band -= 0.5;
    }
    return { band: clamp(band, 4, 8), repeated: repeated, guiraud: guiraud };
  }

  function sentencesOf(text) {
    return String(text || "")
      .split(/[.!?]+/)
      .map(function (sentence) { return sentence.trim(); })
      .filter(function (sentence) { return /[A-Za-z]/.test(sentence); });
  }

  function grammarInfo(text) {
    var sentences = sentencesOf(text);
    if (!sentences.length) return { band: 4, complexRatio: 0, mean: 0 };
    var lengths = sentences.map(function (sentence) {
      return sentence.split(/\s+/).filter(Boolean).length;
    });
    var complex = sentences.filter(function (sentence) {
      if (SUB.test(sentence)) return true;
      return (sentence.match(/,/g) || []).length >= 1 && sentence.split(/\s+/).length >= 18;
    }).length;
    var ratio = complex / sentences.length;
    var mean = lengths.reduce(function (total, n) { return total + n; }, 0) / lengths.length;
    var variance = lengths.reduce(function (total, n) { return total + Math.pow(n - mean, 2); }, 0) / lengths.length;
    var cv = mean ? Math.sqrt(variance) / mean : 0;
    var capitals = sentences.filter(function (sentence) { return /^[A-Z"“]/.test(sentence); }).length / sentences.length;
    var fragments = lengths.filter(function (n) { return n < 5; }).length / lengths.length;
    var band = 5;
    if (ratio >= 0.62) band = 7.5;
    else if (ratio >= 0.45) band = 7;
    else if (ratio >= 0.3) band = 6.5;
    else if (ratio >= 0.18) band = 6;
    else if (ratio >= 0.1) band = 5.5;
    if (cv >= 0.42) band += 0.5;
    else if (cv < 0.16) band -= 0.5;
    if (mean >= 12 && mean <= 26) band += 0.25;
    if (mean < 9) band -= 0.5;
    if (mean > 34) band -= 0.5;
    if (capitals < 0.7) band -= 0.5;
    if (fragments > 0.2) band -= 0.5;
    return { band: clamp(band, 4, 7.5), complexRatio: ratio, mean: mean };
  }

  function copiesPrompt(prompt, text) {
    var source = String(prompt || "").replace(/\s+/g, " ").trim().toLowerCase();
    var answer = String(text || "").replace(/\s+/g, " ").toLowerCase();
    if (source.length < 60) return false;
    for (var i = 0; i < source.length - 55; i += 20) {
      if (answer.indexOf(source.slice(i, i + 55)) !== -1) return true;
    }
    return false;
  }

  function score(question, text) {
    var raw = String(text || "").trim();
    var words = tokenize(raw);
    var wordCount = words.length;
    var cjk = (raw.match(/[\u4e00-\u9fff]/g) || []).length;
    var letters = (raw.match(/[A-Za-z]/g) || []).length;
    var disclaimer = "这是非官方练习估分，不是雅思成绩，也不能代替考官。它只根据字数、分段、题目覆盖、衔接、词汇变化和句式变化做粗略判断，看不出语法对错和论证是否有说服力。";

    if (cjk >= 20 && cjk > letters) {
      return {
        blocked: true,
        words: wordCount,
        minWords: question.minWords,
        band: null,
        comments: ["这篇回答主要是中文。学术类写作需要用英文作答，所以这里不给分数。"],
        disclaimer: disclaimer
      };
    }
    if (wordCount < 40) {
      return {
        blocked: true,
        words: wordCount,
        minWords: question.minWords,
        paragraphs: countParagraphs(raw),
        band: null,
        comments: ["目前大约 " + wordCount + " 个词，还看不出完成度、衔接和句式。请先写成一篇完整回答，再估分。这道题至少 " + question.minWords + " 词。"],
        disclaimer: disclaimer
      };
    }

    var paragraphs = countParagraphs(raw);
    var flex = FLEX.filter(function (item) { return item.re.test(raw); });
    var basicCount = BASIC.filter(function (pattern) { return pattern.test(raw); }).length;
    var coverage = question.coverage || [];
    var hits = [];
    var misses = [];
    coverage.forEach(function (group) {
      if (groupHit(raw, group)) hits.push(group.label);
      else misses.push(group.label);
    });
    var coverageRatio = coverage.length ? hits.length / coverage.length : 0.7;
    var structure = structureInfo(question, raw);
    var lexical = lexicalInfo(words);
    var grammar = grammarInfo(raw);
    var taskName = question.task === 1 ? "任务完成" : "任务回应";

    var taskRaw = wordBand(wordCount, question.minWords) * 0.34
      + coverageBand(coverageRatio) * 0.4
      + pointsBand(structure.score) * 0.26;
    if (wordCount < question.minWords * 0.9) taskRaw = Math.min(taskRaw, 5.5);
    if (wordCount < question.minWords * 0.75) taskRaw = Math.min(taskRaw, 5);
    if (wordCount < question.minWords * 0.5) taskRaw = Math.min(taskRaw, 4);
    if (coverageRatio < 0.34) taskRaw = Math.min(taskRaw, 5);
    var copied = copiesPrompt(question.prompt, raw);
    if (copied) lexical.band = Math.max(4, lexical.band - 0.5);

    var cohesionRaw = paragraphBand(question.task, paragraphs) * 0.55 + linkerBand(flex.length, basicCount) * 0.45;
    var criteria = [
      { key: "task", name: taskName, band: roundBand(clamp(taskRaw, 3, 8)) },
      { key: "cohesion", name: "连贯与衔接", band: roundBand(clamp(cohesionRaw, 3, 8)) },
      { key: "lexical", name: "词汇变化", band: roundBand(lexical.band) },
      { key: "grammar", name: "句式变化", band: roundBand(grammar.band) }
    ];
    var average = criteria.reduce(function (total, item) { return total + item.band; }, 0) / 4;

    var comments = [];
    if (wordCount < question.minWords) {
      comments.push("词数大约 " + wordCount + "，低于至少 " + question.minWords + " 词。字数不够时，任务分会被压低。");
    } else {
      comments.push("词数大约 " + wordCount + "，达到了至少 " + question.minWords + " 词的要求。");
    }
    if ((question.task === 1 && paragraphs < 3) || (question.task === 2 && paragraphs < 4)) {
      var aim = question.task === 1 ? "3 到 4 段：改写题目、总览，再写细节" : "4 到 5 段：引入、两到三个主体段、结尾";
      comments.push("目前大约 " + paragraphs + " 段。更合适的是" + aim + "。请在段与段之间空一行。");
    }
    if (structure.note) comments.push(structure.note);
    if (misses.length) {
      comments.push("有些要点几乎没有写到：" + misses.slice(0, 3).join("、") + "。");
    }
    if (flex.length < 2) {
      comments.push("衔接手段偏少。除了 and、but、also，可以按逻辑使用 However、Whereas、Although、As a result。");
    }
    if (lexical.repeated) {
      comments.push("“" + lexical.repeated.word + "”大约用了 " + lexical.repeated.count + " 次。可以换同义表达，避免一个实词反复出现。");
    } else if (grammar.complexRatio < 0.2) {
      comments.push("简单句偏多，句子长度也比较接近。可以用 although、while、which 把两层意思连成一句。");
    }
    if (copied) {
      comments.push("有一段和题目原文非常接近。练习时尽量改写，不要整句照抄。");
    }
    var best = criteria.slice().sort(function (a, b) { return b.band - a.band; })[0];
    if (best.band >= 7 && comments.length < 5) {
      comments.push("这几项里相对好一些的是「" + best.name + "」，大约 " + best.band.toFixed(1) + "。");
    }

    return {
      blocked: false,
      words: wordCount,
      minWords: question.minWords,
      paragraphs: paragraphs,
      coverageHits: hits.length,
      coverageTotal: coverage.length,
      flexLinkers: flex.length,
      band: roundBand(average),
      criteria: criteria,
      comments: comments.slice(0, 5),
      misses: misses,
      disclaimer: disclaimer
    };
  }

  return { score: score, countWords: countWords };
})();
