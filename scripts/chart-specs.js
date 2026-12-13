/**
 * Original practice figures. These are invented data for this site,
 * not reproductions of published exam charts.
 */
var CHART_SPECS = [
  {
    id: "t1-line-libraries",
    kind: "line",
    title: "Riverton: library visits and e-book loans",
    yLabel: "Number (thousands)",
    yMax: 100,
    yStep: 10,
    xLabels: ["2016", "2018", "2020", "2022", "2024"],
    series: [
      { name: "Library visits", color: "#1d4e89", values: [92, 84, 61, 70, 78] },
      { name: "E-book loans", color: "#c2410c", values: [18, 35, 74, 81, 88] }
    ],
    expect: ["92000", "84000", "61000", "70000", "78000", "18000", "35000", "74000", "81000", "88000"]
  },
  {
    id: "t1-line-commute",
    kind: "line",
    title: "Average commuting time in three cities",
    yLabel: "Minutes",
    yMax: 50,
    yStep: 5,
    xLabels: ["2005", "2010", "2015", "2020", "2025"],
    series: [
      { name: "Halebridge", color: "#1d4e89", values: [28, 31, 36, 42, 45] },
      { name: "Northfen", color: "#c2410c", values: [41, 40, 38, 35, 33] },
      { name: "Calderside", color: "#0f766e", values: [22, 24, 27, 26, 29] }
    ],
    expect: ["28", "45", "41", "33", "22", "29"]
  },
  {
    id: "t1-bar-hours",
    kind: "bar",
    title: "Weekly hours by age group in Westmere, 2024",
    yLabel: "Hours per week",
    yMax: 40,
    yStep: 5,
    xLabels: ["16–25", "26–40", "41–60", "61+"],
    series: [
      { name: "Paid work", color: "#1d4e89", values: [22, 38, 35, 8] },
      { name: "Exercise", color: "#0f766e", values: [4, 3, 4, 6] },
      { name: "Online video", color: "#c2410c", values: [14, 8, 7, 10] }
    ],
    expect: ["22", "38", "35", "8", "14", "6", "10"]
  },
  {
    id: "t1-bar-electricity",
    kind: "bar",
    title: "Electricity generation in two regions of Maren, 2023",
    yLabel: "Percentage of electricity",
    yMax: 50,
    yStep: 5,
    checkSum: 100,
    xLabels: ["Coastal Region", "Inland Region"],
    series: [
      { name: "Gas", color: "#475569", values: [28, 41] },
      { name: "Wind", color: "#1d4e89", values: [34, 11] },
      { name: "Solar", color: "#d97706", values: [18, 22] },
      { name: "Hydro", color: "#0f766e", values: [12, 19] },
      { name: "Other", color: "#a8a29e", values: [8, 7] }
    ],
    expect: ["28", "34", "41", "11", "22", "19"]
  },
  {
    id: "t1-pie-budget",
    kind: "pie",
    title: "How Port Linden spent its municipal budget",
    checkSum: 100,
    pies: [
      {
        title: "2010",
        slices: [
          { name: "Education", value: 32, color: "#1d4e89" },
          { name: "Health", value: 22, color: "#0f766e" },
          { name: "Transport", value: 18, color: "#c2410c" },
          { name: "Housing", value: 12, color: "#7c3aed" },
          { name: "Other", value: 16, color: "#a8a29e" }
        ]
      },
      {
        title: "2024",
        slices: [
          { name: "Education", value: 27, color: "#1d4e89" },
          { name: "Health", value: 29, color: "#0f766e" },
          { name: "Transport", value: 15, color: "#c2410c" },
          { name: "Housing", value: 18, color: "#7c3aed" },
          { name: "Other", value: 11, color: "#a8a29e" }
        ]
      }
    ],
    expect: ["32", "22", "27", "29", "18", "12"]
  },
  {
    id: "t1-pie-land",
    kind: "pie",
    title: "Land use on Greenacre Island",
    checkSum: 100,
    pies: [
      {
        title: "1995",
        slices: [
          { name: "Farmland", value: 55, color: "#65a30d" },
          { name: "Forest", value: 25, color: "#166534" },
          { name: "Housing", value: 8, color: "#d97706" },
          { name: "Industry", value: 5, color: "#475569" },
          { name: "Unused", value: 7, color: "#a8a29e" }
        ]
      },
      {
        title: "2025",
        slices: [
          { name: "Farmland", value: 30, color: "#65a30d" },
          { name: "Forest", value: 18, color: "#166534" },
          { name: "Housing", value: 28, color: "#d97706" },
          { name: "Industry", value: 14, color: "#475569" },
          { name: "Unused", value: 10, color: "#a8a29e" }
        ]
      }
    ],
    expect: ["55", "25", "30", "28", "18", "14"]
  },
  {
    id: "t1-table-classes",
    kind: "table",
    title: "Evening-class enrolments at Elwick Community College",
    columns: ["Evening class", "2019", "2025"],
    rows: [
      ["Cookery", "240", "310"],
      ["Basic coding", "90", "420"],
      ["Foreign languages", "380", "290"],
      ["Car maintenance", "150", "130"]
    ],
    expect: ["240", "310", "90", "420", "380", "290", "150", "130"]
  },
  {
    id: "t1-table-costs",
    kind: "table",
    title: "Average monthly costs in Elmsworth, 2025 (dollars)",
    columns: ["Occupation", "Rent", "Commuting", "Broadband"],
    rows: [
      ["Nurse", "980", "75", "32"],
      ["Software developer", "1,450", "40", "35"],
      ["Shop assistant", "820", "60", "28"],
      ["Primary teacher", "1,100", "55", "30"]
    ],
    expect: ["980", "1450", "820", "1100", "75", "40", "60", "55"]
  },
  {
    id: "t1-process-compost",
    kind: "process",
    title: "Turning cafeteria food waste into garden compost",
    steps: [
      ["Food scraps are collected", "from the cafeteria"],
      ["Plastic, metal and glass", "are removed"],
      ["Scraps are mixed with dry leaves", "and shredded paper"],
      ["The mixture is placed", "in aerated bins"],
      ["Bins are turned once a week", "for eight weeks"],
      ["The compost is sieved"],
      ["Finished compost is spread", "on the campus garden"]
    ],
    branch: { after: 2, lines: ["Removed items go", "to general waste"] },
    expect: ["eight weeks", "general waste", "sieved", "aerated"]
  },
  {
    id: "t1-process-rain",
    kind: "process",
    title: "Collecting school roof rainwater for the garden",
    steps: [
      ["Rain falls on", "the school roof"],
      ["Water runs into", "the gutters"],
      ["A leaf filter", "catches debris"],
      ["Filtered water enters", "a storage tank"],
      ["A pump sends water", "through pipes"],
      ["Drip lines irrigate", "the school garden"]
    ],
    branch: { after: 3, lines: ["Leaves and grit go", "to a waste bin"] },
    expect: ["leaf filter", "storage tank", "drip", "gutters"]
  },
  {
    id: "t1-map-brookham",
    kind: "brookham",
    title: "Brookham in 2004 and 2024",
    expect: ["River Ash", "supermarket", "bus station", "cycle path", "school", "woodland", "farmland"]
  },
  {
    id: "t1-map-museum",
    kind: "museum",
    title: "Holm Science Museum, ground floor",
    expect: ["ticket desk", "geology", "interactive", "gift shop", "caf\u00e9", "toilet"]
  }
];

if (typeof module !== "undefined") {
  module.exports = CHART_SPECS;
}
