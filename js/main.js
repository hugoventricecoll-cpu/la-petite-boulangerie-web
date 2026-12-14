const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const campData = document.querySelector('#data');

const minim = new Date();
minim.setDate(minim.getDate() + 2);
while (minim.getDay() === 0 || minim.getDay() === 1) minim.setDate(minim.getDate() + 1);
campData.min = iso(minim);

const maxim = new Date();
maxim.setDate(maxim.getDate() + 60);
campData.max = iso(maxim);

const avui = new Date().getDay();
document.querySelectorAll('.horari tr').forEach((fila) => {
  if (Number(fila.dataset.dia) === avui) fila.classList.add('avui');
});

const formulari = document.querySelector('#formulari');
const error = document.querySelector('#error');

formulari.addEventListener('submit', (e) => {
  e.preventDefault();
  const dades = new FormData(formulari);
  const [any, mes, dia] = dades.get('data').split('-').map(Number);
  const setmana = new Date(any, mes - 1, dia).getDay();

  if (setmana === 0 || setmana === 1) {
    error.textContent = 'El forn és tancat diumenge i dilluns. Tria un altre dia.';
    error.hidden = false;
    return;
  }

  error.hidden = true;
  const resum = document.querySelector('#resum');
  resum.innerHTML = '';
  [
    ['Nom', dades.get('nom')],
    ['Producte', `${dades.get('quantitat')} × ${dades.get('producte')}`],
    ['Recollida', `${dades.get('data')}, ${dades.get('hora')}`],
    ['Correu', dades.get('correu')],
  ].forEach(([etiqueta, valor]) => {
    const linia = document.createElement('p');
    linia.textContent = `${etiqueta}: ${valor}`;
    resum.append(linia);
  });

  formulari.hidden = true;
  document.querySelector('#confirma').hidden = false;
});

document.querySelector('#torna').addEventListener('click', () => {
  formulari.reset();
  campData.min = iso(minim);
  formulari.hidden = false;
  document.querySelector('#confirma').hidden = true;
});
