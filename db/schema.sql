-- ============================================================
-- Nutrición Studio — DB Schema
-- SQLite, gestionado por better-sqlite3
-- ============================================================

-- Ideas validadas (Fase 3, alimentado por Skill topic-research)
CREATE TABLE IF NOT EXISTS ideas (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  topic         TEXT NOT NULL,
  angle         TEXT NOT NULL,
  hook          TEXT,
  format_fit    TEXT,                  -- 'carrusel' | 'video-yt' | 'historia' | 'thumbnail'
  evidence_strength TEXT,              -- 'strong' | 'moderate' | 'weak' | 'conflicting'
  status        TEXT DEFAULT 'pending', -- 'pending' | 'in_production' | 'published' | 'discarded'
  notes         TEXT,
  created_at    TEXT DEFAULT (datetime('now')),
  updated_at    TEXT DEFAULT (datetime('now'))
);

-- Fuentes científicas (compartidas entre ideas, generaciones, guiones)
CREATE TABLE IF NOT EXISTS sources (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  citation      TEXT NOT NULL,         -- "Autor et al., 2023"
  title         TEXT,
  journal       TEXT,
  year          INTEGER,
  doi           TEXT,
  pmid          TEXT,
  url           TEXT,
  study_type    TEXT,                  -- 'systematic_review' | 'rct' | 'cohort' | etc
  evidence_level INTEGER,              -- 1-9 según jerarquía
  abstract      TEXT,
  notes         TEXT,
  created_at    TEXT DEFAULT (datetime('now'))
);

-- Relación N:N entre ideas y sus fuentes
CREATE TABLE IF NOT EXISTS idea_sources (
  idea_id     INTEGER NOT NULL,
  source_id   INTEGER NOT NULL,
  PRIMARY KEY (idea_id, source_id),
  FOREIGN KEY (idea_id) REFERENCES ideas(id) ON DELETE CASCADE,
  FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE CASCADE
);

-- Assets subidos por el usuario (fotos)
CREATE TABLE IF NOT EXISTS assets (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  filename      TEXT NOT NULL,
  original_name TEXT,
  path          TEXT NOT NULL,         -- relativo a /public/
  mime_type     TEXT,
  width         INTEGER,
  height        INTEGER,
  tags          TEXT,                  -- JSON array de tags
  created_at    TEXT DEFAULT (datetime('now'))
);

-- Generaciones (historial de piezas creadas)
CREATE TABLE IF NOT EXISTS generations (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  type          TEXT NOT NULL,         -- 'carousel' | 'thumbnail' | 'script' | 'story'
  idea_id       INTEGER,               -- opcional, si vino del banco
  skill_used    TEXT NOT NULL,         -- ej. 'carousel-ig'
  input_json    TEXT NOT NULL,         -- inputs del usuario
  output_json   TEXT NOT NULL,         -- JSON devuelto por Claude
  status        TEXT DEFAULT 'draft',  -- 'draft' | 'rendered' | 'exported' | 'published'
  notes         TEXT,
  created_at    TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (idea_id) REFERENCES ideas(id) ON DELETE SET NULL
);

-- Archivos PNG/JPG renderizados de cada generación
CREATE TABLE IF NOT EXISTS rendered_files (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  generation_id   INTEGER NOT NULL,
  file_path       TEXT NOT NULL,       -- relativo a /public/generated/
  slide_n         INTEGER,             -- para carruseles
  variant         TEXT,                -- para thumbnails (pregunta/negacion/promesa)
  width           INTEGER,
  height          INTEGER,
  created_at      TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (generation_id) REFERENCES generations(id) ON DELETE CASCADE
);

-- Índices útiles
CREATE INDEX IF NOT EXISTS idx_ideas_status ON ideas(status);
CREATE INDEX IF NOT EXISTS idx_generations_type ON generations(type);
CREATE INDEX IF NOT EXISTS idx_generations_created ON generations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sources_doi ON sources(doi);
