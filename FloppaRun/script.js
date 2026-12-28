const find = selector => document.querySelector(selector)
const dialogs = [...document.querySelectorAll('dialog')]
const sprite = id => 'assets/pixels/skin-' + id + '.png'
const screenshot = name => 'assets/screenshots/' + name + '.webp'
const modes = [
  ['Flying Fight', 'flying-fight', 'Защищай базу. Если прорвутся пять кораблей, бой закончится.', 'Стик и кнопка огня либо WASD и пробел.'],
  ['Infinity Wheel', 'infinity-wheel', 'Из трёх дорожек свободна только одна. Меняй ряд до того, как пилы настигнут Шлёпу.', 'Жми сверху или снизу. На клавиатуре W и S либо стрелки.'],
  ['Randomverse', 'randomverse', 'Каждый забег меняет трассу. Ныряй за пельменями и доберись до портала.', 'Стик и прыжок либо A, D и пробел. Нырять — стик вниз или S.'],
  ['Duel', 'duel', 'Два Шлёпы, по три жизни у каждого. Пилы разлетаются из центра по разным дорожкам.', 'У каждого своя половина экрана. На клавиатуре W и S слева, стрелки справа.']
]

function openPanel(id) {
  for (const dialog of dialogs) {
    if (dialog.open) dialog.close()
  }
  const panel = document.getElementById(id)
  if (id === 'shop') selectSkin(worn)
  if (id === 'gallery') showShot(shot)
  panel.showModal()
  panel.scrollTop = 0
}

for (const dialog of dialogs) {
  const close = document.createElement('button')
  close.className = 'close'
  close.setAttribute('aria-label', 'Закрыть')
  close.onclick = () => dialog.close()
  dialog.prepend(close)
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
}

for (const button of document.querySelectorAll('[data-show]')) {
  button.onclick = () => openPanel(button.dataset.show)
}
for (const button of document.querySelectorAll('[data-mode]')) {
  button.onclick = () => {
    const [title, file, description, controls] = modes[button.dataset.mode]
    find('#mode-title').textContent = title
    find('#mode-art').src = screenshot(file)
    find('#mode-art').alt = title
    find('#mode-text').textContent = description
    find('#mode-controls').textContent = controls
    openPanel('mode')
  }
}

const frames = [
  ['randomverse', 'Randomverse'], ['duel', 'Duel'], ['flying-fight', 'Flying Fight'],
  ['infinity-wheel', 'Infinity Wheel'], ['lake', 'Озеро'], ['finish', 'Финиш'],
  ['skins', 'Лавка'], ['settings', 'Настройки'], ['modes', 'Режимы'], ['home', 'Меню']
]
let shot = 0
function showShot(id) {
  shot = (id + frames.length) % frames.length
  const [file, name] = frames[shot]
  find('#photo').src = screenshot(file)
  find('#photo').alt = name
  find('#counter').textContent = name + '  ' + (shot + 1) + '/' + frames.length
}
find('#next').onclick = () => showShot(shot + 1)
find('#prev').onclick = () => showShot(shot - 1)
find('#gallery').onkeydown = event => {
  if (event.key === 'ArrowRight') showShot(shot + 1)
  if (event.key === 'ArrowLeft') showShot(shot - 1)
}
let swipe
find('#photo').onpointerdown = event => swipe = event.clientX
find('#photo').onpointerup = event => {
  if (Math.abs(event.clientX - swipe) > 40) showShot(shot + (event.clientX < swipe ? 1 : -1))
}

const prices = [0,150,50,50,100,150,150,100,100,500,0,152,666,100,150,50,150,150,150,143,100]
let worn = 0
let selected = 0
const slots = prices.map((price,id) => {
  const button = document.createElement('button')
  const pic = document.createElement('img')
  pic.src = sprite(id)
  pic.alt = id ? 'Облик ' + (id + 1) : 'Шлёпа'
  button.append(pic, document.createElement('span'))
  button.onclick = () => selectSkin(id)
  find('.skins').append(button)
  return button
})
function selectSkin(id) {
  selected = id
  find('#model').src = sprite(id)
  find('#skin-name').textContent = id ? 'Облик ' + String(id + 1).padStart(2, '0') : 'Шлёпа'
  find('#price').textContent = prices[id] ? 'Цена в игре: ' + prices[id] : 'Бесплатно'
  find('#wear').textContent = selected === worn ? 'Надет' : 'Примерить'
  find('#wear').disabled = selected === worn
  slots.forEach((slot,i) => {
    slot.setAttribute('aria-pressed',String(i === id))
    slot.lastChild.textContent = i === worn ? 'Надет' : prices[i] || 'Даром'
  })
}
find('#wear').onclick = () => {
  worn = selected
  find('#runner').src = sprite(worn)
  find('#shop').close()
}
const hash = location.hash.slice(1)
if (dialogs.some(panel => panel.id === hash) && hash !== 'mode') openPanel(hash)
