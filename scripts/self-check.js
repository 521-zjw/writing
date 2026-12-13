#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var context = {};
vm.createContext(context);
[
  "js/data-task1.js",
  "js/data-task2a.js",
  "js/data-task2b.js",
  "js/scorer.js"
].forEach(function (file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
});

var questions = context.TASK1.concat(context.TASK2);
var scorer = context.PracticeScorer;
var specs = require("./chart-specs");
var failures = [];

function fail(message) {
  failures.push(message);
}

function words(text) {
  return scorer.countWords(text);
}

function hasToken(text, token) {
  var compact = String(text).replace(/,/g, "").toLowerCase();
  var needle = String(token).replace(/,/g, "").toLowerCase();
  if (/^\d+$/.test(needle)) {
    return new RegExp("(?:^|\\D)" + needle + "(?:\\D|$)").test(compact);
  }
  return compact.indexOf(needle) !== -1;
}

if (context.TASK1.length !== 12) fail("Task 1 count is " + context.TASK1.length);
if (context.TASK2.length !== 18) fail("Task 2 count is " + context.TASK2.length);

var ids = {};
questions.forEach(function (question) {
  if (ids[question.id]) fail("duplicate id " + question.id);
  ids[question.id] = true;
  ["title", "prompt", "instruction", "approach", "band6", "bandHigh", "timeAdvice"].forEach(function (key) {
    if (!question[key] || !String(question[key]).trim()) fail(question.id + " missing " + key);
  });
  if (!question.patterns || question.patterns.length < 4) fail(question.id + " needs patterns");
  if (!question.lexis || question.lexis.length < 6) fail(question.id + " needs lexis");
  if (!question.coverage || question.coverage.length < 3) fail(question.id + " needs coverage");
  var min6 = question.task === 1 ? 150 : 250;
  var minHigh = question.task === 1 ? 150 : 250;
  var n6 = words(question.band6);
  var nHigh = words(question.bandHigh);
  if (n6 < min6) fail(question.id + " band6 has " + n6 + " words");
  if (nHigh < minHigh) fail(question.id + " bandHigh has " + nHigh + " words");
  if (question.task === 1) {
    var image = path.join(root, question.image || "");
    if (!fs.existsSync(image)) fail(question.id + " image missing");
    else if (fs.statSync(image).size < 500) fail(question.id + " image too small");
  }
  if (!/at least (150|250) words/i.test("Write at least " + question.minWords + " words.")) {
    fail(question.id + " min words");
  }
  if (question.task === 1 && !/summarise the information/i.test(question.instruction)) {
    fail(question.id + " task 1 instruction");
  }
  if (question.task === 2 && !/give reasons/i.test(question.instruction)) {
    fail(question.id + " task 2 instruction");
  }
  var result6 = scorer.score(question, question.band6);
  var resultHigh = scorer.score(question, question.bandHigh);
  console.log(
    question.id,
    "b6", result6.band, "(" + n6 + "w)",
    "high", resultHigh.band, "(" + nHigh + "w)",
    "T/C/L/G",
    result6.criteria.map(function (item) { return item.band; }).join("/"),
    "->",
    resultHigh.criteria.map(function (item) { return item.band; }).join("/")
  );
  if (!result6.band || !resultHigh.band) fail(question.id + " sample did not score");
  if (resultHigh.band < result6.band) fail(question.id + " high band scored below band 6");
  if (result6.band < 5.5 || result6.band > 7.5) fail(question.id + " band6 score " + result6.band + " outside 5.5-7.5");
  if (resultHigh.band < 6.5 || resultHigh.band > 8) fail(question.id + " high score " + resultHigh.band + " outside 6.5-8");
});

var types1 = {};
var types2 = {};
context.TASK1.forEach(function (question) { types1[question.type] = (types1[question.type] || 0) + 1; });
context.TASK2.forEach(function (question) { types2[question.type] = (types2[question.type] || 0) + 1; });
["line", "bar", "pie", "table", "process", "map"].forEach(function (type) {
  if (!types1[type]) fail("missing task 1 type " + type);
});
["opinion", "discuss", "advantage", "problem", "twopart"].forEach(function (type) {
  if (!types2[type]) fail("missing task 2 type " + type);
});

specs.forEach(function (spec) {
  var question = context.TASK1.filter(function (item) { return item.id === spec.id; })[0];
  if (!question) fail("chart without question " + spec.id);
  var file = path.join(root, "images", spec.id + ".svg");
  if (!fs.existsSync(file)) fail("svg missing " + spec.id);
  (spec.expect || []).forEach(function (token) {
    if (!hasToken(question.bandHigh, token)) fail(question.id + " high sample missing “" + token + "”");
  });
});

var tooShort = scorer.score(questions[0], "This is too short to mark properly.");
if (!tooShort.blocked) fail("short answer should be blocked");
var chinese = scorer.score(questions[0], "这是一段中文回答，没有英文。这是一段中文回答，没有英文。这是一段中文回答。");
if (!chinese.blocked) fail("Chinese answer should be blocked");

var offTopic = scorer.score(questions[12], Array(40).fill("I think this is good and people should do good things because good things are good.").join(" "));
if (!offTopic.band || offTopic.band > 5.5) fail("off topic score too high: " + offTopic.band);

if (failures.length) {
  console.error("\nFAILURES");
  failures.forEach(function (message) { console.error(" - " + message); });
  process.exit(1);
}
console.log("\nAll self-checks passed. Task 1:", context.TASK1.length, "Task 2:", context.TASK2.length);
