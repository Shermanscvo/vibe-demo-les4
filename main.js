import './style.css'

// De leeslijst staat nu in een databank (Neon Postgres via Vercel),
// niet meer in localStorage. De browser praat met /api/boeken.
const API = '/api/boeken'
let boeken = []
let fout = ''

const app = document.querySelector('#app')

async function laad() {
  try {
    const r = await fetch(API)
    if (!r.ok) throw new Error(r.status)
    boeken = await r.json()
    fout = ''
  } catch {
    fout = 'Kan de leeslijst niet laden.'
  }
  teken()
}

async function stuur(method, url, body) {
  const r = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!r.ok) fout = 'Opslaan mislukt, probeer opnieuw.'
  await laad()
}

const ontsnap = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function teken() {
  const open = boeken.filter((b) => !b.gelezen).length
  app.innerHTML = `
    <header>
      <h1>📚 Mijn leeslijst</h1>
      <p class="sub">${open} boek${open === 1 ? '' : 'en'} nog te lezen</p>
    </header>
    <form id="nieuw">
      <input name="titel" placeholder="Titel" required />
      <input name="auteur" placeholder="Auteur" />
      <button>Toevoegen</button>
    </form>
    ${fout ? `<p class="fout">${fout}</p>` : ''}
    <ul>
      ${boeken
        .map(
          (b) => `
        <li class="${b.gelezen ? 'klaar' : ''}">
          <label><input type="checkbox" data-id="${b.id}" ${b.gelezen ? 'checked' : ''}/>
          <span><strong>${ontsnap(b.titel)}</strong><em>${ontsnap(b.auteur)}</em></span></label>
          <button class="weg" data-weg="${b.id}" aria-label="Verwijder">×</button>
        </li>`
        )
        .join('')}
    </ul>
    <footer>Bewaard in Neon Postgres via Vercel · Vibe coding lab, les 5</footer>
  `
}

app.addEventListener('submit', (e) => {
  e.preventDefault()
  const f = new FormData(e.target)
  stuur('POST', API, { titel: f.get('titel'), auteur: f.get('auteur') })
})

app.addEventListener('click', (e) => {
  const { id, weg } = e.target.dataset
  if (weg) stuur('DELETE', `${API}?id=${weg}`)
  else if (id) stuur('PATCH', `${API}?id=${id}`, { gelezen: e.target.checked })
})

teken()
laad()
