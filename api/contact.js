const reasons = {
  project: 'Proyecto / empresa',
  general: 'Consulta general',
  talent: 'Artista / talento',
  collaboration: 'Colaboración',
  other: 'Otro',
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return Response.json({ error: 'Método no permitido.' }, { status: 405 })
    }

    const contentLength = Number(request.headers.get('content-length') ?? 0)
    if (contentLength > 20_000) {
      return Response.json({ error: 'La solicitud es demasiado grande.' }, { status: 413 })
    }

    let body
    try {
      body = await request.json()
    } catch {
      return Response.json({ error: 'La solicitud no es válida.' }, { status: 400 })
    }

    if (body.website) return Response.json({ ok: true })

    const name = clean(body.name, 120)
    const email = clean(body.email, 254).toLowerCase()
    const phone = clean(body.phone, 40)
    const reason = clean(body.reason, 40)
    const portfolio = clean(body.portfolio, 500)
    const message = clean(body.message, 5000)

    if (
      name.length < 2 ||
      !isEmail(email) ||
      !Object.hasOwn(reasons, reason) ||
      message.length < 2 ||
      body.privacy !== true
    ) {
      return Response.json({ error: 'Revisa los campos obligatorios.' }, { status: 400 })
    }

    if (portfolio && !isHttpUrl(portfolio)) {
      return Response.json({ error: 'El enlace del portfolio no es válido.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_TO_EMAIL
    const from = process.env.CONTACT_FROM_EMAIL

    if (!apiKey || !to || !from) {
      console.error('Missing Resend environment variables')
      return Response.json({ error: 'El servicio de correo no está configurado.' }, { status: 500 })
    }

    const reasonLabel = reasons[reason]
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Nuevo contacto web · ${reasonLabel}`,
        text: buildText({ name, email, phone, reasonLabel, portfolio, message }),
        html: buildHtml({ name, email, phone, reasonLabel, portfolio, message }),
      }),
    })

    if (!response.ok) {
      console.error('Resend request failed', response.status, await response.text())
      return Response.json(
        { error: 'No se ha podido enviar el mensaje. Inténtalo de nuevo.' },
        { status: 502 },
      )
    }

    return Response.json({ ok: true })
  },
}

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function escapeHtml(value) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[character],
  )
}

function buildText({ name, email, phone, reasonLabel, portfolio, message }) {
  return [
    `Nombre: ${name}`,
    `Email: ${email}`,
    `Teléfono: ${phone || 'No indicado'}`,
    `Motivo: ${reasonLabel}`,
    `Portfolio: ${portfolio || 'No indicado'}`,
    '',
    'Mensaje:',
    message,
  ].join('\n')
}

function buildHtml({ name, email, phone, reasonLabel, portfolio, message }) {
  const safePortfolio = escapeHtml(portfolio)
  return `
    <div style="font-family:Arial,sans-serif;color:#171513;line-height:1.6;max-width:640px">
      <h1 style="font-family:Georgia,serif;font-weight:400">Nuevo mensaje desde The Eye Code</h1>
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Teléfono:</strong> ${escapeHtml(phone || 'No indicado')}</p>
      <p><strong>Motivo:</strong> ${escapeHtml(reasonLabel)}</p>
      <p><strong>Portfolio:</strong> ${portfolio ? `<a href="${safePortfolio}">${safePortfolio}</a>` : 'No indicado'}</p>
      <hr style="border:0;border-top:1px solid #d9cbbb;margin:24px 0" />
      <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    </div>
  `
}
