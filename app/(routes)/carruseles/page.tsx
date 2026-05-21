"use client";

import { useState } from "react";

export default function CarruselesPage() {
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [renderedUrls, setRenderedUrls] = useState<string[]>([]);

  async function generate() {
    setLoading(true);
    setRenderedUrls([]);
    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skill: "carousel-ig",
          type: "carousel",
          userInput: `Tema: ${topic}\n\nContexto/notas adicionales: ${context}`,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function renderAll() {
    if (!result?.output?.slides) return;
    setLoading(true);
    const urls: string[] = [];
    const total = result.output.total_slides;
    const genId = result.generationId;

    for (const slide of result.output.slides) {
      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skill: "carousel-ig",
          template: slide.template,
          width: 1080,
          height: 1350,
          data: {
            ...slide.data,
            slide_n: String(slide.n).padStart(2, "0"),
            total_slides: total,
          },
          outputPath: `carousel/${genId}/slide-${String(slide.n).padStart(2, "0")}.png`,
          scale: 2,
        }),
      });
      const data = await res.json();
      if (data.url) urls.push(data.url);
    }
    setRenderedUrls(urls);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-bold">Carruseles Instagram</h1>

      <div className="space-y-3 p-6 border border-black/10 rounded-lg">
        <label className="block">
          <span className="text-sm font-semibold">Tema</span>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-black/20 rounded"
            placeholder="Ej: Ayuno intermitente en mujeres perimenopáusicas"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Contexto / ángulo / estudios clave</span>
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={5}
            className="mt-1 w-full px-3 py-2 border border-black/20 rounded"
            placeholder="¿Qué ángulo querés? ¿Algún estudio específico que quieras incluir? ¿Audiencia particular?"
          />
        </label>
        <button
          onClick={generate}
          disabled={loading || !topic}
          className="px-4 py-2 bg-brand-primary text-brand-bgLight rounded disabled:opacity-50"
        >
          {loading ? "Generando..." : "Generar carrusel"}
        </button>
      </div>

      {result?.output && (
        <div className="space-y-4">
          <div className="p-4 border border-black/10 rounded-lg">
            <h2 className="font-semibold mb-2">Estructura generada</h2>
            <pre className="text-xs bg-black/5 p-3 rounded overflow-auto max-h-96">
              {JSON.stringify(result.output, null, 2)}
            </pre>
            <button
              onClick={renderAll}
              disabled={loading}
              className="mt-3 px-4 py-2 bg-brand-accent text-brand-primary rounded disabled:opacity-50"
            >
              {loading ? "Renderizando..." : "Renderizar slides"}
            </button>
          </div>

          {renderedUrls.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {renderedUrls.map((url, i) => (
                <div key={url} className="border border-black/10 rounded overflow-hidden">
                  <img src={url} alt={`slide ${i + 1}`} className="w-full" />
                  <a
                    href={url}
                    download
                    className="block text-center py-2 text-sm bg-brand-primary text-brand-bgLight"
                  >
                    Descargar
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
