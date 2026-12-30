const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict')
const ctx = vm.createContext({ TextEncoder, TextDecoder })
function run(code) {
  return vm.runInContext(code, ctx)
}
function load(name) {
  run(fs.readFileSync(__dirname + '/' + name + '.js', 'utf8'))
}
for (const name of [
  '../components/core', '../components/math', '../components/ui',
  'map', 'experiments', '../components/stories',
]) load(name)
const { labs, inventory } = run('({labs,inventory})')
// Lesson data must be usable without a renderer; presentation belongs to components/.
for (const file of [...fs.readdirSync(__dirname).filter((name) => name.endsWith('.js')), '../videos.js']) {
  const source = fs.readFileSync(__dirname + '/' + file, 'utf8')
  assert.doesNotMatch(source, /\bdocument\.|\.innerHTML\b|<(?:svg|table|button|input|div|style|script|section)\b/i, file)
}
const ui = run('courseUI')
assert.doesNotMatch(ui.table(['<img>'], [['<button>']]), /<(?:img|button)>/)
assert.match(ui.table(['x', 'y'], [[1, '2 + 3 = 5']]), /class="mx-answer"/)
assert.match(ui.choices(1, 4, [[2, 'A'], [4, 'Б']]), /data-choice="4" aria-pressed="true"/)
assert.doesNotMatch(ui.quiz(['<img>', 'B'], 0, 'A', 'B'), /<img>/)
const componentAssets = ['style.css', 'core.js', 'math.js', 'ui.js']
const reader = fs.readFileSync(__dirname + '/index.html', 'utf8')
for (const asset of componentAssets) assert.ok(reader.includes(`"../components/${asset}"`), asset)
const explanationsSeen = new Set()
for (const [id, lesson] of Object.entries(inventory.course)) {
  if (+id > 900) continue
  const { topic, route, causes } = lesson.reasoning
  assert.equal(causes.length, lesson.walk[1].split('~').length, id)
  for (const text of [topic, route, ...causes]) {
    assert.ok(text.trim() && !explanationsSeen.has(text.trim()), `Empty or repeated explanation: ${id}`)
    explanationsSeen.add(text.trim())
  }
  const dir = __dirname + '/../../../' + lesson.path.split('/')[0]
  const page = fs.readFileSync(dir + '/visual.html', 'utf8')
  const assets = [...page.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(assets, componentAssets.map((file) => '../docs/visuals/components/' + file), id)
  assert.doesNotMatch(page, /<style\b|<script\b[^>]*>\s*[^<\s]|\son(?:click|input|change)=/i, id)
}
console.log('Shared UI assets, controls and lesson data boundaries OK')
const terms = run('courseTerms')
assert.equal(terms.topics.size, Object.keys(inventory.course).length)
assert.equal(terms.sections.length, inventory.groups.length)
assert.deepEqual([...terms.sections], Array.from(inventory.groups, ([name]) => name))
for (const [id, lesson] of Object.entries(inventory.course)) {
  const [ru, en] = terms.topics.get(+id)
  assert.match(ru, /[а-яё]/i, id)
  assert.match(en, /[a-z]/i, id)
  const title = terms.heading(+id, lesson.title)
  assert.equal(lesson.title, en)
  assert.doesNotMatch(title, /[а-яё]/i)
  assert.match(title, /lang="en"/)
  for (const [label] of lesson.terms) {
    assert.doesNotMatch(label, /[а-яё]/i)
    assert.match(terms.notation(label), /lang="en"/, id + ' ' + label)
  }
}
const notation = (id) => inventory.course[id].terms.map(([label]) => label).join(' ')
assert.match(notation(12), /unknowns/)
assert.match(notation(52), /target/)
assert.match(notation(173), /query, Q.*key, K.*value, V/)
assert.equal(terms.meaning('TP', 61).en, 'true positive, TP')
assert.equal(terms.meaning('TP', 316).en, 'tensor parallelism, TP')
assert.equal(terms.meaning('Q', 220).en, 'action value, Q')
assert.equal(terms.meaning('k', 73), undefined)
assert.equal(terms.meaning('значение', 173), undefined)
assert.equal(terms.normalize('КЕШ'), terms.normalize('кэш'))
assert.match(notation(153), /unknown token, UNK.*padding token, PAD.*mask token, MASK/)
assert.equal(terms.normalize('Key-Value cache'), terms.normalize('key value cache'))
console.log('English concepts, notation and ambiguous symbols OK')
const fmt = (v) => JSON.stringify(v, (_, x) => (typeof x === 'number' ? +x.toFixed(5) : x))
const checked = {}
for (const [id, m] of Object.entries(inventory.course)) {
  const spec = labs[id]
  if (!spec && process.argv.includes('--partial')) continue
  assert.ok(spec, id)
  let outputs = spec.inputs.map((x) => spec.run(x))
  for (const o of outputs) {
    assert.equal(o.length, spec.labels.length, id)
    assert.ok(!JSON.stringify(o).includes('null'), id)
  }
  assert.ok(close(outputs[0].at(-1), spec.ref), id + ' ' + fmt(outputs[0].at(-1)))
  assert.notEqual(fmt(outputs[0]), fmt(outputs[2]), id)
  assert.ok(fs.existsSync(__dirname + '/../../../' + m.path), id)
  for (let link of m.links) assert.ok(inventory.course[link], id)
  checked[id] = m.scenarios
}
console.log(Object.keys(checked).length, 'reference outputs and trace shapes OK')
assert.equal(run('axis(-4)'), 7)
assert.equal(run('length2(-4)'), 5)
function close(a, b) {
  return Array.isArray(a)
    ? Array.isArray(b) && a.length === b.length && a.every((n, i) => close(n, b[i]))
    : typeof a === 'number'
      ? Math.abs(a - b) < 0.000005
      : a === b
}

if (!process.argv.includes('--partial')) {
  assert.equal(Object.keys(checked).length, 369)
  assert.equal(Object.keys(labs).length, 369)
  assert.equal(Object.values(inventory.course).filter((d) => d.quiz).length, 224)
  for (let route of run('routes')) {
    for (let n of route) {
      assert.equal(fmt(labs[n].inputs), fmt(labs[route[0]].inputs))
      assert.equal(fmt(run(`ranges[${n}]`)), fmt(run(`ranges[${route[0]}]`)))
    }
  }
  const finite = (a) =>
    Array.isArray(a) ? a.every(finite) : typeof a === 'number' ? Number.isFinite(a) : typeof a === 'string'
  for (let [i, [lo, hi, step]] of Object.entries(run('ranges'))) {
    for (let n = 0; n <= (hi - lo) / step; n++) {
      const x = +(lo + n * step).toFixed(3)
      assert.ok(finite(labs[i].run(x)), `${i} x=${x}`)
    }
  }
  // Reference fragments worked out separately. Four decimals for CLI output.
  const expect = (expr, num, tol = 1e-10) => {
    let actual = run(expr)
    function same(a, b) {
      return Array.isArray(b)
        ? Array.isArray(a) && a.length === b.length && b.every((v, j) => same(a[j], v))
        : typeof b === 'number'
          ? Math.abs(a - b) < tol
          : a === b
    }
    assert.ok(same(actual, num), expr + ' → ' + fmt(actual))
  }
  expect('labs[6].run(0)', [0, 0, 'нет направления'])
  for (const column of [-1, 1.5, 3]) expect(`labs[8].run(${column})`, ['нет', 'стоп', 'ошибка'])
  expect('labs[38].run(",red")', [['', 'red'], 'нет', 'red'])
  expect('labs[41].run("Г")', ['нет', 0])
  expect('labs[46].run("oops")', ['нет', 'ошибка'])
  for (const [id, input] of [[71, -1], [71, 3], [72, 100], [75, 3], [76, 0.4]])
    expect(`labs[${id}].run(${input}).at(-1)`, 'ничья')
  for (const probability of labs[79].inputs) {
    assert.ok(probability > 0 && 0.5 + probability <= 1, 'two word probabilities must fit the vocabulary')
    const [products, scores] = labs[79].run(probability)
    assert.ok(close(scores, products.map(Math.log)))
  }
  expect('labs[79].run(0.25).at(-1)', 'ничья')
  for (const x of [-4, 4]) {
    const analytic = 4 * x / Math.cosh(2 * x * x) ** 2
    assert.ok(Math.abs(labs[113].run(x).at(-1) / analytic - 1) < 1e-12)
  }
  expect('labs[137].run(-5)', [[0, 1, -5, 3, 0], [1, -4, -2, 3], [1, 3]])
  expect('labs[148].run("aaabcbc").slice(2)', ['aa', '[aa]abcbc'])
  expect('labs[148].run("bab").slice(2)', ['ab', 'b[ab]'])
  expect('labs[148].run("acab").slice(2)', ['ab', 'ac[ab]'])
  expect('labs[148].run("aaabcbcbc").slice(2)', ['bc', 'aaa[bc][bc][bc]'])
  expect('labs[149].run("яab")[1]', [209, 143, 256])
  for (const text of ['◇ab🐈', 'яab', '\uFEFFab']) {
    expect(`labs[149].run(${JSON.stringify(text)})[2]`, text)
    expect(`labs[151].run(${JSON.stringify(text)})[2]`, 1)
  }
  expect('labs[161].run("бежит")', ['нет', 0, 'вне словаря'])
  expect('labs[160].run(0.5)[2]', 'пёс')
  expect('labs[160].run(0.8)[2]', 'мир')
  expect('labs[251].run(2)[2]', ['ab', 'c'])
  expect('labs[252].run(0.16)[2]', 'ab')
  expect(`['<s>', 'пёс', 'ест', 'новое'].map(previous =>
    [...bigramVocabulary].reduce((total, word) => total + smoothedTransition(previous, word).probability, 0))`, [1, 1, 1, 1])
  expect(`[['<s>', 'пёс'], ['пёс', 'ест'], ['ест', '</s>']].map(([a,b]) =>
    smoothedTransition(a,b).probability)`, [1 / 4, 1 / 6, 1 / 3])
  expect('labs[208].run("Б")', [['нет', 'нет'], 'отказ'])
  expect('labs[208].run("   ")', [['нет', 'нет'], 'отказ'])
  expect('labs[206].run("")', ['нет текста', 'нет'])
  expect('labs[208].run("ДНЕЙ")', [['да', 'да'], 'А · Книги выдают на 30 дней.'])
  for (const field of ['', ' ', '0x10', ' 2']) {
    expect(`labs[228].run("${field}")`, ['ошибка', 'нет'])
    expect(`labs[233].run("${field}")`, [field, 3])
    expect(`labs[235].run("${field}")`, ['сбой', 'строка 3'])
  }
  expect('labs[233].run("NaN")', ['NaN', 'нет'])
  expect('labs[235].run("NaN")', ['сбой', 'строка 3'])
  expect('labs[230].run("v1 1e308 1")', [3, 'да', 'стоп'])
  expect('labs[301].run(0.9)[1]', 2)
  expect('labs[301].run(0.91)[1]', 3)
  expect('decoderLast([2]).chosen', 0)
  expect('decoderLast([0,1]).scores.map(value => +value.toFixed(4))', [0.5344, 1.6284, 1.0814])
  expect('[0,1,10,100].map(step => +fitFrozenHead(step).loss.toFixed(4))', [0.6931, 0.5981, 0.2324, 0.0269])
  expect('onlineAttention([[[-1000,2]], [[1000,4], [999,6]]]).at(-1).output', 4 + 2 / (1 + Math.E))
  expect('onlineAttention([[[1000,4], [999,6]], [[-1000,2]]]).at(-1).output', 4 + 2 / (1 + Math.E))
  expect('labs[229].run("v2 2 1")', ['v2', 'стоп', 'нет метаданных'])
  expect('labs[229].run("v1 2 1 Б")', ['v1', 'стоп', 'лишнее поле'])
  expect('labs[229].run("v3 2 1")', ['v3', 'стоп', 'неизвестная версия'])
  expect('fileLines("model_v2\\r\\n2\\r\\n1\\r\\n\\r\\n")', ['model_v2', '2', '1', ''])
  expect('labs[235].run("1e308")', [[1, 1e308], 'строка 3'])
  expect('labs[235].run("-1.5e+1")', [[1, -15], [3, -29]])
  expect('labs[271].run(-1)', [[1, 11], [0, 3], 0])
  expect('labs[271].run(5)', [[5, 5], [0, 3], 3])
  expect('labs[271].run(1.5)[2]', 0)
  expect('labs[273].run(1.5)[3][0]', [0, 1, 2])
  expect('labs[272].run(4.5)', [[1, 5, 0.5], 4, 4.5])
  expect('labs[360].run(" add  -4 +9 ")', [['add', '-4', '+9'], 5, 'да'])
  for (const call of ['add 1', 'add 1 2 3', 'add 2147483647 1', 'add -2147483648 -1', 'add 2147483648 -1', 'add 1.5 2'])
    expect(`labs[360].run("${call}").slice(1)`, ['отказ', 'нет'])
  for (const id of [243, 244]) expect(`labs[${id}].run(0.5).at(-1)`, 0)
  expect('labs[313].run(12)', [1.5, 2, 1 + 2 / 128])
  expect('labs[314].run(1.0625).at(-1)', [1, 1])
  expect('labs[314].run(1.125).at(-1)', [1.125, 1])
  expect('labs[314].run(1.375).at(-1)', [1.375, 1.5])
  expect('labs[329].run(3)', [1 + 3 / 256, 1 + 4 / 128, 1 + 3 / 128])
  expect('matrices(0).C', [
    [21, 26, 11],
    [44, 52, 14],
    [20, 26, 13],
  ])
  expect('matrices(1).C', [
    [26, 32, 12],
    [44, 52, 14],
    [20, 26, 13],
  ])
  expect('matrices(2).C', [
    [25, 35, 19],
    [35, 48, 28],
    [13, 13, 13],
  ])
  expect('matrices(3).C', [
    [1, 2, 2],
    [3, 4, 1],
    [2, 1, 3],
  ])
  expect('learning(0).g', [4, 2])
  expect('[learning(0).n,learning(0).p,learning(0).after]', [[2.6, 0.8], 6, 0.5])
  expect('[learning(1).loss,learning(2).loss,learning(3).g]', [1.62, 1.805, [0, -4]])
  expect('counts(.7).types', ['TP', 'TN', 'FN', 'TN'])
  expect('counts(.3).types', ['TP', 'FP', 'TP', 'TN'])
  expect('soft([0,0])', [0.5, 0.5])
  expect('soft([1001,1001,-Infinity])', [0.5, 0.5, 0])
  assert.throws(() => run('soft([-Infinity,-Infinity])'), /Нет открытых/)
  for (let n = -30; n < 31; n++) {
    expect(`sum(soft([${n},3,-Infinity]))`, 1)
    expect(`soft([${n + 100},103])`, run(`soft([${n},3])`))
  }
  expect('add([2,3],[0,0])', [2, 3])
  expect('cat(0).w', [0.5, 0.5, 0])
  expect('cat(0).parts', [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 0],
  ])
  expect('cat(0).context', [1, 1, 0])
  expect('cat(0).a', [1, 3, 0])
  expect('cat(0).out', [2, 3, 0])
  expect('cat(1).w', [0.5, 0.5, 0])
  expect('[cat(1).context,cat(1).a,cat(1).z,cat(1).out]', [[2, 1, 0], [2, 3, 0], -1, [2, 3, 0]])
  expect('cat(2).parts[2]', [0, 0, 0])
  expect('cat(2).context', [1, 1, 0])
  expect('cat(3).context', [4 / 3, 2 / 3, 1 / 3])
  expect('cat(4).w[2]', 0.1553624, 1e-7)
  expect('[cat(5).context,cat(5).a,cat(5).out]', [
    [1, 3, 0],
    [1, 5, 0],
    [4, 5, 0],
  ])
  expect('causal(1)[2]', [0.3595, 0.6405], 0.00005)
  expect('tokenTiming(50, [120])', [70, [], null])
  expect('tokenTiming(50, [120,120])', [70, [0], 0])
  expect('reusedPrefix([1,2,3], [1,8,3], 2)', [1, 0, 3])
  const schedule = run('batchSchedule')
  for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) for (let c = 1; c <= 5; c++) {
    const fixed = schedule([a, b, c], false), dynamic = schedule([a, b, c], true)
    assert.equal(fixed.ticks - dynamic.ticks, Math.min(Math.abs(a - b), c))
    for (const { rows, idle } of [fixed, dynamic]) {
      const slots = rows.flatMap(row => row.slice(1))
      assert.equal(slots.filter(v => v === '·').length, idle)
      for (const [label, length] of [['А', a], ['Б', b], ['В', c]]) {
        const active = rows.filter(row => row.includes(label))
        assert.equal(active.length, length)
        assert.equal(active.at(-1)[0] - active[0][0], length - 1)
        assert.equal(new Set(active.map(row => row.indexOf(label))).size, 1, `Slot migration ${label}: ${a},${b},${c}`)
      }
    }
  }
  expect(
    'cached(2).map(row=>row[3])',
    [
      [2, 0, 0.5],
      [0.7191, 2.5618, 0.5],
      [1, 2, 0.5],
    ],
    0.00005,
  )
  expect('tokenize(phrases[4]).tokens', [267, 32, 240, 159, 144, 136, 266])
  expect('tokenize("abab",0).tokens', [97, 98, 97, 98])
  expect('phrases.every(t=>tokenize(t).restored===t)', true)
  expect('tokenize("\\uFEFFкот 🐈").restored', '\uFEFFкот 🐈')
  expect('bigram("пёс","ест").p', 1 / 6)
  expect('perplexity(["пёс ест"])', 4.16, 0.0005)
  expect('perplexity(train)', 2.953, 0.0005)
  expect('perplexity(["пёс играет"])', null)
  expect('decoder(0).predictions[0].h', [2, 0, 1])
  expect('decoder(1).predictions[1].h', run('decoder(0).predictions[1].h'))
  expect('decoder(0).g[0][0]+decoder(0).g[1][0]+decoder(0).g[2][0]', 0)
  expect('origin(19)', [14, 14, 'Reuse'])
  expect('origin(24)', [20, 24, 'Reindex'])
  expect('origin(25)', [20, 24, 'Reuse'])
  expect('deep(seq).logits.at(-1)', [0.5116, -0.5116, 0.25], 0.00005)
  for (let p = 1; p <= 5; p++) expect(`deep(seq.slice(0,${p})).logits`, run(`deep(seq).logits.slice(0,${p})`))
  console.log('Domains, course links, invariants, prefix causality and reference traces OK')
}

