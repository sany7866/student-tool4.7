// =====================
// LOAD MATH TOOL UI
// =====================
function loadMathTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Basic Math Solver 🧮</h3>

    <p class="info-text">
      Examples:<br>
      2 + 3<br>
      10 - 4<br>
      5 * 6<br>
      20 / 5<br>
      2^3<br>
      sqrt(16)
    </p>

    <input type="text" id="mathInput" placeholder="Enter math expression">

    <button onclick="solveMath()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// MAIN SOLVER
// =====================
function solveMath() {
  let input = document.getElementById("mathInput").value.trim();

  if (!input) {
    alert("Enter a math problem!");
    return;
  }

  let steps = [];
  let result;

  try {
    steps.push(`Given: ${input}`);

    // Replace symbols
    let expression = input
      .replace(/\^/g, "**")
      .replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)");

    steps.push(`Step 1: Convert to JavaScript format`);
    steps.push(expression);

    // Calculate
    result = eval(expression);

    steps.push(`Step 2: Calculate result`);
    steps.push(`Answer = ${result}`);

  } catch (error) {
    result = "Invalid expression ❌";
    steps.push("Error in calculation");
  }

  // =====================
  // OUTPUT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(step => `<p>${step}</p>`).join("");

  recordUsage("math");
}