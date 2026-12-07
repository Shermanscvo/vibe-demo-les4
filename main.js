import './stijl.css'

const KEY = 'leeslijst'
let boeken = JSON.parse(localStorage.getItem(KEY) || '[]')
if (boeken.length === 0) {
  boeken = [
    { titel: 'De avonden', auteur: 'Gerard Reve', gelezen: true },
    { titel: 'Het smelt', auteur: 'Lize Spit', gelezen: false },
  ]
}

const app = document.querySelector('#app')

function bewaar() {
  localStorage.setItem(KEY, JSON.stringify(boeken))
}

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
    <ul>
      ${boeken
        .map(
          (b, i) => `
        <li class="${b.gelezen ? 'klaar' : ''}">
          <label><input type="checkbox" data-i="${i}" ${b.gelezen ? 'checked' : ''}/>
          <span><strong>${b.titel}</strong><em>${b.auteur || ''}</em></span></label>
          <button class="weg" data-weg="${i}" aria-label="Verwijder">×</button>
        </li>`
        )
        .join('')}
    </ul>
    <footer>Live gezet met Vercel · Vibe coding lab, les 4</footer>
  `
}

app.addEventListener('submit', (e) => {
  e.preventDefault()
  const f = new FormData(e.target)
  boeken.push({ titel: f.get('titel'), auteur: f.get('auteur'), gelezen: false })
  bewaar()
  teken()
})

app.addEventListener('click', (e) => {
  const i = e.target.dataset.i ?? e.target.dataset.weg
  if (i === undefined) return
  if (e.target.dataset.weg !== undefined) boeken.splice(i, 1)
  else boeken[i].gelezen = e.target.checked
  bewaar()
  teken()
})

teken()
