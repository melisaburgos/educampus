export function gestionarError(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    const estado = error.status ?? error.statusCode;
    if (estado === 400) {
        return res.status(400).json({ error: "Petición incorrecta" });
    }
    if (estado === 413) {
        return res.status(413).json({ error: "La petición supera el tamaño permitido" });
    }
    if (estado === 415) {
        return res.status(415).json({ error: "Formato de petición no admitido" });
    }
    if (["22001", "22003", "22P02"].includes(error.code)) {
        return res.status(400).json({ error: "Datos fuera de los límites permitidos" });
    }

    // No imprimir el error completo: podría contener SQL, parámetros o datos privados.
    // Conservar únicamente un código SQLSTATE válido para facilitar el diagnóstico.
    const codigo = typeof error.code === "string" && /^[0-9A-Z]{5}$/.test(error.code)
        ? error.code
        : "INTERNAL";
    console.error("Error interno de la API", { codigo });

    return res.status(500).json({ error: "Error interno del servidor" });
}