// Hand-worked first operations. Keep these out of the computation and rendering code.
if (!process.argv.includes('--partial')) {
  const yes = 'да',
    no = 'нет',
    pred = [1, 1, 0, 0],
    common = ['А · Книги выдают на 30 дней.']
  const rows = {
    1: [2, 3, 7, [3, 4], [9, 16], 2, 25, yes, 4, [5, 12, 4]],
    11: [[5, 14, 2], 4, [5, 8, 6], 16, 7, 7, [-2, 1], 9.61, [12, 4], -6],
    21: [0.6, -1.5, [-2, -4], 0.6, 0.1, 0.2, 9, 2, [1, 1, 0, 0], 12],
    31: [[2, 4, 6], 4, 2, 0.2, [2, 4, 6], 4, ['feature', 'target'], ['3.5', 'red'], yes, [1, 3, 8, 9]],
    41: [yes, 2, 3, 4, 3, yes, 9, 65, -6, [1, 4]],
    51: [[1, 2], 4, [0, 0], 2, 7, 1, 0.5, 0, [0, 1, 1], -0.5],
    61: [[1, 0, 0, 1], pred, pred, pred, pred, pred, pred, [1, 0], 1, 9],
    71: [[1, 2], 100, [1], 20, [0, 6], 0.3, 6, 1, [0.075, 0.0625], [0.5, 0.5]],
    81: [[0.25, 0.25], ['00', '11'], 0.3, -1, ['A', 'B', 'C'], [0, 0, 1], 3, 4, [1, 0, 0], [2, 4]],
    91: [[0, 0], 1.5, 1, 5 / 6, [0, 3], 2, 1, 3, [2, 3], [4, 6]],
    101: [[1, 25], [-1, 1], 1, [2, 8], 2, [2, 0, 2], 8, 5, [2, 2], 4],
    111: [4, 4, 8, [1, 4, 1], 7, [3, 5, 8], [2, 2], 6, [1, -1], 8],
    121: [[4, 4], [2, 1, 4], [1, 9], [21, 26, 11], -2, 1.8, [0.2, 0.004], 20, 4, 3],
    131: [
      -2,
      [
        [1, 0, -3],
        [4, 0, -6],
        [7, 0, -9],
      ],
      2,
      5,
      [4, 3, 3],
      1,
      [0, 1, 2, 3, 0],
      0.761594,
      [0, 0],
      0.5,
    ],
    141: [0.5, 2, [0, 1, 2], 0.761594, 1, [1, 1], ['а'], ['ab', 'ba', 'ab'], ['ab'], 'привет'],
    151: [
      2,
      ['кот', 'пёс'],
      yes,
      1,
      [0.8, 0.2, 0.1],
      'кот',
      4,
      [0.693147, 0.693147],
      0.693147,
      [0.5, 0.8, 1],
    ],
    161: [yes, [yes, yes], 1, 0, ['В', 'А', 'Б'], 1, [1, 0, 0], [1, 1, 4], [0.5, 0, 0], 3],
    171: [
      [0, 0],
      [0.2, 0.3, 0],
      [0.25, 1.25],
      [0.8, 0.6, 0],
      [1, 1],
      2,
      [-2, 3],
      [2, 0],
      [1, 2, 3, 7, 8, 9, 13, 14, 15],
      [1 / 3, 1 / 3, 1 / 3],
    ],
    181: [3, [0.25, 1.25, 1.25], 104 / 3, 3, [0, 0], 1001, [1, 2], 2, [0.99998, -0.99998], [0, 1]],
    191: [[1, 1], 2, 0.5, [1, 9], 0, 2, 1.414214, 0.5, 1, [0, 1]],
    201: [
      1,
      0.2,
      63.5,
      common,
      common,
      'Б · Для редких изданий срок сокращён до 7 дней.',
      0.1,
      [no, yes],
      [1, 0],
      -0.42,
    ],
    211: [-0.56, 0.5, 5, 2, 3, 4, -0.03, 1, [yes, no, no], 1],
    221: [2, 0.8, [1, 0], 9, 1, ['2', '1'], 'v1', 2, 'v1', 3],
    231: ['prediction', [2, 4, 6], '2', 0.1, [1, 2], 2, [1, 0, 1], 95, -0.1, no],
    241: [[4, 0], [0, 1], [0, -0.6], [0.75, 0.25], [-0.1, -0.4], 24, 24, 8, 3, 0],
    251: [[2, 1], 0.16, ['a', 'b', 'a'], 1.4, [11, 12, 13], [2, 3], [1, 3], 20, [3.5, 4.5, 4], 0],
    261: [[1, 2], 18, 1, [14, 14, 'Reuse'], 5, 0.1, [0, 0, 1, 1], 16, [2, 4], no],
    271: [[4.9, 5.1], [1, 5, 0], [4.9, 1.9, 0.2, 5.1], 1.9, [1, 3], [1, 2], [2, 6], [0.6, 7 / 30], 0.32, 2],
    281: [6, 1, [1, -1], 0.081093, 3, 9, 3, 0.5, 8, 6],
    291: [4, 2, 0, 90, [2, 3], [4, 2, 1], 'БВГ', 0.625, 0, 1.098612],
    301: [[0.6, 0.9, 1], 5, [0.8, 0.2], [0, 1, 0], 0.5, [0.8, 0.2], [1.5, 0.5], 0.5, yes, ['красный', 'R']],
    311: [8, -1, 0.375, [0.8, 0.4], [2, 6], [5, 15, 10], 6, ['А', 'Б', 'Б', 'Б'], 10, [0, 2, 0]],
    321: [[0, 1.098612], 2, [0.75, 0.25], [6, 3], [1, 2, 7, 3], 3, [6, 6], 16, 1 + 1 / 256, 0.25],
    331: [1, 3, 3, 120, [0, 1], 8, [0.9, 0.1], 2, 9, 0.75],
    341: [0, [2, 5], [0, 1.098612], [2, 2], 3, [0, 2], 10, [0.6, 0.8], [yes, yes, yes], [1, 2]],
    351: [[6, -2], 2, 'первая больше', 1, [1, 2], 1, 10, 1, 3, ['add', '2', '3']],
    361: [[5, 9], [2], 'А', 4, 3, no],
    901: [[1, -3], no, 5],
  }
  let n = 0
  for (const [index, values] of Object.entries(rows))
    values.forEach((v, j) => {
      let i = Number(index) + j,
        t = labs[i]
      assert.ok(close(t.run(t.inputs[0])[0], v), `first intermediate ${i}`)
      n++
    })
  assert.equal(n, 369)
  assert.ok(close(run('ppo(.7).raw'), [0.9205, 1]))
  assert.equal(fmt(run('ppo(.7).cut')), fmt([false, true]))
  assert.equal(fmt(run('ppo(.3).cut')), fmt([true, false]))
  console.log(n, 'intermediate states OK')
}

