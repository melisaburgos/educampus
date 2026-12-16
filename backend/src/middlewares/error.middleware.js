export function gestionarError(error, req, res, next) {
    if (res.headersSent) {
        return next(error)
    }

    if (error.status === 400) {
        return res.status(400).json({
            error: 'Petición incorrecta'
        })
    }

    console.error(error)

    res.status(500).json({
        error: 'Error interno del servidor'
    })
}