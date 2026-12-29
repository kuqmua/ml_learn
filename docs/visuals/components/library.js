const lookup = document.querySelector('#lookup')
const catalog = document.querySelector('#catalog')
const rows = []
const { normalize } = courseTerms
function element(tag, parent, text) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  parent.append(node)
  return node
}
for (const [j, [title, ids]] of inventory.groups.entries()) {
  const group = element('section', catalog)
  element('h2', group, title)
  for (const id of ids) {
    const n = studyNotes.get(id)
    const topic = inventory.course[id]
    const entry = element('article', group)
    entry.id = 'lesson-' + id
    const heading = element('h3', entry)
    const anchor = element('a', heading)
    anchor.href = 'index.html#' + id + '/guide/0/0'
    anchor.innerHTML = `<b>${String(id).padStart(3, '0')}</b> ` + courseTerms.heading(id, topic.title)
    const list = element('ul', entry)
    for (const k of n.refs) {
      const citation = readings.get(k)
      const link = element('a', element('li', list), citation.title + '\u00a0↗')
      link.href = citation.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
    }
    const keywords = normalize(
      [entry.textContent, courseTerms.topics.get(id)[0], title, courseTerms.sectionAliases[j], topic.path,
        ...n.refs.map((k) => readings.get(k).url)].join(' '),
    )
    rows.push({ id, entry, keywords })
  }
}
function filter() {
  const q = normalize(lookup.value.trim())
  let visible = 0
  for (const { id, entry, keywords } of rows) {
    entry.hidden = /^\d+$/.test(q) ? id !== Number(q) : !keywords.includes(q)
    if (!entry.hidden) visible++
  }
  for (const group of catalog.children) group.hidden = !group.querySelector('article:not([hidden])')
  document.querySelector('#count').textContent = visible ? `Уроков ${visible} из ${rows.length}` : 'Совпадений нет'
}
function follow() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('#catalog article')) {
    if (target.hidden) {
      lookup.value = ''
      filter()
    }
    target.scrollIntoView()
  }
}
lookup.addEventListener('input', () => {
  if (location.hash) history.replaceState(null, '', location.href.split('#')[0])
  filter()
  window.scrollTo(0, 0)
})
filter()
window.addEventListener('hashchange', follow)
requestAnimationFrame(follow)
