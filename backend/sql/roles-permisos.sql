-- Ejecutar primero en una rama de pruebas de Neon, no en producción.
-- No asigna cuentas ni cambia propietarios existentes.
BEGIN;
ALTER TABLE public.usuarios ADD CONSTRAINT usuarios_rol_valido CHECK (rol IN ('administrador', 'profesor', 'alumno'));
ALTER TABLE public.alumnos ADD COLUMN cuenta_id INTEGER REFERENCES public.usuarios(id);
ALTER TABLE public.profesores ADD COLUMN cuenta_id INTEGER REFERENCES public.usuarios(id);
CREATE UNIQUE INDEX alumnos_cuenta_uidx ON public.alumnos(cuenta_id) WHERE cuenta_id IS NOT NULL;
CREATE UNIQUE INDEX profesores_cuenta_uidx ON public.profesores(cuenta_id) WHERE cuenta_id IS NOT NULL;
COMMIT;
-- Pendiente: validar rol y pertenencia al espacio al vincular cuentas,
-- implementar autorización por recurso y verificar aislamiento antes de desplegar.
