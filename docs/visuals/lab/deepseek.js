// Exact dimensions from l264 and inference/config.json at the pinned release.
// Only shape arithmetic, token IDs and addressing use release data. No checkpoint weights.
const ds = (() => {
  const ref =
    'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/'
  const c = {
    ...config,
    q_lora_rank: 1280,
    o_groups: 8,
    o_lora_rank: 1024,
    index_n_heads: 32,
    index_head_dim: 128,
    moe_inter_dim: 2304,
    image_token_id: 129264,
    vision_n_heads: 16,
    vision_inter_dim: 2816,
    engram_num_embeddings: [384006168, 384016682],
    engram_n_heads: 8,
    engram_head_dim: 256,
    dspark_noise_token_id: 128799,
    dspark_markov_rank: 256,
    dspark_n_routed_experts: 128,
    dspark_n_activated_experts: 3,
    route_scale: 1.5,
    swiglu_limit: 10,
    rope_theta: 10000,
    compress_rope_theta: 160000,
    original_seq_len: 65536,
    rope_factor: 16,
    beta_fast: 32,
    beta_slow: 1,
  }
  function vision(px = 588) {
    const patch = px / c.vision_patch_size,
      side = ceil(patch / c.vision_downsample_ratio),
      cells = side ** 2
    return { patch, side, cells, span: cells + side + 2 }
  }
  // Verified via encoding.encode_case(thinking_mode="chat") and tokenize_prompt.
  // Third column is the ID from engram.build_compressed_token_map, before hashing.
  const entries = [
    ['Начало', 0, 0],
    ['User', 128803, 98615],
    ['К', 7725, 542],
    ['от', 2825, 2405],
    ['␣сп', 8994, 4356],
    ['ит', 23493, 18557],
    ['?', 33, 33],
    ['Assistant', 128804, 98616],
    ['</think>', 128822, 98634],
  ]
  function prompt(id) {
    const rows = entries.slice()
    if (id === 1) rows[6] = ['.', 16, 16]
    if (id === 2) rows.splice(2, 0, ['Кадр', c.image_token_id, null, vision().span], ['↵↵', 271, 174])
    if (id === 3) rows.splice(2, 0, ['…', null, null, 32768 - rows.length])
    let T = 0
    return {
      rows: rows.map(([t, n, h, w = 1]) => {
        const p = T
        T += w
        return { t, n, h, w, p }
      }),
      T,
    }
  }
  function memory(l, T) {
    const [kv, ix, mode] = origin(l),
      r = c.compress_ratios[l],
      g = r ? floor(T / r) : 0,
      local = min(T, c.window_size),
      take = min(g, c.index_topk)
    return { kv, ix, mode, r, g, local, take, left: T - local, slot: (T - 1) % c.window_size, seen: local + take }
  }
  // NgramHashState: the exact odd multipliers and consecutive unused prime moduli
  // for layers 1 and 14. BigInt avoids rounding after multiplication.
  const salts = [
    [76632096046245, 4839876093313, 35959672319349, 73987337458391],
    [67716810739261, 51510806800915, 30921347202721, 82619226485591],
  ]
  const moduli = [
    [
      57, 79, 81, 97, 121, 129, 133, 183, 189, 207, 211, 253, 277, 289, 307, 321, 339, 381, 393, 399, 403, 409,
      447, 463,
    ],
    [
      477, 487, 499, 507, 511, 573, 609, 627, 667, 669, 693, 697, 711, 729, 759, 769, 781, 799, 813, 819, 841, 877,
      879, 889,
    ],
  ].map((row) => row.map((n) => 16000000 + n))
  function hashes(l, id) {
    const j = c.engram_layer_ids.indexOf(l),
      nums = prompt(id)
        .rows.slice(-4)
        .reverse()
        .map((r) => r.h),
      salt = salts[j]
    const prod = nums.map((n, i) => BigInt(n) * BigInt(salt[i]))
    let h = prod[0],
      offset = 0
    const rows = moduli[j].map((p, i) => {
      if (i % c.engram_n_heads === 0) h ^= prod[1 + i / c.engram_n_heads]
      const rem = Number(h % BigInt(p)),
        index = offset + rem
      offset += p
      return { p, h, rem, index, base: index - rem }
    })
    return { rows, nums, salt, prod }
  }
  function rope(l, p, j) {
    const long = !!c.compress_ratios[l],
      base = long ? c.compress_rope_theta : c.rope_theta
    const cutoff = (b) => (c.rope_head_dim * log(c.original_seq_len / (b * 2 * Math.PI))) / (2 * log(base))
    const lo = floor(cutoff(c.beta_fast)),
      hi = ceil(cutoff(c.beta_slow))
    const ramp = long ? max(0, min(1, (j - lo) / (hi - lo))) : 0
    const omega = base ** ((-2 * j) / c.rope_head_dim) * (1 - ramp + ramp / c.rope_factor),
      a = omega * p
    return { base, lo, hi, ramp, omega, a, x: Math.cos(a), y: Math.sin(a) }
  }
  function pool(shift) {
    const scores = [
        [0, 0],
        [shift ? 0 : log(3), 0],
      ],
      v = [
        [2, 6],
        [6, 2],
      ]
    const w = v[0].map((_, d) => soft(scores.map((s) => s[d])))
    const y = w.map((a, d) =>
      dot(
        a,
        v.map((z) => z[d]),
      ),
    )
    return { w, y }
  }
  function shortlist(second) {
    const first = [1, 4, 3, 2, 0, 0],
      scores = [2, 1, 7, 9, 3, 5],
      byBlock = [0, 1, 2].map((j) => max(...first.slice(j * 2, j * 2 + 2)))
    const blocks = [byBlock[0] > byBlock[1] ? 0 : 1, 2]
    const candidates = first.map((_, j) => j).filter((j) => !second || blocks.includes(floor(j / 2)))
    const active = second ? scores : first
    const chosen = candidates
      .sort((a, b) => active[b] - active[a])
      .slice(0, 2)
      .sort((a, b) => a - b)
    return { first, scores, byBlock, blocks, chosen }
  }
  // Isolated two-coordinate examples. The sink adds mass to the denominator only.
  function attention(global, opt) {
    const logits = [log(2), 0, ...(global ? [0] : []), opt === 1 ? log(2) : 0]
    const contents = [2, 4, ...(global ? [6] : []), 0]
    const weights = soft(logits),
      parts = weights.map((w, j) => w * contents[j])
    const y = sum(parts),
      a = [2, 6, 2, 6],
      res = a.map((v, j) => 0.75 * v + 0.25 * a[(j + 1) % 4]),
      post = [1, 0.5, 1, 0.5]
    return { logits, contents, weights, parts, y, a, res, post, out: res.map((v, i) => v + y * post[i]) }
  }
  function experts(opt) {
    const bias = [opt === 1 ? 3 : 0, 2, 1],
      [ids, w] = route([0, 0, 0], bias)
    const raw = [0, 2, 4],
      gate = 1,
      act = gate * sig(gate)
    const result = raw.map((x) => x * act),
      y =
        1 +
        dot(
          w,
          ids.map((j) => result[j]),
        )
    return { bias, ids, w, raw, act, result, y }
  }
  // Fixed draws demonstrate the exponential-race sampler in model.sample.
  function choose(opt) {
    const weights = [
        [1, 0, 1],
        [1, 1, -1],
        [-1, 0, 1],
      ],
      z = weights.map((row) => row.reduce((sum, w) => sum + w, 0)),
      temp = [0, 1, 1, 2][opt],
      draw = opt === 2 ? [1, 0.2, 1] : [1, 0.5, 1]
    const prob = temp ? soft(scale(z, 1 / temp)) : null,
      metric = prob ? prob.map((p, j) => p / draw[j]) : z
    return { weights, z, temp, draw, prob, metric, winner: metric.indexOf(max(...metric)) }
  }
  function verify(opt) {
    const drafts = [3, 4, 5, 6, 7],
      main = [...drafts, 9]
    if (opt < 2) main[opt === 0 ? 1 : 0] = 8
    let n = 0
    while (n < drafts.length && drafts[n] === main[n]) n++
    return { drafts, main, n, output: main.slice(0, n + 1) }
  }

  // Logical parameter slots in the reference implementation. A pair of matrices with
  // transposed shapes is listed separately. Shared embed/head are counted once.
  function parameters(section) {
    const d = c.dim,
      v = c.vocab_size,
      h = c.hc_mult,
      m = c.head_dim,
      q = c.q_lora_rank,
      a = c.n_heads,
      g = c.o_groups,
      k = c.index_head_dim,
      z = c.index_n_heads,
      f = c.moe_inter_dim,
      w = c.vision_dim,
      b = c.vision_n_layers,
      r = c.dspark_markov_rank
    const entries = []
    const record = (name, n, ...shape) =>
      entries.push({ name, n, shape, amount: n * shape.reduce((x, y) => x * y, 1) })
    if (section === 'io') {
      record('Входные векторы и голова словаря', 2, v, d)
      record('Финальный RMSNorm', 1, d)
    } else if (section === 'vision') {
      record('Патч · проекция', 1, w, 3 * c.vision_patch_size ** 2)
      record('Патч · смещение', 1, w)
      record('ViT · QKV', b, 3 * w, w)
      record('ViT · смещение QKV', b, 3 * w)
      record('ViT · выход внимания', b, w, w)
      record('ViT · его смещение', b, w)
      record('ViT · gate и up', b, 2 * c.vision_inter_dim, w)
      record('ViT · выход MLP', b, w, c.vision_inter_dim)
      record('RMSNorm в блоках и в конце', 2 * b + 1, w)
      record('Aligner · W1', 1, d, c.vision_downsample_ratio ** 2 * w)
      record('Aligner · W2', 1, d, d)
      record('Смещения Aligner и разделители', 2 + 3, d)
    } else {
      const draft = section >= c.n_layers,
        experts = draft ? c.dspark_n_routed_experts : c.n_routed_experts,
        mix = h * (2 + h)
      const en = c.engram_layer_ids.indexOf(section)
      if (en !== -1) {
        record('Engram · таблица', 1, c.engram_num_embeddings[en], c.engram_head_dim)
        record(
          'Engram · ключи и значение',
          1,
          (h + 1) * d,
          (c.engram_max_ngram_size - 1) * c.engram_n_heads * c.engram_head_dim,
        )
        record('Engram · масштабы', 2, h, d)
      }
      record('mHC · проекции', 2, mix, h * d)
      record('mHC · сдвиги', 2, mix)
      record('mHC · масштабы', 2, 3)
      record('RMSNorm подслоёв', 2, d)
      record('Q · WqA', 1, q, d)
      record('Q · RMSNorm', 1, q)
      record('Q · WqB', 1, a * m, q)
      record('Локальные KV', 1, m, d)
      record('KV · RMSNorm', 1, m)
      record('Sink голов', 1, a)
      if (c.kv_source_layers.includes(section)) {
        record('Глобальные KV', 1, m, d)
        if (c.compress_ratios[section] === 2) record('Оценки смешивания пар', 1, m, d)
        record('Глобальные KV · RMSNorm', 1, m)
        record('Индексный ключ', 1, k, m)
        record('Ключ · RMSNorm', 1, k)
      }
      if (c.index_source_layers.includes(section)) {
        record('Запросы индексатора', 1, k * z, q)
        record('Веса голов индексатора', 1, z, d)
      }
      record('WoA по группам', g, c.o_lora_rank, (a * m) / g)
      record('WoB', 1, d, g * c.o_lora_rank)
      record('Маршрутизатор', 1, experts, d)
      record('Поправки текста и фото', 2, experts)
      record('W1 и W3 всех экспертов', 2 * (experts + 1), f, d)
      record('W2 всех экспертов', experts + 1, d, f)
      if (section === c.n_layers) {
        record('Проекция трёх входов', 1, d, c.dspark_target_layer_ids.length * d)
        record('RMSNorm проекции', 1, d)
      }
      if (section === c.n_layers + c.n_mtp_layers - 1) {
        record('RMSNorm выхода', 1, d)
        record('Марковская таблица и голова', 2, v, r)
        record('Уверенность', 1, 1, d + r)
      }
    }
    return { entries, total: sum(entries.map((row) => row.amount)) }
  }
  const blocks = Array.from({ length: c.n_layers + c.n_mtp_layers }, (_, j) => parameters(j).total)
  const parts = [
    parameters('io').total,
    sum(blocks.slice(0, 20)),
    sum(blocks.slice(20, c.n_layers)),
    parameters('vision').total,
    sum(blocks.slice(c.n_layers)),
  ]

  return {
    parameters,
    blocks,
    parts,
    ref,
    c,
    vision,
    prompt,
    memory,
    hashes,
    rope,
    pool,
    shortlist,
    attention,
    experts,
    choose,
    verify,
  }
})()
