CREATE TABLE link_suggestions (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  source_kind text NOT NULL,
  source_id integer NOT NULL,
  source_path text NOT NULL,
  target_path text NOT NULL,
  anchor text NOT NULL,
  score integer NOT NULL,
  reasons text NOT NULL,
  context text NOT NULL,
  status text NOT NULL DEFAULT 'suggested',
  created_at integer NOT NULL,
  updated_at integer NOT NULL,
  decided_by text
);
CREATE UNIQUE INDEX link_suggestions_pair ON link_suggestions (source_path, target_path);
