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

  // Contacto: con mail, se muestra; sin mail, se esconden las partes que lo nombran
  document.querySelectorAll('[data-si-email]').forEach((el) => {
    if (!c.EMAIL_SOPORTE) return el.remove()
    el.querySelectorAll('[data-email]').forEach((a) => {
      a.textContent = c.EMAIL_SOPORTE
      a.setAttribute('href', `mailto:${c.EMAIL_SOPORTE}`)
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