assert.equal(labs[7].run(0)[1], 'направления нет')
for (const [id, t] of Object.entries(labs)) {
  if (run('ranges[' + id + ']')) for (let x of t.inputs) assert.ok(run('free(' + id + ',"v' + x + '")'), id)
}

for (const file of ['questions', '../components/diagrams']) load(file)
const { prompts, checkpoints } = run('({prompts,checkpoints})')
assert.deepEqual(Object.keys(prompts), Object.keys(inventory.course))
assert.equal(new Set(Object.values(prompts).map((t) => t.question)).size, 369)
for (let [n, t] of Object.entries(prompts)) {
  assert.ok(t.question.endsWith('?') && t.idea.length > 55, n)
}
for (const [, ids] of inventory.groups) assert.ok(checkpoints[ids.at(-1)])
for (const [id, t] of Object.entries(checkpoints)) {
  assert.equal(t.length, 5, id)
  assert.notEqual(t[1], t[2])
  assert.ok(inventory.course[id])
}
const start = run('fitLine(0)')
assert.equal(start.gw, -28)
assert.equal(start.gb, -10)
assert.equal(start.loss, 33)
assert.ok(close(start.next, [0.56, 0.2]))
const second = run('fitLine(1)')
assert.ok(close(second.rows[3], [3, 7, 1.88, -5.12, -6.144, -2.048]))
const trained = run('fitLine(3000)')
assert.ok(close([trained.w, trained.b], [2, 1]))
assert.ok(trained.loss < 1e-12)
assert.ok(close(run('causal(2)[3]'), [0.73554154, 0.73554154, 0.5]))
assert.equal(run('counts(.7).p'), 1)
assert.equal(run('counts(.7).r'), 0.5)
assert.equal(run('counts(.3).p'), 2 / 3)
assert.equal(run('counts(.3).r'), 1)
assert.equal(run('tokenize("кот играет").tokens.length'), 11)
assert.equal(run('tokenize("🐈 спит").tokens.length'), 5)
// Compare the static chart with the actual UTF-8 bytes and learned token boundaries.
const [, phrases151, bytes151, tokens151] = inventory.course[151].example
const texts151 = phrases151.split(':')[1].split(';')
assert.deepEqual(bytes151.split('#')[1].split(',').map(Number), texts151.map(text => Buffer.byteLength(text)))
assert.deepEqual(tokens151.split('#')[1].split(',').map(Number), texts151.map(text => run(`tokenize(${JSON.stringify(text)}).tokens.length`)))
// In 156 all three examples have the same signed margin. Project the vector
// update onto the fixed classifier to check the chart without training a table.
let margin156 = 0
for (let epoch = 0; epoch < 100; epoch++) margin156 += 0.2 * 0.69 / (1 + Math.exp(margin156))
assert.deepEqual(inventory.course[156].example[3].split('#')[1].split(',').map(Number),
  [Math.LN2, Math.log1p(Math.exp(-margin156))].map(loss => +loss.toFixed(4)))
