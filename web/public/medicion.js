/* Sanar y Criar: consent for the measuring tools (Google Tag Manager). Nothing
 * loads until she accepts. The choice lives in the cookie `sc_medicion`
 * ("si" | "no", 6 months), shared with the course platform (its sc-gtm.js). */
(function (w, d) {
  var COOKIE = 'sc_medicion'
  var script = d.currentScript
  var id = (script && script.getAttribute('data-gtm')) || ''
  var domain = /(^|\.)sanarycriarve\.com$/.test(w.location.hostname) ? '; domain=.sanarycriarve.com' : ''
  var secure = w.location.protocol === 'https:' ? '; secure' : ''

  function read() {
    var m = d.cookie.match(/(?:^|; )sc_medicion=(si|no)(?:;|$)/)
    return m ? m[1] : ''
  }
  function save(value) {
    d.cookie = COOKIE + '=' + value + '; path=/; max-age=15552000; samesite=lax' + domain + secure
  }
  function load() {
    if (w.__scGtm || !/^GTM-[A-Z0-9]+$/.test(id)) return
    w.__scGtm = true
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
    var s = d.createElement('script')
    s.async = true
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id
    d.head.appendChild(s)
  }
  // Rejecting after accepting: drop the cookies of the tools and start clean.
  function forget() {
    d.cookie.split('; ').forEach(function (pair) {
      var name = pair.split('=')[0]
      if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) return
      d.cookie = name + '=; path=/; max-age=0'
      d.cookie = name + '=; path=/; max-age=0' + domain
    })
  }
  function button(text, primary, onClick) {
    var b = d.createElement('button')
    b.type = 'button'
    b.textContent = text
    b.style.cssText = 'flex:1 1 8rem;min-height:44px;padding:0 1.1rem;border-radius:999px;font:600 .9375rem/1 inherit;font-family:inherit;cursor:pointer;border:1.5px solid #FDF5EE;' +
      (primary ? 'background:#FDF5EE;color:#190933' : 'background:transparent;color:#FDF5EE')
    b.addEventListener('click', onClick)
    return b
  }
  function banner() {
    if (d.getElementById('sc-medicion')) return
    var box = d.createElement('div')
    box.id = 'sc-medicion'
    box.setAttribute('role', 'region')
    box.setAttribute('aria-label', 'Aviso de cookies')
    box.style.cssText = 'position:fixed;z-index:40;left:16px;right:16px;bottom:16px;max-width:30rem;padding:1.1rem 1.25rem;border-radius:20px;background:#190933;color:#FDF5EE;box-shadow:0 18px 50px -18px rgba(25,9,51,.6);font-size:.9375rem;line-height:1.5'
    var p = d.createElement('p')
    p.style.cssText = 'margin:0 0 .9rem'
    p.appendChild(d.createTextNode('¿Nos dejas usar cookies de medición para saber qué páginas sirven y cómo funcionan nuestros anuncios? Puedes rechazarlas y todo sigue igual. '))
    var a = d.createElement('a')
    a.href = (script && script.getAttribute('data-privacidad')) || '/privacidad'
    a.textContent = 'Más información'
    a.style.cssText = 'color:#BBBBFF;text-decoration:underline'
    p.appendChild(a)
    var row = d.createElement('div')
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:.6rem'
    row.appendChild(button('Rechazar', false, function () { choose('no') }))
    row.appendChild(button('Aceptar', true, function () { choose('si') }))
    box.appendChild(p)
    box.appendChild(row)
    d.body.appendChild(box)
  }
  function choose(value) {
    var had = w.__scGtm
    save(value)
    var box = d.getElementById('sc-medicion')
    if (box) box.remove()
    if (value === 'si') return load()
    forget()
    if (had) w.location.reload()
  }
  function start() {
    var choice = read()
    if (choice === 'si') load()
    else if (choice === '' && /^GTM-/.test(id)) banner()
    d.querySelectorAll('[data-cambiar-cookies]').forEach(function (b) { b.addEventListener('click', banner) })
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start)
  else start()
})(window, document)
