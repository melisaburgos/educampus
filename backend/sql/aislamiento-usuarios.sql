-- EduCampus: migración de los registros a espacios privados por cuenta.
-- Válida también si ya se ejecutó el primer ALTER TABLE con usuario_id.
-- Si existen datos sin propietario, se asignan a la cuenta original indicada.
-- Cambia ese correo solo si utilizas una base con otra cuenta propietaria.
-- Ejecutar como un bloque en el SQL Editor de Neon antes de iniciar la nueva API.
DO $$
DECLARE
    propietario INTEGER;
    tabla TEXT;
    columna TEXT;
    faltan_propietarios BOOLEAN;
    restriccion RECORD;
    indice RECORD;
    relacion RECORD;
BEGIN
    SELECT id INTO propietario
    FROM public.usuarios
    WHERE email = 'admin@educampus.example';

    FOREACH tabla IN ARRAY ARRAY[
        'alumnos', 'profesores', 'asignaturas', 'matriculas', 'eventos_calendario'
    ]
    LOOP
        EXECUTE format(
            'ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS usuario_id INTEGER',
            tabla
        );

        EXECUTE format(
            'SELECT EXISTS (SELECT 1 FROM public.%I WHERE usuario_id IS NULL)',
            tabla
        ) INTO faltan_propietarios;

        IF faltan_propietarios THEN
            IF propietario IS NULL THEN
                RAISE EXCEPTION 'No existe la cuenta propietaria indicada. Revisa el correo antes de continuar.';
            END IF;
            EXECUTE format(
                'UPDATE public.%I SET usuario_id = $1 WHERE usuario_id IS NULL',
                tabla
            ) USING propietario;
        END IF;

        EXECUTE format(
            'ALTER TABLE public.%I ALTER COLUMN usuario_id SET NOT NULL',
            tabla
        );

        IF NOT EXISTS (
            SELECT 1 FROM pg_constraint
            WHERE conrelid = format('public.%I', tabla)::regclass
              AND conname = tabla || '_usuario_id_fkey'
        ) THEN
            EXECUTE format(
                'ALTER TABLE public.%I ADD CONSTRAINT %I
                 FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id)',
                tabla, tabla || '_usuario_id_fkey'
            );
        END IF;

        EXECUTE format(
            'CREATE INDEX IF NOT EXISTS %I ON public.%I (usuario_id)',
            tabla || '_usuario_id_idx', tabla
        );
    END LOOP;

    -- Un correo de profesor o un código de asignatura puede repetirse en
    -- espacios distintos, pero no dentro de una misma cuenta.
    FOR tabla, columna IN
        SELECT * FROM (VALUES ('profesores', 'email'), ('asignaturas', 'codigo')) AS campos(t, c)
    LOOP
        EXECUTE format(
            'CREATE UNIQUE INDEX IF NOT EXISTS %I ON public.%I (usuario_id, %I)',
            tabla || '_usuario_' || columna || '_uidx', tabla, columna
        );

        -- Retirar únicamente las restricciones UNIQUE globales de esa columna.
        FOR restriccion IN
            SELECT c.conname
            FROM pg_constraint c
            JOIN pg_attribute a ON a.attrelid = c.conrelid
                AND a.attname = columna
            WHERE c.conrelid = format('public.%I', tabla)::regclass
              AND c.contype = 'u'
              AND c.conkey = ARRAY[a.attnum]::smallint[]
        LOOP
            EXECUTE format(
                'ALTER TABLE public.%I DROP CONSTRAINT %I',
                tabla, restriccion.conname
            );
        END LOOP;

        -- Si la unicidad se creó como índice simple, retirarlo también.
        FOR indice IN
            SELECT i.indexrelid::regclass AS nombre
            FROM pg_index i
            JOIN pg_attribute a ON a.attrelid = i.indrelid
                AND a.attname = columna
            WHERE i.indrelid = format('public.%I', tabla)::regclass
              AND i.indisunique AND NOT i.indisprimary
              AND i.indnkeyatts = 1 AND i.indnatts = 1
              AND i.indkey[0] = a.attnum
              AND i.indexprs IS NULL AND i.indpred IS NULL
              AND NOT EXISTS (
                  SELECT 1 FROM pg_constraint c WHERE c.conindid = i.indexrelid
              )
        LOOP
            EXECUTE format('DROP INDEX %s', indice.nombre);
        END LOOP;
    END LOOP;

    -- Las relaciones académicas deben pertenecer a la misma cuenta.
    FOREACH tabla IN ARRAY ARRAY['alumnos', 'profesores', 'asignaturas']
    LOOP
        EXECUTE format(
            'CREATE UNIQUE INDEX IF NOT EXISTS %I ON public.%I (usuario_id, id)',
            tabla || '_usuario_registro_uidx', tabla
        );
    END LOOP;

    FOR relacion IN
        SELECT * FROM (VALUES
            ('asignaturas', 'profesor_id', 'profesores', 'asignaturas_profesor_usuario_fk'),
            ('matriculas', 'alumno_id', 'alumnos', 'matriculas_alumno_usuario_fk'),
            ('matriculas', 'asignatura_id', 'asignaturas', 'matriculas_asignatura_usuario_fk')
        ) AS referencias(origen, campo, destino, nombre)
    LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_constraint
            WHERE conrelid = format('public.%I', relacion.origen)::regclass
              AND conname = relacion.nombre
        ) THEN
            EXECUTE format(
                'ALTER TABLE public.%I ADD CONSTRAINT %I
                 FOREIGN KEY (usuario_id, %I) REFERENCES public.%I (usuario_id, id)
                 DEFERRABLE INITIALLY DEFERRED',
                relacion.origen, relacion.nombre, relacion.campo, relacion.destino
            );
        END IF;
    END LOOP;
END $$;
