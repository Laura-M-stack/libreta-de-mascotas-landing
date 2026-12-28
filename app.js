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

  // Contacto: con mail, el link dice «por mail» y abre el programa de mail (la dirección no se
  // muestra escrita); sin mail, se esconden las partes que lo nombran.
  document.querySelectorAll('[data-si-email]').forEach((el) => {
    if (!c.EMAIL_SOPORTE) return el.remove()
    const asunto = c.ASUNTO_MAIL ? `?subject=${encodeURIComponent(c.ASUNTO_MAIL)}` : ''
    el.querySelectorAll('[data-email]').forEach((a) => a.setAttribute('href', `mailto:${c.EMAIL_SOPORTE}${asunto}`))
    // «Copiar mail», para quien no tiene un programa de mail configurado. Solo si no se puede
    // copiar aparece la dirección, en un campo para copiarla a mano.
    el.querySelectorAll('[data-copiar-email]').forEach((boton) => {
      const estado = el.querySelector('[data-copiar-estado]')
      boton.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(c.EMAIL_SOPORTE)
          boton.textContent = 'Mail copiado'
          if (estado) estado.textContent = 'Dirección de mail copiada'
          setTimeout(() => {
            boton.textContent = 'Copiar mail'
            if (estado) estado.textContent = ''
          }, 2500)
        } catch {
          const campo = document.createElement('input')
          campo.readOnly = true
          campo.value = c.EMAIL_SOPORTE
          campo.className = 'mail-manual'
          campo.setAttribute('aria-label', 'Dirección de mail para copiar')
          boton.replaceWith(campo)
          campo.focus()
          campo.select()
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
