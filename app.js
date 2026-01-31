// ============ Utilidades de conjuntos ============
function parseSet(input) {
    // Convierte "1, 2,3, 3" => ["1","2","3"] sin repetidos
    const arr = input
        .split(",")
        .map(x => x.trim())
        .filter(x => x.length > 0);

    return [...new Set(arr)];
}

function union(A, B) {
    return [...new Set([...A, ...B])];
}

function intersect(A, B) {
    return A.filter(x => B.includes(x));
}

function diff(A, B) {
    return A.filter(x => !B.includes(x));
}

function symDiff(A, B) {
    return [...new Set([...diff(A, B), ...diff(B, A)])];
}

function complement(A, U) {
    // Complemento de A respecto al conjunto universal U
    // A' = U - A (elementos en U que no están en A)
    return U.filter(x => !A.includes(x));
}

function formatSet(arr) {
    return `{ ${arr.join(", ")} }`;
}

// ============ Render de MATLAB (texto) ============
function matlabCodeFor(op, A, B) {
    const A_mat = A.map(x => isFinite(Number(x)) ? Number(x) : `'${x}'`).join(" ");
    const B_mat = B.map(x => isFinite(Number(x)) ? Number(x) : `'${x}'`).join(" ");

    // Nota: si usas strings en MATLAB, normalmente sería con arrays/celdas,
    // pero para el proyecto es suficiente mostrar el concepto con números.
    const header = `A = [${A_mat}];\nB = [${B_mat}];\n`;

    switch (op) {
        case "union":
            return header + `U = union(A,B)\n% U = A ∪ B`;
        case "intersect":
            return header + `I = intersect(A,B)\n% I = A ∩ B`;
        case "diffAB":
            return header + `D = setdiff(A,B)\n% D = A - B`;
        case "diffBA":
            return header + `D = setdiff(B,A)\n% D = B - A`;
        case "symDiff":
            return header + `SD = union(setdiff(A,B), setdiff(B,A))\n% SD = A △ B (Diferencia Simétrica)`;
        case "complementA":
            const A_complement = A.map(x => isFinite(Number(x)) ? Number(x) : `'${x}'`).join(" ");
            return header + `Ac = setdiff(U,A)\n% Ac = A' (Complemento de A respecto a U)`;
        default:
            return "—";
    }
}

// ============ Interacción de operaciones ============
const setAEl = document.getElementById("setA");
const setBEl = document.getElementById("setB");
const resultEl = document.getElementById("result");
const matlabEl = document.getElementById("matlabCode");

document.querySelectorAll("button[data-op]").forEach(btn => {
    btn.addEventListener("click", () => {
        const A = parseSet(setAEl.value);
        const B = parseSet(setBEl.value);

        const op = btn.dataset.op;
        let res = [];

        if (op === "union") res = union(A, B);
        if (op === "intersect") res = intersect(A, B);
        if (op === "diffAB") res = diff(A, B);
        if (op === "diffBA") res = diff(B, A);
        if (op === "symDiff") res = symDiff(A, B);
        if (op === "complementA") {
            // El conjunto universal U es la unión de A y B
            const U = union(A, B);
            res = complement(A, U);
        }

        resultEl.textContent = formatSet(res);
        matlabEl.textContent = matlabCodeFor(op, A, B);
    });
});

// ============ QUIZ (10 preguntas) ============
const quizData = [
    {
        q: "¿Qué describe mejor a un conjunto?",
        options: [
            "Una lista ordenada con repetición",
            "Una colección de elementos sin repetición (el orden no importa)",
            "Una tabla de valores",
            "Un número con decimales"
        ],
        correct: 1,
        why: "Un conjunto es una colección de elementos donde el orden no importa y no se repiten."
    },
    {
        q: "Si A = {1,2,3} y B = {3,4}, entonces A ∪ B es:",
        options: ["{1,2,3,4}", "{3}", "{1,2}", "{1,2,3}"],
        correct: 0,
        why: "La unión reúne todos los elementos de A y B sin repetir."
    },
    {
        q: "Si A = {1,2,3} y B = {3,4}, entonces A ∩ B es:",
        options: ["{1,2,4}", "{3}", "{1,2,3,4}", "∅"],
        correct: 1,
        why: "La intersección contiene solo los elementos comunes: 3."
    },
    {
        q: "Si A = {1,2,3} y B = {3,4}, entonces A − B es:",
        options: ["{4}", "{1,2}", "{3}", "{1,2,3,4}"],
        correct: 1,
        why: "A − B son los elementos que están en A y no están en B."
    },
    {
        q: "¿Cuál es el resultado de intersect([1 2 3],[2 3 5]) en MATLAB?",
        options: ["[1 5]", "[2 3]", "[1 2 3 5]", "[]"],
        correct: 1,
        why: "intersect devuelve los elementos comunes: 2 y 3."
    },
    {
        q: "¿Qué hace union(A,B) en MATLAB?",
        options: [
            "Devuelve elementos comunes",
            "Devuelve todos los elementos sin repetir",
            "Elimina todos los elementos de A",
            "Ordena B de mayor a menor"
        ],
        correct: 1,
        why: "union une ambos conjuntos sin repetir elementos."
    },
    {
        q: "El conjunto vacío se representa como:",
        options: ["{ } o ∅", "{0}", "[] siempre", "{null}"],
        correct: 0,
        why: "El conjunto vacío es ∅ o { } (no tiene elementos)."
    },
    {
        q: "Si A ⊆ B significa:",
        options: [
            "A es igual a B",
            "A es subconjunto de B",
            "A y B no tienen elementos comunes",
            "B es subconjunto de A"
        ],
        correct: 1,
        why: "A ⊆ B significa que todo elemento de A también está en B."
    },
    {
        q: "En conjuntos, el orden de los elementos:",
        options: [
            "Siempre cambia el significado",
            "No afecta al conjunto",
            "Solo importa si son números",
            "Depende del símbolo ∪"
        ],
        correct: 1,
        why: "En conjuntos el orden no importa: {1,2} = {2,1}."
    },
    {
        q: "setdiff(A,B) en MATLAB devuelve:",
        options: [
            "A ∩ B",
            "A ∪ B",
            "A − B",
            "B − A siempre"
        ],
        correct: 2,
        why: "setdiff(A,B) devuelve los elementos de A que no están en B."
    },
];

