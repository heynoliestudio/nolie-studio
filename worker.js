export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (url.pathname !== "/api/contact") {
            return env.ASSETS.fetch(request);
        }

        const reply = (data, status = 200) =>
            Response.json(data, {
                status,
                headers: { "Cache-Control": "no-store" }
            });

        if (request.method !== "POST") {
            return reply({ error: "Método no permitido" }, 405);
        }

        if (request.headers.get("Origin") !== url.origin) {
            return reply({ error: "Origen no permitido" }, 403);
        }

        if (!env.SUPABASE_URL || 
            !env.SUPABASE_SECRET_KEY ||
            !env.TURNSTILE_SECRET_KEY) {
            return reply({ error: "Servicio no disponible" }, 503);
        }

        try {
            const body = await request.text();

            if (body.length > 15000) {
                return reply({ error: "Consulta demasiado larga" }, 413);
            }

            const data = JSON.parse(body);

            const fields = {
                name: 120,
                email: 254,
                service: 100,
                message: 4000
            };

            const contact = {};

            for (const [field, max] of Object.entries(fields)) {
                if (typeof data[field] !== "string" ||
                    !data[field].trim() ||
                    data[field].length > max) {
                    return reply({ error: "Datos inválidos" }, 400);
                }

                contact[field] = data[field].trim();
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
                return reply({ error: "Email inválido" }, 400);
            }

            if (typeof data.token !== "string" ||
                data.token.length > 2048) {
                return reply({ error: "Verificación requerida" }, 400);
            }

            const verification = await fetch(
                "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        secret: env.TURNSTILE_SECRET_KEY,
                        response: data.token
                    })
                }
            );

            const check = await verification.json();

            if (!check.success ||
                check.hostname !== url.hostname ||
                check.action !== "contact") {
                return reply({ error: "Verificación inválida" }, 403);
            }

            const response = await fetch(
                `${env.SUPABASE_URL}/rest/v1/contact_requests`,
                {
                    method: "POST",
                    headers: {
                        "apikey": env.SUPABASE_SECRET_KEY,
                        "Content-Type": "application/json",
                        "Prefer": "return=minimal"
                    },
                    body: JSON.stringify(contact)
                }
            );

            if (!response.ok) {
                return reply({ error: "No se pudo guardar la consulta" }, 502);
            }

            return reply({ success: true }, 201);

        } catch {
            return reply({ error: "No se pudo procesar la consulta" }, 400);
        }
    }
};