console.log('Introductions, section problems, regression, attention, thresholds and token counts OK')

// Release 1214 fixtures, computed separately from the browser implementation.
ctx.URL = URL
for (let file of [
  'deepseek',
  '../components/architecture',
  'sources',
  '../components/figures',
  '../components/atlas',
  '../components/plates',
  'examples',
  '../components/worked',
  '../components/routes',
  'readings',
  'notes',
  'transfer',
  'practice',
  'projects',
  '../components/workshop',
  '../components/prediction',
  '../components/guidebook',
])
  load(file)
const { ds, architecture } = run('({ds,architecture})')
const equalValues = (a, b) => assert.equal(fmt(a), fmt(b))
equalValues(
  ds.prompt(0).rows.map((t) => t.n),
  [0, 128803, 7725, 2825, 8994, 23493, 33, 128804, 128822],
)
equalValues(
  ds.prompt(2).rows.map((t) => t.n),
  [0, 128803, 129264, 271, 7725, 2825, 8994, 23493, 33, 128804, 128822],
)
equalValues(ds.vision(), { patch: 42, side: 14, cells: 196, span: 212 })
equalValues(
  [0, 1, 2, 3].map((p) => ds.prompt(p).T),
  [9, 9, 222, 32768],
)
for (const [l, expected] of [
  [1, [6145177, 135836708, 268535832]],
  [14, [13564020, 135921241, 270519460]],
]) {
  const h = ds.hashes(l, 0).rows,
    changed = ds.hashes(l, 1).rows
  equalValues([h[0].index, h[8].index, h[16].index], expected)
  for (const [j, row] of h.entries()) {
    assert.equal(row.index === changed[j].index, j < 8)
    assert.ok(row.index >= row.base && row.index < row.base + row.p)
  }
  assert.equal(h.at(-1).p + h.at(-1).base, l === 1 ? 384006168 : 384016682)
}
for (let l = 0; l < 40; l++) {
  for (const t of [1, 2, 3, 9, 127, 128, 129, 222, 1024, 1025, 32768]) {
    const a = ds.memory(l, t)
    const key = l < 2 ? '—' : l < 8 ? 2 : l < 14 ? 8 : l < 20 ? 14 : 20
    const ix = l < 20 ? key : Math.floor(l / 4) * 4
    equalValues([a.kv, a.ix], [key, ix])
    assert.equal(a.g, l < 2 ? 0 : l < 20 ? Math.floor(t / 2) : t)
    assert.equal(a.take, Math.min(512, a.g))
    assert.ok(a.seen <= 640)
    assert.equal(a.left + a.local, t)
    assert.equal(ds.memory(l, t + 128).slot, a.slot)
    for (let j = 0; j < 32; j++) {
      const v = ds.rope(l, t - 1, j)
      assert.ok(Math.abs(v.x * v.x + v.y * v.y - 1) < 1e-12)
    }
  }
}
assert.equal(ds.rope(0, 8, 0).a, 8)
assert.ok(close(ds.rope(0, 8, 16).a, 0.08))
assert.ok(close(ds.rope(2, 8, 31).omega, 160000 ** (-62 / 64) / 16))
assert.ok(close(ds.pool(0).y, [5, 4]))
assert.ok(close(ds.pool(1).y, [4, 4]))
equalValues(ds.shortlist(0).chosen, [1, 2])
equalValues(ds.shortlist(1).chosen, [4, 5])
const attn = ds.attention(true, 0)
assert.ok(close(attn.weights, [0.4, 0.2, 0.2, 0.2]))
assert.ok(close(attn.parts, [0.8, 0.8, 1.2, 0]))
assert.ok(close(attn.y, 2.8))
assert.ok(close(attn.out, [5.8, 6.4, 5.8, 6.4]))
assert.ok(close(ds.attention(true, 1).y, 14 / 6))
assert.ok(close(ds.attention(false, 0).y, 2))
assert.ok(close(ds.experts(0).y, 4.2897636))
assert.ok(close(ds.experts(1).y, 2.09658787))
equalValues(
  [0, 1, 2, 3].map((n) => ds.choose(n).winner),
  [0, 0, 1, 1],
)
assert.ok(close(ds.choose(1).prob, [0.66524096, 0.24472847, 0.09003057]))
assert.ok(close(ds.choose(2).prob, ds.choose(1).prob))
equalValues(
  [0, 1, 2].map((n) => ds.verify(n).output),
  [[3, 8], [8], [3, 4, 5, 6, 7, 9]],
)
assert.equal(architecture.last, 21)
console.log('DeepSeek-V4.1-Flash-1214 architecture fixtures, all 40 layers OK')
equalValues(ds.parts, [1323832320, 472050891448, 275119961016, 485268480, 14225362530])
assert.equal(
  ds.parts.reduce((n, x) => n + x),
  763205315794,
)
assert.equal(ds.blocks[0], 13754511990)
assert.equal(ds.blocks[14], 112230825718)
assert.equal(ds.blocks[20], 13762606326)
assert.equal(ds.blocks[24] - ds.blocks[25], 5406720)

