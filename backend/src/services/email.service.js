export async function enviarCorreoActivacion({
    nombre,
    correo,
    rol,
    enlace
}) {
    const {
       EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        EMAILJS_PUBLIC_KEY,
        EMAILJS_PRIVATE_KEY
} = process.env;

if (
    !EMAILJS_SERVICE_ID ||
        !EMAILJS_TEMPLATE_ID ||
        !EMAILJS_PUBLIC_KEY ||
        !EMAILJS_PRIVATE_KEY
) {
    throw new Error("EmailJS no está configurado");
}
 const respuesta = await fetch(
    "https://api.emailjs.com/api/v1.0/email/send",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            accessToken: EMAILJS_PRIVATE_KEY,
            template_params: {
                name: nombre,
                email: correo,
                role: rol,
                activation_url: enlace
            }
        })
    }
 );
 if (!respuesta.ok) {
    throw new Error(
        `Error de EmailJS: ${respuesta.status}`
    );
 }
 return true;
}