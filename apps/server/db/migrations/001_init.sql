-- Initial schema. The migration runner wraps each file in a transaction.
CREATE TYPE document_annotation_type AS ENUM ('question', 'explanation', 'correction', 'drawing');

CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE
);

CREATE TABLE documents (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  purpose text,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE document_nodes (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  content text NOT NULL,
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  version integer NOT NULL DEFAULT 1
);

CREATE TYPE document_node_job_status AS ENUM ('pending', 'running', 'done', 'failed', 'superseded');

CREATE TABLE document_node_jobs (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  status document_node_job_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  node_version integer NOT NULL,
  node_id integer NOT NULL REFERENCES document_nodes(id) ON DELETE CASCADE,
  UNIQUE(node_id, node_version)
);

CREATE TABLE document_annotations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  content text NOT NULL,
  type document_annotation_type NOT NULL,
  node_id integer NOT NULL REFERENCES document_nodes(id) ON DELETE CASCADE,
  node_version integer NOT NULL
);