// The printed second cases are static exercises, separate from the sliders.
const secondCases = run('extraExamples')
assert.equal(secondCases.size, 369)
assert.equal(new Set([...secondCases.values()].map(([q]) => q)).size, 369)
for (const n of Object.keys(inventory.course)) {
  const fields = secondCases.get(+n)
  assert.equal(fields?.length, 3, n)
  assert.ok(fields[0].includes('?') && fields.every((t) => t.length >= 18 && !/[<>]/.test(t)), n)
}
function checkPrinted(id, value, precision = 0) {
  const number = value.toFixed(precision).replace('.', ',').replace('-', '−')
  assert.ok(secondCases.get(id).slice(1).join(' ').includes(number), `${id} missing ${number}`)
}
checkPrinted(11, 2 * 0 + 3 * 2)
checkPrinted(17, 2 * 0.8 - 3 * 1.3, 1)
checkPrinted(55, 1 - 0.1 * 2 * (1 - 5), 1)
checkPrinted(57, -Math.log(0.01), 3)
checkPrinted(58, 1 / (1 + Math.exp(-2)), 3)
checkPrinted(66, 2 / (1 / 0.2 + 1 / 0.8), 2)
checkPrinted(104, (4 + 5 + 20) / 3, 2)
checkPrinted(131, 3 - 0.1 * (0.8 + 1), 2)
checkPrinted(141, 0.75 * 0.8 - 0.25 * 0.4, 1)
checkPrinted(172, 100 / (2 * Math.E + 1), 1)
checkPrinted(173, (2 + 6 + 100) / 3)
checkPrinted(178, 2 / Math.sqrt(4))
checkPrinted(186, 1 / (1 + Math.exp(-1)), 3)
checkPrinted(203, Math.round(0.24 / 0.1) * 0.1, 1)
checkPrinted(211, (4.6 - 0.6 * 0.5) / 0.8, 3)
checkPrinted(261, (3 / 4) * 1.5 * 4, 1)
checkPrinted(266, 2 * (1 - 0.1 * 0.2), 2)
checkPrinted(293, (0.1 * (1 + Math.cos(Math.PI * 0.25))) / 2, 4)
checkPrinted(298, (4 * (0.1 + 0.025)) / 2, 2)
checkPrinted(324, 0.3 / (0.5 + 0.3), 3)
checkPrinted(341, 2 * Math.tanh(2), 3)
checkPrinted(346, 2 * 3 + 0.3 * 3, 1)
checkPrinted(903, Math.abs(14 - 6 - 5))
assert.deepEqual(run('deep(prefixRuns[0]).logits[3]'), run('deep(prefixRuns[2]).logits[3]'))
assert.notDeepEqual(run('deep(prefixRuns[0]).logits[4]'), run('deep(prefixRuns[2]).logits[4]'))
console.log('369 additional exercises, spot checks and DeepSeek prefix comparison OK')

// The input trace is tested above. Check how it reaches the actual drawing too.
const { figures, figureSources } = run('({figures,figureSources})')
const courseIds = Object.keys(inventory.course).map(Number)
assert.equal(figureSources.size, courseIds.length)
assert.equal(figures.specs.size, courseIds.length)
let renderedCases = 0
for (const i of courseIds) {
  const sources = figureSources.get(i)
  assert.ok(sources.length, i)
  for (const s of sources) assert.equal(new URL(s).protocol, 'https:', s)
  const plots = new Set(),
    range = run('ranges[' + i + ']')
  for (const k of [0, 1, 2, ...(range ? ['v' + range[0], 'v' + range[1]] : [])]) {
    const body = figures.html(i, k)
    const drawing = body.match(/<svg[\s\S]*?<\/svg>/)[0]
    assert.match(drawing, /<(path|rect|circle|ellipse)\b/, i)
    assert.doesNotMatch(drawing, /="[^"]*(?:NaN|Infinity|undefined)/, i)
    assert.match(body, /aria-label="[^"]+"/, i)
    assert.ok(body.includes(`#${i}/compare/0/${k}`))
    plots.add(drawing)
    renderedCases++
  }
  assert.ok(plots.size > 1, `Figure ${i} does not react`)
}
const picture = (id, k) => [...figures.html(id, k).matchAll(/<text [^>]+>(.*?)<\/text>/g)].map((m) => m[1])
function hasLabels(id, k, ...expected) {
  const labels = picture(id, k)
  for (const v of expected) assert.ok(labels.includes(String(v)), `${id} ${k} missing ${v} among ${labels}`)
}
hasLabels(1, 1, '[1, 2] · [−2, 1] = 0')
hasLabels(3, 0, 'По осям 7   ·   прямо 5')
hasLabels(11, 1, 10, 14, 2, 26)
hasLabels(12, 0, 'a = 2    b = 1')
hasLabels(14, 1, 'Наклон отрезка 6.1')
hasLabels(21, 1, 'Вес   0 → 7.2 → −2.88')
hasLabels(27, 0, 9, 18)
hasLabels(68, 1, 'Площадь под линией = 0.75')
hasLabels(80, 0, 'Доля плюсов → энтропия, бит')
hasLabels(116, 1, 'Граница при входе 2.5')
hasLabels(132, 0, '−3', '−9')
hasLabels(149, 1, '␣', 97, 32, 98)
hasLabels(171, 0, '50 %')
hasLabels(173, 2, '≈0.264', '≈0.471', '×')
hasLabels(186, 0, 1001, '−1', '≈0.269', '≈0.731')
hasLabels(193, 0, 'Признак → оценка после обновления')
hasLabels(195, 1, 'Конец [0, 1] · угол ≈1.571 рад')
hasLabels(203, 1, '≈−0.504')
hasLabels(238, 1, 'От 1 до 100   ·   синие 22 нс, светлые 80 нс')
hasLabels(243, 0, 0, 0.6)
hasLabels(263, 0, '3', '8')
hasLabels(300, 1, '90 %', '10 %')
hasLabels(331, 0, '0 · блок 0')
hasLabels(347, 1, 1.1)
for (let layer = 0; layer < 40; layer++) {
  const actual = labs[264].run(layer)
  assert.equal(actual[2], layer < 2 ? 0 : layer < 20 ? 2 : 5)
  if (layer < 2) hasLabels(264, 'v' + layer, 'Слой ' + layer + ' · только локальное окно')
  else {
    const kv = layer < 8 ? 2 : layer < 14 ? 8 : layer < 20 ? 14 : 20
    const idx = layer < 24 ? kv : 4 * Math.floor(layer / 4)
    hasLabels(264, 'v' + layer, 'KV · ' + kv, 'Адреса · ' + idx)
  }
}
console.log(`${courseIds.length} figures, ${renderedCases} inputs, chart labels and 40 memory routes OK`)

