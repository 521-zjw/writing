#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var specs = require("./chart-specs");

var OUT = path.join(__dirname, "..", "images");
var FONT = "Arial, Helvetica, sans-serif";

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function doc(width, height, title, body) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + " " + height + '" role="img">',
    "<title>" + esc(title) + "</title>",
    '<rect width="100%" height="100%" fill="#ffffff"/>',
    '<g font-family="' + FONT + '" fill="#1f2937">',
    body,
    "</g>",
    "</svg>",
    ""
  ].join("\n");
}

function titleText(text, y, width) {
  return '<text x="' + width / 2 + '" y="' + y + '" text-anchor="middle" font-size="16" font-weight="700">' + esc(text) + "</text>";
}

function marker() {
  return [
    "<defs>",
    '<marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">',
    '<path d="M0,0 L8,4 L0,8 Z" fill="#334155"/>',
    "</marker>",
    "</defs>"
  ].join("");
}

function sum(values) {
  return values.reduce(function (total, value) { return total + value; }, 0);
}

function assertSum(spec, values) {
  if (!spec.checkSum) return;
  var total = sum(values);
  if (Math.round(total) !== spec.checkSum) {
    throw new Error(spec.id + " sums to " + total + ", expected " + spec.checkSum);
  }
}

function renderLine(spec) {
  var width = 720;
  var height = 440;
  var left = 72;
  var right = 28;
  var top = 58;
  var bottom = 96;
  var plotW = width - left - right;
  var plotH = height - top - bottom;
  var count = spec.xLabels.length;

  spec.series.forEach(function (series) {
    if (series.values.length !== count) throw new Error(spec.id + " series length");
    series.values.forEach(function (value) {
      if (value < 0 || value > spec.yMax) throw new Error(spec.id + " value out of range " + value);
    });
  });

  function xAt(index) {
    if (count === 1) return left + plotW / 2;
    return left + (index * plotW) / (count - 1);
  }
  function yAt(value) {
    return top + plotH - (value / spec.yMax) * plotH;
  }

  var parts = [titleText(spec.title, 28, width)];
  parts.push('<rect x="' + left + '" y="' + top + '" width="' + plotW + '" height="' + plotH + '" fill="#f8fafc" stroke="#e2e8f0"/>');

  for (var tick = 0; tick <= spec.yMax; tick += spec.yStep) {
    var y = yAt(tick);
    parts.push('<line x1="' + left + '" y1="' + y + '" x2="' + (left + plotW) + '" y2="' + y + '" stroke="#e2e8f0"/>');
    parts.push('<text x="' + (left - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#475569">' + tick + "</text>");
  }

  spec.xLabels.forEach(function (label, index) {
    parts.push('<text x="' + xAt(index) + '" y="' + (top + plotH + 22) + '" text-anchor="middle" font-size="13">' + esc(label) + "</text>");
  });

  parts.push('<text transform="rotate(-90 18 ' + (top + plotH / 2) + ')" x="18" y="' + (top + plotH / 2) + '" text-anchor="middle" font-size="12" fill="#475569">' + esc(spec.yLabel) + "</text>");

  spec.series.forEach(function (series) {
    var points = series.values.map(function (value, index) {
      return xAt(index) + "," + yAt(value);
    }).join(" ");
    parts.push('<polyline fill="none" stroke="' + series.color + '" stroke-width="2.5" points="' + points + '"/>');
    series.values.forEach(function (value, index) {
      parts.push('<circle cx="' + xAt(index) + '" cy="' + yAt(value) + '" r="4" fill="#ffffff" stroke="' + series.color + '" stroke-width="2.5"/>');
    });
  });

  var legendW = spec.series.length * 150;
  var legendX = (width - legendW) / 2;
  spec.series.forEach(function (series, index) {
    var x = legendX + index * 150;
    var y = height - 36;
    parts.push('<line x1="' + x + '" y1="' + y + '" x2="' + (x + 22) + '" y2="' + y + '" stroke="' + series.color + '" stroke-width="3"/>');
    parts.push('<circle cx="' + (x + 11) + '" cy="' + y + '" r="3.5" fill="#ffffff" stroke="' + series.color + '" stroke-width="2"/>');
    parts.push('<text x="' + (x + 28) + '" y="' + (y + 4) + '" font-size="13">' + esc(series.name) + "</text>");
  });

  return doc(width, height, spec.title, parts.join("\n"));
}

function renderBar(spec) {
  var width = 740;
  var height = 460;
  var left = 72;
  var right = 24;
  var top = 58;
  var bottom = 110;
  var plotW = width - left - right;
  var plotH = height - top - bottom;
  var groups = spec.xLabels.length;
  var seriesCount = spec.series.length;

  if (spec.checkSum) {
    for (var groupIndex = 0; groupIndex < groups; groupIndex += 1) {
      var groupTotal = 0;
      spec.series.forEach(function (series) { groupTotal += series.values[groupIndex]; });
      if (Math.round(groupTotal) !== spec.checkSum) {
        throw new Error(spec.id + " group " + groupIndex + " sums to " + groupTotal);
      }
    }
  }
  spec.series.forEach(function (series) {
    if (series.values.length !== groups) throw new Error(spec.id + " bar length");
    series.values.forEach(function (value) {
      if (value < 0 || value > spec.yMax) throw new Error(spec.id + " bar out of range " + value);
    });
  });

  function yAt(value) {
    return top + plotH - (value / spec.yMax) * plotH;
  }

  var parts = [titleText(spec.title, 28, width)];
  parts.push('<rect x="' + left + '" y="' + top + '" width="' + plotW + '" height="' + plotH + '" fill="#f8fafc"/>');

  for (var tick = 0; tick <= spec.yMax; tick += spec.yStep) {
    var y = yAt(tick);
    parts.push('<line x1="' + left + '" y1="' + y + '" x2="' + (left + plotW) + '" y2="' + y + '" stroke="#e2e8f0"/>');
    parts.push('<text x="' + (left - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#475569">' + tick + "</text>");
  }
  parts.push('<line x1="' + left + '" y1="' + top + '" x2="' + left + '" y2="' + (top + plotH) + '" stroke="#94a3b8"/>');
  parts.push('<line x1="' + left + '" y1="' + (top + plotH) + '" x2="' + (left + plotW) + '" y2="' + (top + plotH) + '" stroke="#94a3b8"/>');
  parts.push('<text transform="rotate(-90 18 ' + (top + plotH / 2) + ')" x="18" y="' + (top + plotH / 2) + '" text-anchor="middle" font-size="12" fill="#475569">' + esc(spec.yLabel) + "</text>");

  var groupW = plotW / groups;
  var gap = 10;
  var barW = Math.min(36, (groupW - gap * 2) / seriesCount - 4);

  spec.xLabels.forEach(function (label, groupIndex) {
    var groupX = left + groupIndex * groupW;
    var barsWidth = seriesCount * barW + (seriesCount - 1) * 4;
    var start = groupX + (groupW - barsWidth) / 2;
    spec.series.forEach(function (series, seriesIndex) {
      var value = series.values[groupIndex];
      var x = start + seriesIndex * (barW + 4);
      var y = yAt(value);
      var h = top + plotH - y;
      parts.push('<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h + '" fill="' + series.color + '" rx="2"/>');
      if (h > 14 || value >= spec.yMax * 0.12) {
        parts.push('<text x="' + (x + barW / 2) + '" y="' + (y - 4) + '" text-anchor="middle" font-size="11" fill="#334155">' + value + "</text>");
      }
    });
    parts.push('<text x="' + (groupX + groupW / 2) + '" y="' + (top + plotH + 22) + '" text-anchor="middle" font-size="13">' + esc(label) + "</text>");
  });

  var legendY = height - 34;
  var itemW = Math.min(140, (width - 40) / seriesCount);
  var legendX = (width - itemW * seriesCount) / 2;
  spec.series.forEach(function (series, index) {
    var x = legendX + index * itemW;
    parts.push('<rect x="' + x + '" y="' + (legendY - 10) + '" width="14" height="14" fill="' + series.color + '"/>');
    parts.push('<text x="' + (x + 18) + '" y="' + (legendY + 2) + '" font-size="12">' + esc(series.name) + "</text>");
  });

  return doc(width, height, spec.title, parts.join("\n"));
}

function piePath(cx, cy, radius, start, end) {
  var x1 = cx + radius * Math.cos(start);
  var y1 = cy + radius * Math.sin(start);
  var x2 = cx + radius * Math.cos(end);
  var y2 = cy + radius * Math.sin(end);
  var large = end - start > Math.PI ? 1 : 0;
  return "M " + cx + " " + cy + " L " + x1 + " " + y1 + " A " + radius + " " + radius + " 0 " + large + " 1 " + x2 + " " + y2 + " Z";
}

function renderPie(spec) {
  var width = 780;
  var height = 520;
  var parts = [titleText(spec.title, 28, width)];
  spec.pies.forEach(function (pie) {
    assertSum(spec, pie.slices.map(function (slice) { return slice.value; }));
  });

  spec.pies.forEach(function (pie, pieIndex) {
    var cx = 168 + pieIndex * 400;
    var cy = 176;
    var radius = 102;
    var angle = -Math.PI / 2;
    parts.push('<text x="' + cx + '" y="58" text-anchor="middle" font-size="16" font-weight="700">' + esc(pie.title) + "</text>");
    pie.slices.forEach(function (slice) {
      var theta = (slice.value / 100) * Math.PI * 2;
      var end = angle + theta;
      parts.push('<path d="' + piePath(cx, cy, radius, angle, end) + '" fill="' + slice.color + '" stroke="#ffffff" stroke-width="2"/>');
      if (slice.value >= 12) {
        var mid = angle + theta / 2;
        var lx = cx + radius * 0.62 * Math.cos(mid);
        var ly = cy + radius * 0.62 * Math.sin(mid);
        parts.push('<text x="' + lx + '" y="' + (ly + 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + slice.value + "%</text>");
      }
      angle = end;
    });
    pie.slices.forEach(function (slice, index) {
      var y = 318 + index * 28;
      var x = cx - 70;
      parts.push('<rect x="' + x + '" y="' + y + '" width="14" height="14" fill="' + slice.color + '"/>');
      parts.push('<text x="' + (x + 22) + '" y="' + (y + 12) + '" font-size="14">' + esc(slice.name) + "  " + slice.value + "%</text>");
    });
  });
  parts.push('<text x="' + (width / 2) + '" y="508" text-anchor="middle" font-size="12" fill="#64748b">Figures are percentages of the total.</text>');
  return doc(width, height, spec.title, parts.join("\n"));
}

function renderTable(spec) {
  var cols = spec.columns.length;
  var width = 720;
  var rowH = 48;
  var top = 64;
  var height = top + rowH * (spec.rows.length + 1) + 36;
  var tableW = 660;
  var x0 = (width - tableW) / 2;
  var colW = tableW / cols;
  var parts = [titleText(spec.title, 32, width)];

  spec.rows.forEach(function (row, rowIndex) {
    var y = top + (rowIndex + 1) * rowH;
    var fill = rowIndex % 2 === 0 ? "#ffffff" : "#f8fafc";
    parts.push('<rect x="' + x0 + '" y="' + y + '" width="' + tableW + '" height="' + rowH + '" fill="' + fill + '" stroke="#cbd5e1"/>');
    row.forEach(function (cell, colIndex) {
      var anchor = colIndex === 0 ? "start" : "middle";
      var x = colIndex === 0 ? x0 + 16 : x0 + colIndex * colW + colW / 2;
      parts.push('<text x="' + x + '" y="' + (y + 30) + '" text-anchor="' + anchor + '" font-size="15">' + esc(cell) + "</text>");
    });
  });

  parts.push('<rect x="' + x0 + '" y="' + top + '" width="' + tableW + '" height="' + rowH + '" fill="#16324f"/>');
  spec.columns.forEach(function (column, colIndex) {
    var anchor = colIndex === 0 ? "start" : "middle";
    var x = colIndex === 0 ? x0 + 16 : x0 + colIndex * colW + colW / 2;
    parts.push('<text x="' + x + '" y="' + (top + 30) + '" text-anchor="' + anchor + '" font-size="14" font-weight="700" fill="#ffffff">' + esc(column) + "</text>");
  });

  return doc(width, height, spec.title, parts.join("\n"));
}

function renderProcess(spec) {
  var width = 760;
  var boxW = 320;
  var boxH = 58;
  var boxX = 70;
  var gap = 34;
  var startY = 64;
  var height = startY + spec.steps.length * (boxH + gap) + 20;
  var parts = [marker(), titleText(spec.title, 30, width)];

  spec.steps.forEach(function (lines, index) {
    var y = startY + index * (boxH + gap);
    parts.push('<rect x="' + boxX + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#f8fafc" stroke="#1d4e89" stroke-width="1.75"/>');
    parts.push('<circle cx="' + (boxX + 22) + '" cy="' + (y + boxH / 2) + '" r="12" fill="#1d4e89"/>');
    parts.push('<text x="' + (boxX + 22) + '" y="' + (y + boxH / 2 + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + (index + 1) + "</text>");
    lines.forEach(function (line, lineIndex) {
      var ly = y + (lines.length === 1 ? 34 : 24 + lineIndex * 18);
      parts.push('<text x="' + (boxX + boxW / 2 + 10) + '" y="' + ly + '" text-anchor="middle" font-size="14">' + esc(line) + "</text>");
    });
    if (index < spec.steps.length - 1) {
      var y1 = y + boxH;
      var y2 = y + boxH + gap - 8;
      parts.push('<line x1="' + (boxX + boxW / 2) + '" y1="' + y1 + '" x2="' + (boxX + boxW / 2) + '" y2="' + y2 + '" stroke="#334155" stroke-width="1.6" marker-end="url(#arrow)"/>');
    }
  });

  if (spec.branch) {
    var host = startY + (spec.branch.after - 1) * (boxH + gap);
    var by = host + 4;
    var bx = boxX + boxW + 36;
    parts.push('<line x1="' + (boxX + boxW) + '" y1="' + (host + boxH / 2) + '" x2="' + (bx - 6) + '" y2="' + (host + boxH / 2) + '" stroke="#9a3412" stroke-width="1.6" marker-end="url(#arrow)"/>');
    parts.push('<rect x="' + bx + '" y="' + by + '" width="210" height="' + (boxH - 8) + '" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="1.5"/>');
    spec.branch.lines.forEach(function (line, lineIndex) {
      parts.push('<text x="' + (bx + 105) + '" y="' + (by + 22 + lineIndex * 18) + '" text-anchor="middle" font-size="13" fill="#9a3412">' + esc(line) + "</text>");
    });
  }

  return doc(width, height, spec.title, parts.join("\n"));
}

function compass(x, y) {
  return [
    '<polygon points="' + x + "," + (y - 18) + " " + (x - 7) + "," + (y + 10) + " " + x + "," + (y + 4) + " " + (x + 7) + "," + (y + 10) + '" fill="#111827"/>',
    '<text x="' + x + '" y="' + (y - 22) + '" text-anchor="middle" font-size="12" font-weight="700">N</text>'
  ].join("");
}

function zone(x, y, w, h, fill, lines, ink) {
  var parts = ['<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + fill + '" stroke="#334155" stroke-width="1"/>'];
  var lh = 15;
  var start = y + h / 2 - ((lines.length - 1) * lh) / 2 + 4;
  lines.forEach(function (line, index) {
    parts.push('<text x="' + (x + w / 2) + '" y="' + (start + index * lh) + '" text-anchor="middle" font-size="13" fill="' + (ink || "#111827") + '">' + esc(line) + "</text>");
  });
  return parts.join("");
}

function renderBrookham() {
  var width = 820;
  var height = 590;
  var parts = [titleText("The riverside village of Brookham", 26, width), compass(786, 46)];

  function panel(ox, year, present) {
    var x = function (n) { return ox + n; };
    parts.push('<text x="' + (ox + 185) + '" y="54" text-anchor="middle" font-size="16" font-weight="700">' + year + "</text>");
    parts.push('<rect x="' + ox + '" y="64" width="370" height="478" fill="#f8fafc" stroke="#94a3b8"/>');

    parts.push('<rect x="' + x(14) + '" y="78" width="342" height="42" fill="#38bdf8" stroke="#0369a1"/>');
    parts.push('<text x="' + x(86) + '" y="104" font-size="14" font-weight="700" fill="#0c4a6e">River Ash</text>');
    parts.push('<rect x="' + x(168) + '" y="74" width="30" height="50" fill="#f8fafc" stroke="#334155"/>');
    parts.push('<text x="' + x(183) + '" y="72" text-anchor="middle" font-size="11">Bridge</text>');

    if (present) {
      parts.push('<line x1="' + x(16) + '" y1="132" x2="' + x(354) + '" y2="132" stroke="#047857" stroke-width="2.4" stroke-dasharray="7 4"/>');
      parts.push('<text x="' + x(20) + '" y="148" font-size="12" fill="#047857">Cycle path</text>');
    }

    if (!present) {
      parts.push(zone(x(16), 156, 146, 52, "#fff7ed", ["Village shop"]));
      parts.push(zone(x(16), 216, 146, 78, "#fde68a", ["Housing"]));
      parts.push(zone(x(206), 156, 148, 138, "#166534", ["Woodland"], "#ffffff"));
      parts.push(zone(x(16), 328, 338, 196, "#ecfccb", []));
      parts.push('<text x="' + x(280) + '" y="430" text-anchor="middle" font-size="16" fill="#3f6212">Farmland</text>');
    } else {
      parts.push(zone(x(16), 160, 146, 52, "#ffedd5", ["Supermarket"]));
      parts.push(zone(x(16), 220, 146, 74, "#fdba74", ["New housing"]));
      parts.push(zone(x(206), 160, 148, 70, "#6ee7b7", ["Riverside park"]));
      parts.push(zone(x(230), 238, 124, 56, "#166534", ["Woodland"], "#ffffff"));
      parts.push(zone(x(16), 328, 146, 70, "#dbeafe", ["School"]));
      parts.push(zone(x(206), 328, 148, 70, "#fee2e2", ["Bus station"]));
      parts.push(zone(x(16), 406, 338, 118, "#ecfccb", []));
      parts.push('<text x="' + x(280) + '" y="470" text-anchor="middle" font-size="16" fill="#3f6212">Farmland</text>');
    }

    parts.push('<rect x="' + x(174) + '" y="120" width="16" height="404" fill="#e2e8f0" stroke="#64748b"/>');
    parts.push('<rect x="' + x(14) + '" y="304" width="342" height="16" fill="#e2e8f0" stroke="#64748b"/>');
    parts.push('<text x="' + x(20) + '" y="298" font-size="12" fill="#334155">Main Road</text>');
    parts.push('<text transform="rotate(-90 ' + x(158) + ' 360)" x="' + x(158) + '" y="360" text-anchor="middle" font-size="12" fill="#334155">High Street</text>');
  }

  panel(24, "2004", false);
  panel(426, "2024", true);
  parts.push('<text x="410" y="570" text-anchor="middle" font-size="12" fill="#64748b">Not to scale. Original practice map.</text>');
  return doc(width, height, "Brookham in 2004 and 2024", parts.join("\n"));
}

function renderMuseum() {
  var width = 860;
  var height = 560;
  var parts = [titleText("Holm Science Museum, ground floor", 26, width), compass(820, 48)];

  function shell(ox, year) {
    parts.push('<text x="' + (ox + 190) + '" y="56" text-anchor="middle" font-size="16" font-weight="700">' + year + "</text>");
    parts.push('<rect x="' + ox + '" y="70" width="380" height="430" fill="#ffffff" stroke="#94a3b8"/>');
  }

  shell(30, "2012");
  parts.push(zone(54, 94, 160, 120, "#ffedd5", ["Caf\u00e9"]));
  parts.push(zone(214, 94, 160, 120, "#f1f5f9", ["Toilets"]));
  parts.push(zone(54, 214, 160, 150, "#e0f2fe", ["Geology hall"]));
  parts.push(zone(214, 214, 160, 150, "#fef9c3", ["Temporary", "exhibition"]));
  parts.push(zone(54, 364, 320, 80, "#fef3c7", ["Ticket desk"]));
  parts.push('<rect x="174" y="444" width="72" height="18" fill="#ffffff" stroke="#111827"/>');
  parts.push('<text x="210" y="488" text-anchor="middle" font-size="12">Entrance</text>');

  shell(450, "2024");
  parts.push(zone(474, 94, 160, 130, "#d1fae5", ["Interactive", "lab"]));
  parts.push(zone(634, 94, 160, 170, "#ffedd5", ["Caf\u00e9"]));
  parts.push(zone(474, 224, 160, 140, "#e0f2fe", ["Geology hall"]));
  parts.push(zone(634, 264, 160, 100, "#fce7f3", ["Gift shop"]));
  parts.push(zone(474, 364, 100, 80, "#f1f5f9", ["Toilets"]));
  parts.push(zone(574, 364, 90, 80, "#ffffff", ["Entrance"]));
  parts.push(zone(664, 364, 130, 80, "#fef3c7", ["Ticket desk"]));

  parts.push('<text x="430" y="540" text-anchor="middle" font-size="12" fill="#64748b">Not to scale. Original practice plan.</text>');
  return doc(width, height, "Holm Science Museum ground floor in 2012 and 2024", parts.join("\n"));
}

function render(spec) {
  if (spec.kind === "line") return renderLine(spec);
  if (spec.kind === "bar") return renderBar(spec);
  if (spec.kind === "pie") return renderPie(spec);
  if (spec.kind === "table") return renderTable(spec);
  if (spec.kind === "process") return renderProcess(spec);
  if (spec.kind === "brookham") return renderBrookham();
  if (spec.kind === "museum") return renderMuseum();
  throw new Error("Unknown kind " + spec.kind);
}

fs.mkdirSync(OUT, { recursive: true });
specs.forEach(function (spec) {
  var svg = render(spec);
  var file = path.join(OUT, spec.id + ".svg");
  fs.writeFileSync(file, svg);
  console.log("wrote " + path.relative(path.join(__dirname, ".."), file) + " (" + svg.length + " bytes)");
});
