// Completa la página con los datos de config.js
;(() => {
  const c = window.CONFIG
  const compra = c.URL_COMPRA || '#precio'

  document.querySelectorAll('[data-descarga]').forEach((a) => a.setAttribute('href', c.URL_DESCARGA))
  document.querySelectorAll('[data-compra]').forEach((a) => {
    a.setAttribute('href', compra)
    if (c.URL_COMPRA) {
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener')
    }
  })
  document.querySelectorAll('[data-precio]').forEach((el) => (el.textContent = c.PRECIO))
  document.querySelectorAll('[data-dias]').forEach((el) => (el.textContent = String(c.DIAS_PRUEBA)))

  // Contacto: sin mail, se esconden las partes que lo nombran. Con mail:
  //   [data-email]        muestra la dirección (solo en términos y privacidad, ver README)
  //   [data-email-boton]  link con su propio texto ("Escribime por mail") que abre el correo con el asunto escrito
  //   [data-copiar-email] copia la dirección, para quien no tiene un programa de correo configurado
  const mailto = (asunto) => `mailto:${c.EMAIL_SOPORTE}${asunto ? `?subject=${encodeURIComponent(asunto)}` : ''}`
  document.querySelectorAll('[data-si-email]').forEach((el) => {
    if (!c.EMAIL_SOPORTE) return el.remove()
    el.querySelectorAll('[data-email]').forEach((a) => {
      a.textContent = c.EMAIL_SOPORTE
      a.setAttribute('href', mailto())
    })
    el.querySelectorAll('[data-email-boton]').forEach((a) => a.setAttribute('href', mailto(a.dataset.asunto)))
    el.querySelectorAll('[data-copiar-email]').forEach((b) => {
      const texto = b.textContent
      b.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(c.EMAIL_SOPORTE)
          b.textContent = '¡Copiado!'
          setTimeout(() => (b.textContent = texto), 2000)
        } catch {
          // Sin permiso para el portapapeles: se muestra el mail para copiarlo a mano
          window.prompt('No se pudo copiar solo. Copiá el mail desde acá:', c.EMAIL_SOPORTE)
        }
      })
    })
  })

  document.querySelectorAll('[data-anio]').forEach((el) => (el.textContent = String(new Date().getFullYear())))

  // Aparición suave de las secciones al bajar (si la persona no pidió menos movimiento)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.aparece').forEach((el) => obs.observe(el))
  } else {
    document.querySelectorAll('.aparece').forEach((el) => el.classList.add('visible'))
  }
})()