if (process.argv.includes('--figures-full')) {
  let total = 0
  for (const [key, [lo, hi, step]] of Object.entries(run('ranges'))) {
    const i = +key,
      compute = labs[i].run,
      plot = figures.specs.get(i)
    for (let j = 0; j <= Math.round((hi - lo) / step); j++) {
      const x = +(lo + step * j).toFixed(3)
      const drawing = plot.draw(x, compute(x), i, compute)
      assert.doesNotMatch(drawing, /NaN|undefined|Infinity|(?:width|height|r)="-/, `figure ${i} at ${x}`)
      total++
    }
  }
  console.log(`Full slider drawing grid ${total} OK`)
}

// Hand-computed products from lessons 010, 011, 167. Check the highlighted
// factors as well as the final result, including a non-square product.
const math = run('courseMath')
const plainText = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')
for (const [j, expected] of [
  '1 × 5 + 2 × 7 + 2 × 1 = 21',
  '1 × 6 + 2 × 8 + 2 × 2 = 26',
  '1 × 1 + 2 × 2 + 2 × 3 = 11',
  '3 × 5 + 4 × 7 + 1 × 1 = 44',
  '3 × 6 + 4 × 8 + 1 × 2 = 52',
  '3 × 1 + 4 × 2 + 1 × 3 = 14',
  '2 × 5 + 1 × 7 + 3 × 1 = 20',
  '2 × 6 + 1 × 8 + 3 × 2 = 26',
  '2 × 1 + 1 × 2 + 3 × 3 = 13',
].entries())
  assert.ok(plainText(math.sample(11, j)).endsWith(expected))
assert.ok(plainText(math.sample(10, 1)).includes('3 × 5 + 4 × 6 + 1 × 2 = 41'))
assert.ok(plainText(math.sample(167, 2)).includes('1 × 1 + 0 × 2 + 1 × 3 = 4'))
assert.ok(
  plainText(
    math.product(
      [[1, 2, 3]],
      [
        [0, 3, 1, 1],
        [2, 1, 3, 4],
        [0, 2, 1, 2],
      ],
      1,
    ),
  ).includes('1 × 3 + 2 × 1 + 3 × 2 = 11'),
)
assert.equal((math.sample(11, 0, { visible: 0, trace: false }).match(/>[?]</g) || []).length, 9)
assert.match(math.value([1, 4], String, [1, 3], true), /mx-new">4/)
assert.equal(math.value([[1], [2, 3]], String), '')
for (const work of ['4 − 1 = 3', '2 × 7 = 14', '6 ÷ 3 = 2', '1 + 2 = 3', '−2 + (−3) = −5']) {
  const fromGrid = math.grid([work.split(' ')])
  assert.equal(plainText(fromGrid), work)
  assert.ok(fromGrid.includes(math.calculation(work)))
  assert.ok(math.text(`Шаг: ${work}.`).includes(math.calculation(work, true)))
  assert.match(fromGrid, /class="mx-answer"/)
}
assert.match(math.text('Вход [1, 2, 3]'), /data-kind="vector"/)
assert.match(math.text('[[1,2,3],[4,5,6],[7,8,9]]'), /data-kind="matrix"/)
assert.equal(math.text('Индекс C[1, 2], дата 2026-01-03'), 'Индекс C[1, 2], дата 2026-01-03')
assert.doesNotMatch(math.calculation('1 + 2 < 4 <img src=x>'), /<img/)
assert.equal(
  plainText(
    math.grid([
      ['3 × 4', '2 × 5'],
      ['12', '10'],
    ]),
  ),
  '3 × 4 → 12 2 × 5 → 10',
)
console.log('Shared arrays, matrices and calculations OK')

// Graph fixtures: use numbers calculated by hand or by the corresponding
// standalone Rust programs. equalValues compares to five decimal places.
const charts = run('atlas')
const chartStats = { specific: 0, curve: 0, comparison: 0 }
for (const id of courseIds) {
  const html = charts.render(id)
  const { defaults } = charts.spec(id)
  const style = charts.studies.has(id) ? 'specific' : defaults.length ? 'curve' : 'comparison'
  chartStats[style]++
  assert.ok(html.includes(`data-atlas="${id}"`))
  assert.doesNotMatch(html, /undefined|(?:x|y|points|width|height|d|style)="[^"]*(?:NaN|Infinity)/, id)
  assert.match(html, /class="at-map|<svg/, `lesson ${id}`)
  if (defaults.length) {
    assert.ok(html.includes('data-at='))
    assert.equal(
      charts.render(
        id,
        defaults.map(() => 1e10),
      ),
      html,
      'out-of-range selection ' + id,
    )
  } else {
    assert.equal((html.match(/class="at-shape"/g) || []).length, 2)
    assert.match(html, /class="course-table at-table"/)
    const drawings = [...html.matchAll(/<svg[\s\S]*?<\/svg>/g)]
    assert.notEqual(drawings[0][0], drawings[1][0], id)
    assert.match(html, /class="at-changed"/, id)
  }
}
const measured = (id, state) =>
  charts
    .render(id, state)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
for (const [y, cov, r] of [
  [[2, 4, 6], 2, 1],
  [[-2, -4, -6], -2, -1],
  [[20, 40, 60], 20, 1],
  [[4, 4, 4], 0, null],
]) {
  const result = charts.covariance([1, 2, 3], y)
  equalValues([result.dx, result.cov, result.r], [[-1, 0, 1], cov, r])
}
assert.equal(charts.covariance([-3, -2, -1, 0, 1, 2, 3], [9, 4, 1, 0, 1, 4, 9]).r, 0)
equalValues(
  charts.multiply(
    [
      [1, 2, 2],
      [3, 4, 1],
      [2, 1, 3],
    ],
    [
      [5, 6, 1],
      [7, 8, 2],
      [1, 2, 3],
    ],
  ),
  [
    [21, 26, 11],
    [44, 52, 14],
    [20, 26, 13],
  ],
)
assert.match(measured(3, [0]), /L₁ = 3 \+ 4 = 7 L₂ = √\(9 \+ 16\) = 5/)
assert.match(measured(12, [0]), /\(2, 1\) · одна точка/)
assert.match(measured(12, [2]), /Общих точек нет/)
assert.match(measured(14, [3, 0, 0]), /7 \/ 1 → 7/)
assert.match(measured(18, [3, 0, 2]), /0 \/ 2 → 0/)
assert.match(measured(22, [1]), /−0.65 0.65/)
assert.match(measured(123, [3, 3, 1]), /0.0012 \/ 0.0002 → 6/)
assert.match(measured(11, [19, 1]), /C\[2, 3\].* = 4 /)
assert.match(measured(11, [19, 2]), /C\[2, 3\].* = 3 /)
assert.match(measured(17, [1, 0.1]), /0\.4 −0\.6 3\.04/)
assert.match(measured(55, [1]), /ŷ = 0\.56 × x \+ 0\.2 /)
assert.match(measured(107, [45, 0]), /5 из 10 .*50 %/)
assert.match(measured(157, [1, 0]), /3 \+ 0\) \/ 4 = 0.75/)
assert.match(measured(202, [2, 0]), /ΔW\[0, 0\] = −2 × \(1\) \+ 0 × \(−1\) = −2/)
assert.match(measured(264, [25]), /Глобальные KV 20 Индексы 24 /)
assert.match(measured(277, [2, 0]), /Числитель \/ сумма → 4.5/)
assert.match(measured(339, [3]), /3 × 3 \+ 3 × 2 = 15/)
const patch = charts.convolutionData(0, 1, 0)
equalValues(patch.patch(0, 0), [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
])
equalValues(
  [patch.out[0][0], patch.n, charts.convolutionData(0, 1, 1).n, charts.convolutionData(3, 2, 0).n],
  [-8, 6, 8, 3],
)
assert.equal(charts.convolutionData(3, 2, 0).out[0][0], 9)
equalValues(charts.stable([-Infinity, -Infinity]), [0, 0])
equalValues(charts.stable([1001, 1001, -Infinity]), [0.5, 0.5, 0])
const causal = charts.attentionData(0, 1, 1)
equalValues(causal.weights[1].slice(0, 3), [0.35954252, 0.64045748, 0])
equalValues(causal.out[2], [0.73554154, 0.73554154, 0.5])
for (const mask of [0, 1, 2])
  for (const t of [0.5, 1, 2]) {
    const base = charts.attentionData(mask, t, 1),
      edited = charts.attentionData(mask, t, 3)
    equalValues(edited.weights, base.weights)
    base.weights.forEach((row, i) => {
      assert.ok(Math.abs(row.reduce((x, v) => x + v, 0) - 1) < 1e-12)
      row.forEach((v, j) => assert.equal(v === 0, mask !== 1 && (i < j || (mask === 2 && i - j >= 3))))
      equalValues(edited.out[i], [base.out[i][0], base.out[i][1] * 3, base.out[i][2]])
    })
  }
// Reference token IDs from l148's BytePairEncoding, including an unseen cat.
const pairModel = charts.trainPairs(['кот спит', 'кот ест', 'пёс спит'], 24)
assert.equal(pairModel.rules.length, 22)
equalValues(pairModel.encode('кот 🐈 спит'), [267, 32, 240, 159, 144, 136, 266])
equalValues(pairModel.encode('кот играет'), [274, 184, 208, 179, 209, 128, 208, 176, 208, 181, 256])
const repeated = charts.trainPairs(['мама мыла', 'мама дома', 'мама мыла'], 16)
equalValues(repeated.rules[0].slice(0, 2), [208, 176])
equalValues(repeated.encode('мама мыла'), [266])
// l119 prints four decimal places, using its own approximation of exp.
const trainedXor = charts.xorNetwork(20000)
for (const [x, y, reference] of [
  [0, 0, 0.0117],
  [0, 1, 0.9865],
  [1, 0, 0.989],
  [1, 1, 0.0105],
]) {
  assert.ok(Math.abs(trainedXor.forward(x, y)[2] - reference) < 0.00005)
}
assert.match(measured(166, [0]), /≈0.82/)
assert.match(measured(166, [1]), /≈0.58/)
assert.match(measured(166, [2]), /Нет совпадений/)
assert.match(measured(166, [2]), /Косинус не определён/)
assert.deepEqual([...charts.searchDocuments('пирог').score], [null, null, null])
assert.deepEqual([...charts.searchDocuments('   ').results], [])
assert.deepEqual([...charts.searchDocuments('матрица модель').results], [1, 2])
const combinedQuery = charts.searchDocuments('модель данные cargo матрица числа строки')
assert.deepEqual([...combinedQuery.results], [2, 1, 0])
equalValues(combinedQuery.score, [1, 2, 3].map(n => n / Math.sqrt(18)))
console.log('Inline graphs and numeric fixtures OK', chartStats)

// Additional plates use independent examples, experiment inputs and course
// stories. Verify the three sources separately, including non-default choices.
const { plates, traces, workedExamples, dependence, routePlots, modelPlots, stories } = run(
  '({plates,traces,workedExamples,dependence,routePlots,modelPlots,stories})',
)
const visibleGeometry = (body, tag) => {
  assert.doesNotMatch(
    body,
    /(?:x|y|cx|cy|x1|y1|x2|y2|r|width|height|points|d|textLength)="[^"]*(?:NaN|undefined|Infinity)|(?:width|height|r|textLength)="-/,
    tag,
  )
  assert.match(body, /<(svg|table)\b|<course-math data-kind="(?:matrix|vector)"[^>]*>.*class="mx-array"/s, tag)
}
let numeric = 0,
  localRuns = 0,
  routeCases = 0
