-- Ejecutar primero en la rama Neon de pruebas de EduCampus.
-- Compatible con registros previos y repetible sin sobrescribir correos guardados.
BEGIN;
ALTER TABLE public.alumnos ADD COLUMN IF NOT EXISTS email TEXT;

UPDATE public.alumnos AS a
SET email = LOWER(BTRIM(u.email))
FROM public.usuarios AS u
WHERE a.cuenta_id = u.id
  AND u.rol = 'alumno'
  AND a.email IS NULL
  AND u.email IS NOT NULL
  AND BTRIM(u.email) <> '';

COMMIT;