const quizForm = document.getElementById("quizForm");
const summaryEl = document.getElementById("quizSummary");
const btnReview = document.getElementById("btnReview");
const btnReset = document.getElementById("btnReset");
const btnsContainer = document.getElementById("quizButtons");
const quizContainer = document.getElementById("quizContainer");
const quizTitle = document.getElementById("quizTitle"); 
const quizIntro = document.getElementById("quizIntro"); 
const quizSection = document.getElementById("quizSection");

// Array para mantener las preguntas en orden aleatorio
let shuffledQuizData = [];

// Función para barajar un array (Fisher-Yates shuffle)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function renderQuiz() {
    quizForm.innerHTML = "";
    shuffledQuizData.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = "q";
        div.innerHTML = `
      <h4>${item.q}
        <span class="matlabBadge" data-badge="matlab">
          MATLAB
          <span class="bubble">
            En esta pregunta se relaciona teoría con funciones MATLAB (union/intersect/setdiff).
          </span>
        </span>
      </h4>
      <div class="opts">
        ${item.options.map((opt, i) => `
          <label class="opt">
            <input type="radio" name="q${idx}" value="${i}">
            <span>${opt}</span>
          </label>
        `).join("")}
      </div>
      <div class="feedback hidden" id="fb${idx}"></div>
    `;
        quizForm.appendChild(div);
    });
}

function reviewQuiz() {
    let score = 0;

    shuffledQuizData.forEach((item, idx) => {
        const chosen = quizForm.querySelector(`input[name="q${idx}"]:checked`);
        const fb = document.getElementById(`fb${idx}`);
        fb.classList.remove("hidden", "good", "bad");

        if (!chosen) {
            fb.classList.add("bad");
            fb.textContent = `No respondiste esta pregunta. Correcta: "${item.options[item.correct]}". ${item.why}`;
            return;
        }

        const val = Number(chosen.value);
        if (val === item.correct) {
            score++;
            fb.classList.add("good");
            fb.textContent = `✅ Correcto. ${item.why}`;
        } else {
            fb.classList.add("bad");
            fb.textContent = `❌ Incorrecto. Correcta: "${item.options[item.correct]}". ${item.why}`;
        }
    });

    summaryEl.classList.remove("hidden");
    summaryEl.innerHTML = `
    <h3>Resultado final</h3>
    <p><b>Puntaje:</b> ${score} / ${quizData.length}</p>
    <p>${score === 10 ? "¡Perfecto!" : "Revisa el feedback en rojo para mejorar."}</p>
  `;

    // baja al resumen
    summaryEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetQuiz() {
    // Barajar las preguntas nuevamente
    shuffledQuizData = shuffleArray(quizData);
    
    quizForm.reset();
    shuffledQuizData.forEach((_, idx) => {
        const fb = document.getElementById(`fb${idx}`);
        if (fb) {
            fb.classList.add("hidden");
            fb.classList.remove("good", "bad");
            fb.textContent = "";
        }
    });
    summaryEl.classList.add("hidden");
    summaryEl.innerHTML = "";
    
    // Re-renderizar el quiz con las preguntas barajadas
    renderQuiz();
}

// Inicializar el quiz barajando las preguntas en el primer cargue
shuffledQuizData = shuffleArray(quizData);
renderQuiz();
btnReview.addEventListener("click", reviewQuiz);
btnReset.addEventListener("click", resetQuiz);