assert.equal(workedExamples.examples.size, courseIds.length)
for (const i of courseIds) {
  const { inputs, labels } = labs[i]
  visibleGeometry(workedExamples.draw(i), 'Worked example ' + i)
  const data = dependence.describe(i)
  visibleGeometry(dependence.render(i), 'Associations ' + i)
  if (data.matrix) {
    numeric++
    const { matrix } = data
    matrix.forEach((row, j) => {
      assert.ok(close(row[j], 1))
      row.forEach((n, t) => {
        assert.ok(Number.isFinite(n) && Math.abs(n) <= 1 + 1e-10)
        assert.ok(close(n, matrix[t][j]))
      })
    })
  } else {
    assert.equal(data.sets.length, labels.length)
    for (const row of data.sets) assert.equal(row.length, inputs.length)
  }
  for (const x of inputs) {
    assert.ok(traces.neighbors(i, x).includes(x))
    const block = traces.charts(i, x) + traces.trial(i, x) + traces.lesson(i, x) + traces.probe(i, x)
    visibleGeometry(block, 'Trace ' + i + ' ' + x)
    localRuns++
  }
  if (!stories[i]) continue
  const story = stories[i]
  for (const k of story.options.length > 100 ? [0, 14, 199, 338, 504, 599] : Array.from(story.options.keys())) {
    const panels = routePlots.render(i, k)
    for (let s = 1; s <= story.steps; s++) visibleGeometry(panels[s] || '', `Story ${i} stage ${s} case ${k}`)
    routeCases++
  }
}
equalValues(workedExamples.examples.get(1).values, [6, -6, 0])
equalValues(workedExamples.examples.get(55).values, [0, -8])
equalValues(workedExamples.examples.get(260).values, [1, -0.5])
equalValues(traces.neighbors(55, 2), [1.8, 1.9, 2, 2.1, 2.2])
equalValues(dependence.describe(55).matrix[0].slice(0, 2), [1, 1])
assert.ok(close(dependence.describe(55).matrix[0][5], -1))
assert.match(dependence.render(55, [0, 5]), /x и Y5 · r −1/)
equalValues([-4, 0, 4].map(plates.signedGate), [0.11920292, 0.5, 0.88079708])
assert.match(charts.render(260, [151, 4, 0]), /≈−0.8808/)
assert.match(measured(260, [121, 0, 0]), /M\[7, 9\] = 2/)
assert.match(charts.render(260, [121, 0, 1]), /Добавка<\/small><b>0<\/b>/)
// Fourteen future positions in a length-16 row. With the incorrect mask
// their share is 14 / (2e + 14). With no mask it is 14/16.
assert.match(routePlots.render(173, 4)[2], /≈0.7203/)
assert.match(routePlots.render(173, 3)[2], /0.875/)
assert.doesNotMatch(routePlots.render(173, 2)[2], /0.875|0.7203/)
assert.match(routePlots.render(149, 0)[4], /Байты в двоичной записи/)
for (const p of [0, 1, 2, 3]) {
  for (const l of [0, 1, 14, 25, 39]) {
    for (let s = 1; s <= 21; s++)
      for (let o = 0; o < 11; o++) {
        const k = l + p * 40 + o * 160
        if (run(`architecture.parse(${s},${k}).k`) !== k || (s === 4 && o)) continue
        visibleGeometry(modelPlots.stage(s, l, p, o), 'DeepSeek ' + [s, l, p, o])
        if (s === 5) visibleGeometry(modelPlots.byNgram(l, p, o), 'Engram ' + [l, p, o])
      }
  }
}
assert.equal(modelPlots.activeFragment(0, 0).p, 8)
assert.equal(modelPlots.activeFragment(2, 8).w, 212)
assert.match(modelPlots.byNgram(14, 0, 0), /13564020/)
console.log(
  'Worked examples, experiment traces, story scenarios and Pearson matrices OK',
  workedExamples.examples.size,
  localRuns,
  routeCases,
  numeric,
)

// Every lesson owns a worked example, an explanation of its limits and a
// stable bibliography target. Network access is not part of this test.
const { guidebook, readings, studyNotes } = run('({guidebook,readings,studyNotes})')
const { prediction, transferCases } = run('({prediction,transferCases})')
const numbered = courseIds.filter((id) => id < 900)
const { workshop, sectionProjects } = run('({ workshop, sectionProjects })')
assert.equal(sectionProjects.size, 32)
for (const [, ids] of inventory.groups.slice(0, 32)) {
  const end = ids.at(-1)
  const item = sectionProjects.get(end)
  assert.ok(item, 'missing project at ' + end)
  for (const id of ids) {
    assert.ok(guidebook.intro(id).includes(item.title), id)
    const card = workshop.projectCard(id)
    assert.ok(card.includes(`data-project="${end}"`), id)
    assert.equal(card.includes('data-do="check"'), id === end)
    assert.ok(!card.includes(item.calculation))
  }
  assert.equal(workshop.assess(item, String(item.answer).replace('.', ',')).ok, true)
  assert.ok(workshop.assess(item, String(item.trap)).message.includes(item.diagnosis))
  for (const raw of ['', 'NaN', '0x10', '1,2.3', '3 мс']) assert.ok(!workshop.assess(item, raw).ok)
}
console.log('32 project briefs, route order, solutions and error feedback OK')
assert.equal(transferCases.size, numbered.length)
assert.equal(new Set([...transferCases.values()].map((item) => item.question)).size, numbered.length)
const practice = run('practice')
const practiceOrder = Array.from(inventory.groups).flatMap(([, ids]) => ids).filter(id => id < 900)
assert.deepEqual([...practice.keys()], practiceOrder, 'one calculation per numbered lesson in route order')
for (const field of ['question', 'diagnosis', 'hint', 'calculation'])
  assert.equal(new Set([...practice.values()].map(item => item[field])).size, numbered.length, field)
