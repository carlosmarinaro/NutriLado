const form = document.getElementById("form");
const btn = document.getElementById("btn");
const resultado = document.getElementById("resultado");
const output = document.getElementById("output");
const errSection = document.getElementById("error");
const errMsg = document.getElementById("err-msg");
const copyBtn = document.getElementById("copy");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  resultado.hidden = true;
  errSection.hidden = true;
  btn.disabled = true;
  btn.textContent = "Generando…";

  const data = new FormData(form);
  const payload = { tema: data.get("tema"), tipo: data.get("tipo") };

  try {
    const r = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await r.json();
    if (!r.ok) throw new Error(json.error || `HTTP ${r.status}`);
    output.textContent = json.text;
    resultado.hidden = false;
  } catch (err) {
    errMsg.textContent = err.message;
    errSection.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = "Generar";
  }
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(output.textContent);
  copyBtn.textContent = "Copiado";
  setTimeout(() => (copyBtn.textContent = "Copiar"), 1500);
});
