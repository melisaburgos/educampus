CREATE TABLE invitaciones_activacion (
    id SERIAL PRIMARY KEY,
    token_hash TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,

    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    alumno_id INTEGER REFERENCES alumnos(id) ON DELETE CASCADE,
    profesor_id INTEGER REFERENCES profesores(id) ON DELETE CASCADE,

    creada_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expira_en TIMESTAMPTZ NOT NULL,
    utilizada_en TIMESTAMPTZ,
    revocada_en TIMESTAMPTZ,

    CHECK (
        (alumno_id IS NOT NULL AND profesor_id IS NULL)
        OR
        (profesor_id IS NOT NULL AND alumno_id IS NULL)
    )
);