for (const [id, item] of practice) {
  const html = guidebook.recap(id)
  assert.ok(html.includes(`data-number="${id}"`) && html.includes(ui.esc(item.question)), id)
  assert.ok(!html.includes(ui.esc(item.calculation)), `premature calculation ${id}`)
  assert.equal(workshop.assess(item, String(item.answer).replace('.', ',')).ok, true, id)
  assert.ok(workshop.assess(item, String(item.trap)).message.includes(item.diagnosis), id)
  assert.ok(!workshop.assess(item, '').ok, id)
}
console.log(practice.size, 'independent calculations and diagnostic hints OK')
assert.ok(workshop.assess(practice.get(64), '75 %').ok)
assert.match(workshop.assess(practice.get(64), '60%').message, /recall/)
assert.match(workshop.assess(practice.get(64), '6 / 8').message, /Переведи/)
assert.ok(workshop.assess(practice.get(17), '−1 / 10').ok)
assert.ok(workshop.assess(practice.get(17), '−0,3 / 3').ok)
assert.ok(workshop.assess(practice.get(17), '+.03 / −,3').ok)
assert.ok(!workshop.assess(practice.get(17), '-0.100000000000000001').ok)
assert.ok(!workshop.assess(practice.get(17), '-99999999999999999/1000000000000000000').ok)
assert.match(workshop.assess(practice.get(17), '1/0').message, /ноль/)
assert.ok(!workshop.assess(practice.get(62), '1%').ok)
assert.ok(workshop.assess(sectionProjects.get(70), '70%').ok)
for (const id of numbered) {
  const task = transferCases.get(id)
  const { forecast, rustReading } = inventory.course[id]
  assert.ok(rustReading?.file && rustReading.line > 0 && rustReading.answer, `Rust reading ${id}`)
  assert.equal(forecast.length, 2, `forecast count ${id}`)
  assert.ok(task && guidebook.intro(id).includes(`data-predict="${id}"`), id)
  assert.ok(guidebook.recap(id).includes(`data-transfer="${id}"`), id)
  assert.ok(!guidebook.recap(id).includes(task.reason), 'premature solution ' + id)
  for (const variant of [1, 2]) {
    const trial = prediction.trial(id, variant)
    assert.ok(trial.correct >= 0 && trial.correct < trial.options.length, `answer missing ${id}/${variant}`)
    if (trial.direct) {
      assert.equal(trial.options[trial.correct], String(trial.changed.at(-1)))
      assert.equal(new Set(trial.options).size, trial.options.length)
    }
    const hint = prediction.retry(id, variant, (trial.correct + 1) % trial.options.length)
    assert.match(hint, /data-reveal=/)
    assert.doesNotMatch(hint, /<table|undefined|Infinity|\[object Object\]/)
    const shown = prediction.solve(id, variant, trial.correct)
    const explanation = forecast[variant - 1]
    assert.ok(shown.includes(ui.esc(explanation)), `wrong forecast ${id}/${variant}`)
    assert.ok(!hint.includes(ui.esc(explanation)), `premature forecast ${id}/${variant}`)
    assert.doesNotMatch(shown, /undefined|Infinity|\[object Object\]/, String(id))
    assert.equal(trial.changed.length, labs[id].labels.length)
  }
}
// Reflection keeps every norm step; summands can differ while the final value agrees.
assert.equal(prediction.trial(2, 1).first, -1)
assert.equal(prediction.trial(1, 1).correct, 0)
assert.equal(prediction.trial(6, 1).first, 0)
assert.equal(prediction.trial(6, 1).correct, 1)
assert.equal(prediction.trial(3, 2).correct, 0)
assert.equal(prediction.trial(7, 1).correct, 2)
assert.equal(prediction.trial(244, 1).options.join(), '0,1')
assert.equal(prediction.trial(204, 2).options.join(), '7 дней,30 дней,неясно')
console.log(numbered.length, 'prediction pairs and independent transfer questions OK')
assert.equal(studyNotes.size, courseIds.length)
const usedSources = new Set()
for (const id of courseIds) {
  const { purpose, trace, lesson, refs } = studyNotes.get(id)
  const intro = guidebook.intro(id)
  assert.ok(intro.includes(`data-intro="${id}"`) && !intro.includes('gb-demo'))
  assert.ok(guidebook.recap(id).includes('gb-demo'))
  assert.ok(purpose && lesson && trace.includes(' → '), id)
  assert.ok(refs.length && new Set(refs).size === refs.length, id)
  const html = guidebook.references(id)
  assert.ok(html.includes('library.html#lesson-' + id))
  for (const key of refs) {
    usedSources.add(key)
    const source = readings.get(key)
    assert.equal(new URL(source.url).protocol, 'https:')
    assert.ok(html.includes(source.title) && html.includes(source.url))
  }
}
assert.equal(usedSources.size, readings.size)
assert.equal(new Set([...readings.values()].map((item) => item.url)).size, readings.size)
for (const field of ['purpose', 'trace', 'lesson'])
  assert.equal(new Set([...studyNotes.values()].map((item) => item[field])).size, courseIds.length)
// l141-25, gru_step(-0.2,0.8,±5). Compare intermediate paths too.
const retained = guidebook.gru(0.8, -0.2, -5)
const written = guidebook.gru(0.8, -0.2, 5)
equalValues(
  [retained.r, retained.arg, retained.c, retained.p, retained.next],
  [0.450166, 0.1601328, 0.158778, 0.00669285, 0.7957084],
)
equalValues([written.c, written.p, written.next], [0.158778, 0.99330715, 0.16306956])
assert.equal(guidebook.gru(0, 0, 0).next, 0)
const resetClosed = guidebook.gru(0.8, -0.2, 0, 0)
const resetOpen = guidebook.gru(0.8, -0.2, 0, 1)
equalValues([resetClosed.c, resetOpen.c], [-0.19737532, 0.53704957])
equalValues([resetClosed.old, resetOpen.old], [0.4, 0.4])
equalValues([resetClosed.next, resetOpen.next], [0.30131234, 0.66852478])
assert.ok(close(guidebook.mix(0.72, 0, 0.5).next, 0.36))
for (const q of [-5, 0, 5]) {
  const m = guidebook.gru(-0.75, 0.2, q)
  assert.ok(m.next >= Math.min(-0.75, m.c) && m.next <= Math.max(-0.75, m.c))
}
assert.match(measured(142, [4, 0, 6, 2]), /y\[2\] = 3 \+ 2 × 2 = 7/)
assert.match(measured(142, [40, 0, 6, 2]), /y\[2\] = 3 \+ 2 × 2 = 7/)
assert.match(measured(142, [40, 1, 6, 2]), /y\[2\] = 3 \+ 2 × 40 = 83/)
assert.equal(charts.render(142, [6, 2]), charts.render(142, [4, 0, 6, 2]))
console.log('Worked introductions, readings, GRU and causal filter OK', studyNotes.size, readings.size)

// Exact IDs from the five l251 fixtures. Decode bytes jointly across token boundaries.
const expectedIds = [
  [88847],
  [44196],
  [54745, 28089, 8341, 11, 11562, 78746, 0],
  [9468, 99, 222],
  [15339, 220, 1917],
]
assert.equal(guidebook.encoding.length, expectedIds.length)
for (const [i, [original, tokens]] of guidebook.encoding.entries()) {
  assert.deepEqual(
    Array.from(tokens, ([id]) => id),
    expectedIds[i],
  )
  const bytes = tokens.flatMap(([, part]) =>
    typeof part === 'string' ? [...new TextEncoder().encode(part)] : part,
  )
  assert.equal(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bytes)), original)
}
