import { useCallback, useEffect, useRef, useState } from 'react'

/* ========================================================================
 * データ：れっすん（たんご・しつもん・こたえの ぶん）
 * あたらしい れっすんは LESSONS に データを たすだけで ふやせます
 * ==================================================================== */

const LESSONS = [
  {
    id: 'l1',
    title: 'れっすん 1',
    intro: { en: "Let's meet my friends!", ja: 'ともだちを しょうかいするよ！' },
    q: "What's he?",
    qJa: 'このこは なにかな？',
    a: (w) => `He's a ${w.en}.`,
    aJa: (w) => `「${w.ja}」だよ！`,
    blank: "He's a ＿＿＿.",
    words: [
      { id: 'dinosaur', en: 'dinosaur', ja: 'きょうりゅう', emoji: '🦖', mood: 'happy' },
      { id: 'rabbit', en: 'rabbit', ja: 'うさぎ', emoji: '🐰', mood: 'happy' },
      { id: 'superhero', en: 'superhero', ja: 'すーぱーひーろー', emoji: '🦸', mood: 'happy' },
      { id: 'unicorn', en: 'unicorn', ja: 'ゆにこーん', emoji: '🦄', mood: 'happy' },
    ],
  },
  {
    id: 'l2',
    title: 'れっすん 2',
    intro: { en: "Let's get some snacks!", ja: 'おやつを もらおう！' },
    q: 'What do you want?',
    qJa: 'なにが ほしい？',
    a: (w) => `I want some ${w.en}.`,
    aJa: (w) => `「${w.ja}」が ほしいな！`,
    blank: 'I want some ＿＿＿.',
    words: [
      { id: 'fries', en: 'French fries', ja: 'ふらいどぽてと', emoji: '🍟', mood: 'happy' },
      { id: 'gummy', en: 'gummy bears', ja: 'ぐみ', emoji: '🍬', mood: 'happy' },
      { id: 'kale', en: 'kale chips', ja: 'けーるの ちっぷす', emoji: '🥬', mood: 'happy' },
      { id: 'pickles', en: 'pickles', ja: 'ぴくるす', emoji: '🥒', mood: 'happy' },
    ],
  },
  {
    id: 'l3',
    title: 'れっすん 3',
    intro: { en: "Let's try snacks!", ja: 'おやつを たべて みよう！' },
    q: 'How are they?',
    qJa: 'どうかな？',
    a: (w) => `They're ${w.en}.`,
    aJa: (w) => `「${w.ja}」！`,
    blank: "They're ＿＿＿.",
    words: [
      { id: 'bitter', en: 'bitter', ja: 'にがい', emoji: '🍫', mood: 'bitter' },
      { id: 'salty', en: 'salty', ja: 'しょっぱい', emoji: '🥨', mood: 'salty' },
      { id: 'sour', en: 'sour', ja: 'すっぱい', emoji: '🍋', mood: 'sour' },
      { id: 'sweet', en: 'sweet', ja: 'あまい', emoji: '🍪', mood: 'sweet' },
    ],
  },
  {
    id: 'l5',
    title: 'れっすん 5',
    intro: { en: 'Look at the leaves!', ja: 'はっぱが いっぱい！' },
    q: 'What color is it?',
    qJa: 'なにいろ かな？',
    a: (w) => `Let's collect ${w.en} leaves.`,
    aJa: (w) => `「${w.ja}」の はっぱを あつめよう！`,
    blank: "Let's collect ＿＿＿ leaves.",
    story: (w) => [
      { en: `Let's collect ${w.en} leaves.`, ja: `「${w.ja}」の はっぱを あつめよう！`, mood: 'happy' },
      { en: 'Sure!', ja: 'いいよ！', mood: 'cheer' },
      { en: w.en, ja: `「${w.ja}」の ことだよ`, mood: 'happy' },
    ],
    words: [
      { id: 'brown', en: 'brown', ja: 'ちゃいろ', emoji: 'leaf:#8B5A3C', mood: 'happy' },
      { id: 'green', en: 'green', ja: 'みどり', emoji: 'leaf:#6B8E23', mood: 'happy' },
      { id: 'orange', en: 'orange', ja: 'おれんじ', emoji: 'leaf:#F28C28', mood: 'happy' },
      { id: 'yellow', en: 'yellow', ja: 'きいろ', emoji: 'leaf:#F5C842', mood: 'happy' },
    ],
  },
  {
    id: 'l6',
    title: 'れっすん 6',
    intro: { en: "It's autumn! Let's look!", ja: 'あきの たべものを みつけよう！' },
    q: "What's this?",
    qJa: 'これは なにかな？',
    a: (w) => `It's a ${w.en}.`,
    aJa: (w) => `「${w.ja}」だよ！`,
    blank: "It's a ＿＿＿.",
    story: (w) => [
      { en: "What's this?", ja: 'これは なにかな？', mood: 'ask' },
      { en: `I know! It's a ${w.en}.`, ja: `「${w.ja}」だよ！`, mood: 'happy' },
      { en: w.en, ja: `「${w.ja}」の ことだよ`, mood: 'happy' },
    ],
    words: [
      { id: 'chestnut', en: 'chestnut', ja: 'くり', emoji: '🌰', mood: 'happy' },
      { id: 'pear', en: 'pear', ja: 'ようなし', emoji: '🍐', mood: 'happy' },
      { id: 'persimmon', en: 'persimmon', ja: 'かき', emoji: 'svg:persimmon', mood: 'happy' },
      { id: 'plum', en: 'plum', ja: 'すもも', emoji: 'svg:plum', mood: 'happy' },
    ],
  },
  {
    id: 'l7',
    title: 'れっすん 7',
    intro: { en: "Let's try something!", ja: 'いろいろ ためして みよう！' },
    q: 'Ask me!',
    qJa: 'でぃのに きいてみよう',
    a: (w) => `Can I ${w.en} it?`,
    aJa: (w) => `${w.jaTe} いい？`,
    right: (w) => `Sure! Let's ${w.en}!`,
    blank: 'Can I ＿＿＿ it?',
    story: (w) => [
      { en: `Can I ${w.en} it?`, ja: `${w.jaTe} いい？`, mood: 'ask' },
      { en: 'Sure.', ja: 'いいよ！', mood: 'happy' },
      { en: w.en, ja: `「${w.ja}」の ことだよ`, mood: 'happy' },
    ],
    words: [
      { id: 'eat', en: 'eat', ja: 'たべる', jaTe: 'たべても', emoji: '😋', mood: 'sweet' },
      { id: 'keep', en: 'keep', ja: 'もっておく', jaTe: 'もって いても', emoji: '🤲', mood: 'happy' },
      { id: 'smell', en: 'smell', ja: 'においを かぐ', jaTe: 'においを かいでも', emoji: '👃', mood: 'happy' },
      { id: 'touch', en: 'touch', ja: 'さわる', jaTe: 'さわっても', emoji: '✋', mood: 'happy' },
    ],
  },
  {
    id: 'l9',
    title: 'れっすん 9',
    intro: { en: "It's snowing!", ja: 'ゆきが ふっているね' },
    q: 'What are you doing?',
    qJa: 'なにを しているの？',
    a: (w) => `I'm ${w.en}.`,
    aJa: (w) => `${w.jaIng}`,
    blank: "I'm ＿＿＿.",
    words: [
      { id: 'coloring', en: 'coloring', ja: 'ぬりえ', jaIng: 'ぬりえを しているよ', emoji: '🖍️', mood: 'happy' },
      { id: 'drawing', en: 'drawing', ja: 'おえかき', jaIng: 'えを かいているよ', emoji: '✏️', mood: 'happy' },
      { id: 'thinking', en: 'thinking', ja: 'かんがえる', jaIng: 'かんがえているよ', emoji: '🤔', mood: 'ask' },
      { id: 'writing', en: 'writing', ja: 'じを かく', jaIng: 'じを かいているよ', emoji: '✍️', mood: 'happy' },
    ],
  },
  {
    id: 'l10',
    title: 'れっすん 10',
    intro: { en: "Let's write to Santa!", ja: 'さんたさんに てがみを かこう！' },
    q: 'What did you ask for?',
    qJa: 'なにを おねがいしたの？',
    a: (w) => `I asked for ${w.en}!`,
    aJa: (w) => `「${w.ja}」を おねがいしたよ！`,
    blank: 'I asked for ＿＿＿!',
    words: [
      { id: 'coloringbook', en: 'a coloring book', ja: 'ぬりえの ほん', emoji: '🎨', mood: 'happy' },
      { id: 'scooter', en: 'a scooter', ja: 'すくーたー', emoji: '🛴', mood: 'happy' },
      { id: 'tablet', en: 'a tablet', ja: 'たぶれっと', emoji: 'svg:tablet', mood: 'happy' },
      { id: 'blocks', en: 'building blocks', ja: 'つみき', emoji: '🧱', mood: 'happy' },
    ],
  },
  {
    id: 'l11',
    title: 'れっすん 11',
    intro: { en: "It's almost Christmas!", ja: 'もうすぐ くりすますだね！' },
    q: 'What does Santa like?',
    qJa: 'さんたさんは なにが すき？',
    a: (w) => `He likes ${w.en}.`,
    aJa: (w) => `「${w.ja}」が すきなんだよ！`,
    blank: 'He likes ＿＿＿.',
    words: [
      { id: 'coffee', en: 'coffee', ja: 'こーひー', emoji: '☕', mood: 'happy' },
      { id: 'cookies', en: 'cookies', ja: 'くっきー', emoji: '🍪', mood: 'sweet' },
      { id: 'turkey', en: 'turkey', ja: 'しちめんちょう', emoji: '🍗', mood: 'happy' },
      { id: 'warmmilk', en: 'warm milk', ja: 'あたたかい ぎゅうにゅう', emoji: '🥛', mood: 'sweet' },
    ],
  },
  {
    id: 'l14',
    title: 'れっすん 14',
    intro: { en: "Let's talk about feelings!", ja: 'きもちを はなそう！' },
    q: 'How are you?',
    qJa: 'きぶんは どう？',
    a: (w) => `I'm ${w.en}.`,
    aJa: (w) => `「${w.ja}」だよ！`,
    blank: "I'm ＿＿＿.",
    words: [
      { id: 'good', en: 'good', ja: 'いいきぶん', emoji: '👍', mood: 'happy' },
      { id: 'happy', en: 'happy', ja: 'うれしい', emoji: '😄', mood: 'cheer' },
      { id: 'sad', en: 'sad', ja: 'かなしい', emoji: '😢', mood: 'sad' },
      { id: 'tired', en: 'tired', ja: 'つかれた', emoji: '😴', mood: 'tired' },
    ],
  },
  {
    id: 'l15',
    title: 'れっすん 15',
    intro: { en: "It's drawing time!", ja: 'おえかきの じかんだよ！' },
    q: 'What did you draw?',
    qJa: 'なにを かいたの？',
    a: (w) => `I drew a ${w.en}.`,
    aJa: (w) => `「${w.ja}」を かいたよ！`,
    blank: 'I drew a ＿＿＿.',
    words: [
      { id: 'fish', en: 'fish', ja: 'さかな', emoji: '🐟', mood: 'happy' },
      { id: 'planet', en: 'planet', ja: 'わくせい', emoji: '🪐', mood: 'happy' },
      { id: 'star', en: 'star', ja: 'ほし', emoji: '⭐', mood: 'happy' },
      { id: 'train', en: 'train', ja: 'でんしゃ', emoji: '🚂', mood: 'happy' },
    ],
  },
  {
    id: 'l17',
    title: 'れっすん 17',
    intro: { en: "It's cold outside!", ja: 'そとは さむいよ！' },
    q: 'What do you put on?',
    qJa: 'なにを みに つけるかな？',
    a: (w) => `Put on your ${w.en}.`,
    aJa: (w) => `「${w.ja}」を みに つけよう！`,
    blank: 'Put on your ＿＿＿.',
    story: (w) => [
      { en: `Put on your ${w.en}.`, ja: `「${w.ja}」を みに つけよう！`, mood: 'happy' },
      { en: 'Okay!', ja: 'はーい！', mood: 'cheer' },
      { en: w.en, ja: `「${w.ja}」の ことだよ`, mood: 'happy' },
    ],
    words: [
      { id: 'beanie', en: 'beanie', ja: 'にっとぼう', emoji: 'svg:beanie', mood: 'happy' },
      { id: 'boots', en: 'boots', ja: 'ぶーつ', emoji: '🥾', mood: 'happy' },
      { id: 'gloves', en: 'gloves', ja: 'てぶくろ', emoji: '🧤', mood: 'happy' },
      { id: 'jacket', en: 'jacket', ja: 'じゃけっと', emoji: '🧥', mood: 'happy' },
    ],
  },
  {
    id: 'l18',
    title: 'れっすん 18',
    intro: { en: "It's snowy!", ja: 'ゆきが つもったね！' },
    q: 'What are you making?',
    qJa: 'なにを つくっているの？',
    a: (w) => `I'm making ${w.en}.`,
    aJa: (w) => `「${w.ja}」を つくっているよ！`,
    blank: "I'm making ＿＿＿.",
    words: [
      { id: 'snowangel', en: 'a snow angel', ja: 'ゆきの てんし', emoji: '👼', mood: 'happy' },
      { id: 'snowball', en: 'a snowball', ja: 'ゆきだま', emoji: 'svg:snowball', mood: 'happy' },
      { id: 'snowman', en: 'a snowman', ja: 'ゆきだるま', emoji: '⛄', mood: 'happy' },
      { id: 'igloo', en: 'an igloo', ja: 'かまくら', emoji: 'svg:igloo', mood: 'happy' },
    ],
  },
]
const ALL_WORD_IDS = LESSONS.flatMap((l) => l.words.map((w) => w.id))

// ふぉにっくす：もじ・おと・ことば・かきじゅん（きょうざいの ページに あわせて ふやせます）
const PHONICS = [
  {
    letter: 'E',
    lower: 'e',
    sound: 'eh',
    strokes: ['うえから したに たてを かく', 'うえの よこを かく', 'まんなかの よこを かく', 'いちばん したの よこを かく'],
    words: [
      { id: 'elm', en: 'elm', ja: 'にれの き', emoji: '🌳' },
      { id: 'eleven', en: 'eleven', ja: 'じゅういち', emoji: '1️⃣1️⃣' },
    ],
  },
  {
    letter: 'F',
    lower: 'f',
    sound: 'fuh',
    strokes: ['うえから したに たてを かく', 'うえの よこを かく', 'まんなかの よこを かく'],
    words: [
      { id: 'firework', en: 'firework', ja: 'はなび', emoji: '🎆' },
      { id: 'fly', en: 'fly', ja: 'はえ', emoji: '🪰' },
    ],
  },
  {
    letter: 'G',
    lower: 'g',
    sound: 'guh',
    strokes: ['おおきく まるく かいて、まんなかまで', 'なかに よこを かく'],
    words: [
      { id: 'glasses', en: 'glasses', ja: 'めがね', emoji: '👓' },
      { id: 'grapes', en: 'grapes', ja: 'ぶどう', emoji: '🍇' },
    ],
  },
  {
    letter: 'H',
    lower: 'h',
    sound: 'huh',
    strokes: ['ひだりの たてを かく', 'まんなかの よこを かく', 'みぎの たてを かく'],
    words: [
      { id: 'hal', en: 'Hal', ja: 'おんなのこの なまえ', emoji: '🧕' },
      { id: 'hole', en: 'hole', ja: 'あな', emoji: '🕳️' },
    ],
  },
  {
    letter: 'I',
    lower: 'i',
    sound: 'ih',
    strokes: ['うえの よこを かく', 'うえから したに たてを かく', 'いちばん したの よこを かく'],
    words: [
      { id: 'inchworm', en: 'inchworm', ja: 'しゃくとりむし', emoji: '🐛' },
      { id: 'inside', en: 'inside', ja: 'なかに', emoji: '🏠' },
    ],
  },
  {
    letter: 'J',
    lower: 'j',
    sound: 'juh',
    strokes: ['うえから したに たてを かいて、ひだりに くるっと まげる', 'うえの よこを かく'],
    words: [
      { id: 'jess', en: 'Jess', ja: 'おとこのこの なまえ', emoji: '👦' },
      { id: 'jeans', en: 'jeans', ja: 'じーんず', emoji: '👖' },
    ],
  },
  {
    letter: 'K',
    lower: 'k',
    sound: 'kuh',
    strokes: ['うえから したに たてを かく', 'みぎうえから まんなかへ ななめに かく', 'まんなかから みぎしたへ ななめに かく'],
    words: [
      { id: 'ketchup', en: 'ketchup', ja: 'けちゃっぷ', emoji: 'svg:ketchup' },
      { id: 'kettle', en: 'kettle', ja: 'やかん', emoji: '🫖' },
    ],
  },
  {
    letter: 'L',
    lower: 'l',
    sound: 'luh',
    strokes: ['うえから したに たてを かく', 'いちばん したの よこを かく'],
    words: [
      { id: 'letter', en: 'letter', ja: 'てがみ', emoji: '✉️' },
      { id: 'lace', en: 'lace', ja: 'れーす', emoji: 'svg:lace' },
    ],
  },
  {
    letter: 'M',
    lower: 'm',
    sound: 'muh',
    strokes: [
      'ひだりの たてを うえから したに かく',
      'ひだりうえから まんなかへ ななめに かく',
      'まんなかから みぎうえへ ななめに かく',
      'みぎの たてを うえから したに かく',
    ],
    words: [
      { id: 'moon', en: 'moon', ja: 'おつきさま', emoji: '🌙' },
      { id: 'mirror', en: 'mirror', ja: 'かがみ', emoji: '🪞' },
    ],
  },
]
const PHONICS_WORDS = PHONICS.flatMap((p) => p.words.map((w) => ({ ...w, letter: p.letter })))

// こどもの はつおんが すこし ずれても よみとれるように、ききまちがいやすい ことばも ゆるす
const HOMOPHONES = {
  dinosaur: ['dinosaur', 'dinosaurs', 'dino', 'dinosour', 'dinosaw'],
  rabbit: ['rabbit', 'rabbits', 'rabbet', 'rabbi it'],
  superhero: ['superhero', 'super hero', 'superheroes', 'super heroes', 'superheros'],
  unicorn: ['unicorn', 'unicorns', 'uni corn', 'you need corn'],
  fries: ['french fries', 'french fry', 'french fried', 'fries', 'french freeze'],
  gummy: ['gummy bears', 'gummy bear', 'gummy', 'gummies', 'gummi bears', 'gummy bares'],
  kale: ['kale chips', 'kale chip', 'kale', 'kail', 'kayle', 'cale chips', 'kale ships'],
  pickles: ['pickles', 'pickle', 'pickled', 'pickels'],
  bitter: ['bitter', 'better', 'bidder', 'biter'],
  salty: ['salty', 'salt', 'saltie', 'salti', 'sultry', 'solty'],
  sour: ['sour', 'sower', 'sauer', 'saw', 'sawyer', 'power'],
  sweet: ['sweet', 'suite', 'sweat', 'sweetie'],
  brown: ['brown', 'browns', 'brawn', 'browne'],
  green: ['green', 'greens', 'greene'],
  orange: ['orange', 'oranges', 'orang'],
  yellow: ['yellow', 'yellows', 'yello'],
  chestnut: ['chestnut', 'chestnuts', 'chest nut', 'chess nut', 'chesnut'],
  pear: ['pear', 'pears', 'pair', 'pare', 'bear'],
  persimmon: ['persimmon', 'persimmons', 'persimon', 'pursimmon', 'per simmon'],
  plum: ['plum', 'plums', 'plumb', 'plump'],
  eat: ['eat', 'eats', 'eet', 'eating'],
  keep: ['keep', 'keeps', 'cheap'],
  smell: ['smell', 'smells', 'small'],
  touch: ['touch', 'touches', 'touched'],
  coloring: ['coloring', 'colouring', 'colorin', 'color in'],
  drawing: ['drawing', 'drawin', 'draw in', 'drawings'],
  thinking: ['thinking', 'thinkin', 'think in', 'sinking'],
  writing: ['writing', 'writin', 'riding', 'righting'],
  coloringbook: ['coloring book', 'colouring book', 'coloring books', 'color book'],
  scooter: ['scooter', 'scooters', 'scoot her', 'scouter'],
  tablet: ['tablet', 'tablets', 'tab let'],
  blocks: ['building blocks', 'building block', 'blocks', 'block'],
  coffee: ['coffee', 'coffees', 'copy'],
  cookies: ['cookies', 'cookie', 'cookys'],
  turkey: ['turkey', 'turkeys', 'turkie'],
  warmmilk: ['warm milk', 'milk', 'warm mill', 'worm milk'],
  inchworm: ['inchworm', 'inch worm', 'inchworms', 'in worm', 'ink worm'],
  inside: ['inside', 'in side', 'insides'],
  jess: ['jess', 'jes', 'jest', 'gess', 'guess'],
  jeans: ['jeans', 'jean', 'genes', 'gene'],
  ketchup: ['ketchup', 'catchup', 'catch up'],
  kettle: ['kettle', 'kettles', 'cattle', 'kit'],
  letter: ['letter', 'letters', 'leader', 'later'],
  lace: ['lace', 'laces', 'lays', 'lase'],
  good: ['good', 'goods', 'gud', 'could'],
  happy: ['happy', 'happier', 'hoppy'],
  sad: ['sad', 'said', 'sat'],
  tired: ['tired', 'tire', 'tied', 'tides'],
  fish: ['fish', 'fishes', 'fis'],
  planet: ['planet', 'planets', 'plan it', 'plan net'],
  star: ['star', 'stars', 'stir'],
  train: ['train', 'trains', 'trane'],
  beanie: ['beanie', 'beany', 'bini', 'bennie', 'beanies'],
  boots: ['boots', 'boot', 'boost'],
  gloves: ['gloves', 'glove', 'cloves'],
  jacket: ['jacket', 'jackets', 'jack it'],
  snowangel: ['snow angel', 'snow angels', 'snowangel', 'no angel'],
  snowball: ['snowball', 'snow ball', 'snowballs', 'snow balls'],
  snowman: ['snowman', 'snow man', 'snowmen', 'snow men'],
  igloo: ['igloo', 'iglu', 'igloos', 'egg loo'],
  moon: ['moon', 'moons', 'mood', 'mon'],
  mirror: ['mirror', 'mirrors', 'mere', 'miller'],
  elm: ['elm', 'elms', 'helm', 'alm', 'm'],
  eleven: ['eleven', '11', 'levin', 'a leven'],
  firework: ['firework', 'fireworks', 'fire work', 'fire works'],
  fly: ['fly', 'flies', 'fli', 'flight'],
  glasses: ['glasses', 'glass', 'classes'],
  grapes: ['grapes', 'grape', 'grapes'],
  hal: ['hal', 'al', 'how', 'hall', 'hell', 'howl'],
  hole: ['hole', 'whole', 'hold', 'holes'],
}

function matchesWord(alts, w) {
  const targets = HOMOPHONES[w.id] || [w.en.toLowerCase()]
  return alts.some((alt) => {
    const text = ` ${alt.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim()} `
    return targets.some((t) => text.includes(` ${t} `))
  })
}

function buildStory(lesson, words) {
  const perWord = (w) => {
    const steps = lesson.story
      ? lesson.story(w)
      : [
          { en: lesson.q, ja: lesson.qJa, mood: 'ask' },
          { en: lesson.a(w), ja: lesson.aJa(w), mood: w.mood },
          { en: w.en, ja: `「${w.ja}」の ことだよ`, mood: w.mood },
        ]
    return steps.map((s) => ({ visual: w.emoji, ...s }))
  }
  return [
    { en: "Hello! I'm Dino!", ja: 'こんにちは！ ぼく でぃのだよ', mood: 'happy' },
    { ...lesson.intro, mood: 'normal' },
    ...words.flatMap(perWord),
    { en: "Great! Now it's your turn!", ja: 'じょうずだね！ こんどは きみの ばんだよ', mood: 'cheer' },
  ]
}

/* ========================================================================
 * こえ（よみあげ）・きっかけの ぬけ
 * ==================================================================== */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const shuffle = (arr) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* ------------------------------------------------------------------------
 * こえの エンジン（えいごの よみあげ）
 * 1) public/audio/ に おいた ネイティブの ろくおん（あれば いちばん ゆうせん）
 * 2) きれいな こえ：Kokoro（オープンソース・むりょう）をブラウザで うごかす
 * 3) たんまつの よみあげ（Web Speech API）
 * ---------------------------------------------------------------------- */

const PREFS = { voiceURI: '', rate: 0.7, engine: 'browser', kVoice: 'am_michael' }
const MALE_RE = /\b(aaron|alex|fred|daniel|evan|tom|arthur|oliver|gordon|rishi|reed|ralph|junior|male)\b/i
const KOKORO_MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX'
const KOKORO_VOICES = [
  { id: 'am_michael', label: 'Michael（おとこの ひと）' },
  { id: 'am_fenrir', label: 'Fenrir（おとこの ひと）' },
  { id: 'am_puck', label: 'Puck（おとこの ひと）' },
  { id: 'af_heart', label: 'Heart（おんなの ひと・いちばん きれい）' },
]
const kokoroSpeed = (rate) => Math.min(1.1, Math.max(0.55, rate * 1.2))

// ---- Kokoro の よみこみ（ボタンを おしたときだけ ダウンロード）----
const TTS = { status: 'idle', progress: 0, error: '', tts: null, loading: null, listeners: new Set() }
const notifyTTS = () => TTS.listeners.forEach((f) => f())

function loadKokoro() {
  if (TTS.tts) return Promise.resolve(TTS.tts)
  if (TTS.loading) return TTS.loading
  TTS.status = 'loading'
  TTS.progress = 0
  TTS.error = ''
  notifyTTS()
  const files = {}
  TTS.loading = (async () => {
    const { KokoroTTS } = await import('kokoro-js')
    const tts = await KokoroTTS.from_pretrained(KOKORO_MODEL, {
      dtype: 'q8',
      device: 'wasm',
      progress_callback: (info) => {
        if (info && info.status === 'progress' && info.file && info.total) {
          files[info.file] = { loaded: info.loaded, total: info.total }
          const all = Object.values(files)
          const total = all.reduce((a, f) => a + f.total, 0)
          const loaded = all.reduce((a, f) => a + f.loaded, 0)
          TTS.progress = total ? Math.min(1, loaded / total) : 0
          notifyTTS()
        }
      },
    })
    TTS.tts = tts
    TTS.status = 'ready'
    TTS.progress = 1
    notifyTTS()
    return tts
  })().catch((e) => {
    TTS.status = 'error'
    TTS.error = String(e && e.message ? e.message : e)
    TTS.loading = null
    notifyTTS()
    throw e
  })
  return TTS.loading
}

function useTTSStatus() {
  const [, force] = useState(0)
  useEffect(() => {
    const f = () => force((n) => n + 1)
    TTS.listeners.add(f)
    return () => TTS.listeners.delete(f)
  }, [])
  return { status: TTS.status, progress: TTS.progress, error: TTS.error }
}

// ---- おとを ならす（Web Audio）----
let audioCtx = null
let currentSrc = null
let currentDone = null
let speakToken = 0
let genChain = Promise.resolve()
const AUDIO_CACHE = new Map()
const STATIC_CACHE = new Map()

function getCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext
    audioCtx = new AC()
  }
  return audioCtx
}

function stopAudio() {
  if (currentSrc) {
    try {
      currentSrc.onended = null
      currentSrc.stop()
    } catch (e) {
      /* ignore */
    }
    currentSrc = null
  }
  const d = currentDone
  currentDone = null
  if (d) d()
}

function playBuffer(buf, onStart) {
  return new Promise((resolve) => {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()
    stopAudio()
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.connect(ctx.destination)
    currentSrc = src
    currentDone = resolve
    src.onended = () => {
      if (currentSrc === src) currentSrc = null
      currentDone = null
      resolve()
    }
    if (onStart) onStart()
    src.start()
  })
}

function cancelSpeech() {
  speakToken += 1
  stopAudio()
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

// public/audio/<もじ>.mp3 または .wav（れい：i-m-happy.mp3）に ろくおんが あれば それを つかう
const speechSlug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

async function fetchStatic(text) {
  const key = speechSlug(text)
  if (!key) return null
  if (STATIC_CACHE.has(key)) return STATIC_CACHE.get(key)
  let buf = null
  for (const ext of ['mp3', 'wav']) {
    try {
      const res = await fetch(`/audio/${key}.${ext}`)
      const type = res.headers.get('content-type') || ''
      if (res.ok && /audio|mpeg|wav|octet-stream/i.test(type)) {
        buf = await getCtx().decodeAudioData(await res.arrayBuffer())
        break
      }
    } catch (e) {
      /* ない */
    }
  }
  STATIC_CACHE.set(key, buf)
  return buf
}

function kokoroBuffer(text, speed) {
  const key = `${PREFS.kVoice}|${speed.toFixed(2)}|${text}`
  if (AUDIO_CACHE.has(key)) return AUDIO_CACHE.get(key)
  const p = genChain.then(async () => {
    const a = await TTS.tts.generate(text, { voice: PREFS.kVoice, speed })
    const ctx = getCtx()
    const buf = ctx.createBuffer(1, a.audio.length, a.sampling_rate)
    buf.copyToChannel(a.audio, 0)
    return buf
  })
  genChain = p.catch(() => {})
  p.catch(() => AUDIO_CACHE.delete(key))
  AUDIO_CACHE.set(key, p)
  return p
}

// つぎに はなす ことばを さきに つくっておく（まちじかんを へらす）
function prepareSpeech(text) {
  fetchStatic(text)
    .then((rec) => {
      if (!rec && PREFS.engine === 'kokoro' && TTS.status === 'ready') {
        return kokoroBuffer(text, kokoroSpeed(PREFS.rate))
      }
      return null
    })
    .catch(() => {})
}

// ---- たんまつの よみあげ（さいごの てだて）----
function voiceScore(v) {
  if (!/^en/i.test(v.lang)) return -100
  let s = 0
  if (/^en[-_]US/i.test(v.lang)) s += 10
  if (/premium|enhanced|siri|neural|natural/i.test(v.name)) s += 6
  if (/google us english/i.test(v.name)) s += 3
  if (MALE_RE.test(v.name)) s += 2
  if (/compact/i.test(v.name)) s -= 3
  return s
}

function pickVoice(voices) {
  if (PREFS.voiceURI) {
    const chosen = voices.find((v) => v.voiceURI === PREFS.voiceURI)
    if (chosen) return chosen
  }
  const en = voices.filter((v) => /^en/i.test(v.lang))
  if (en.length === 0) return null
  return en.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0]
}

function speakBrowser(text, opts = {}) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      setTimeout(resolve, Math.max(1200, text.length * 90))
      return
    }
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'
    u.rate = opts.rate ?? PREFS.rate
    u.pitch = 1 // おとを かえない（ほんものの はつおんに ちかづける）
    const v = pickVoice(synth.getVoices())
    if (v) {
      u.voice = v
      u.lang = v.lang
    }
    let done = false
    let timer = null
    const finish = () => {
      if (done) return
      done = true
      clearTimeout(timer)
      resolve()
    }
    timer = setTimeout(finish, text.length * 200 + 2500)
    u.onstart = () => opts.onStart && opts.onStart()
    u.onend = finish
    u.onerror = finish
    synth.speak(u)
  })
}

async function speakEn(text, opts = {}) {
  const my = ++speakToken
  const scale = opts.rate ?? PREFS.rate
  try {
    const rec = await fetchStatic(text)
    if (my !== speakToken) return
    if (rec) {
      await playBuffer(rec, opts.onStart)
      return
    }
    if (PREFS.engine === 'kokoro' && TTS.status === 'ready') {
      const buf = await kokoroBuffer(text, kokoroSpeed(scale))
      if (my !== speakToken) return
      if (buf) {
        await playBuffer(buf, opts.onStart)
        return
      }
    }
  } catch (e) {
    if (my !== speakToken) return
  }
  if (my !== speakToken) return
  await speakBrowser(text, opts)
}

function getSR() {
  return typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null
}

// マイクで 1かい きく。さいごに かならず onEnd が よばれる
function recognizeOnce(SR, { onAlts, onError, onEnd }) {
  const rec = new SR()
  rec.lang = 'en-US'
  rec.interimResults = false
  rec.maxAlternatives = 5
  let got = false
  rec.onresult = (e) => {
    got = true
    const alts = []
    for (const r of e.results) for (let a = 0; a < r.length; a++) alts.push(r[a].transcript)
    onAlts(alts)
  }
  rec.onerror = (e) => onError && onError(e && e.error)
  rec.onend = () => onEnd && onEnd(got)
  rec.start()
  return rec
}

function micErrorMessage(code) {
  if (code === 'not-allowed' || code === 'service-not-allowed') {
    return 'まいくが つかえません。せっていで まいくと おんせいにゅうりょくを ゆるしてね。いえたら「いえたよ！」でも すすめるよ'
  }
  if (code === 'no-speech') return 'きこえなかったよ。もういちど おはなししてね'
  if (code === 'aborted') return ''
  return 'うまく きこえなかったよ。もういちど おはなししてね'
}

/* ========================================================================
 * キャラクター（でぃの）と えの ぶひん
 * ==================================================================== */

function Dino({ mood = 'normal', talking = false }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!talking) {
      setOpen(false)
      return undefined
    }
    const id = setInterval(() => setOpen((o) => !o), 150)
    return () => clearInterval(id)
  }, [talking])

  const happyEyes = mood === 'happy' || mood === 'sweet' || mood === 'cheer'
  const squeezeEyes = mood === 'sour' || mood === 'salty'
  const sadEyes = mood === 'bitter' || mood === 'sad'
  const sleepyEyes = mood === 'tired'

  let mouth
  if (mood === 'tired') {
    mouth = (
      <g>
        <ellipse cx="120" cy="130" rx="12" ry="15" fill="#5A2A2A" />
        <ellipse cx="120" cy="138" rx="7" ry="6" fill="#FF8A8A" />
      </g>
    )
  } else if (open) {
    mouth = (
      <g>
        <ellipse cx="120" cy="128" rx="16" ry="11" fill="#5A2A2A" />
        <ellipse cx="120" cy="134" rx="9" ry="5" fill="#FF8A8A" />
      </g>
    )
  } else if (mood === 'sour') {
    mouth = <circle cx="120" cy="127" r="6" fill="#5A2A2A" />
  } else if (mood === 'bitter' || mood === 'sad') {
    mouth = <path d="M104 134 Q120 118 136 134" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
  } else if (mood === 'salty') {
    mouth = (
      <g>
        <path d="M114 126 Q114 146 124 146 Q131 146 131 126 Z" fill="#FF8A8A" />
        <path d="M104 124 Q120 132 136 124" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    )
  } else {
    mouth = <path d="M104 120 Q120 138 136 120" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
  }

  const eye = (cx) => (
    <g>
      <circle cx={cx} cy="92" r="11" fill="#fff" />
      <circle cx={cx} cy="93" r="6" fill="#000" />
      <circle cx={cx + 2} cy="90" r="2" fill="#fff" />
    </g>
  )

  return (
    <div className={`dino${talking ? ' dino-talk' : ''}${mood === 'cheer' ? ' dino-cheer' : ''}`}>
      <svg viewBox="0 0 240 240" role="img" aria-label="でぃの">
        <path d="M168 170 Q222 178 228 138 Q200 152 166 146 Z" fill="#6DBE63" />
        <ellipse cx="120" cy="178" rx="60" ry="50" fill="#7BC96F" />
        <ellipse cx="120" cy="188" rx="36" ry="34" fill="#E3F6CF" />
        <ellipse cx="92" cy="224" rx="20" ry="11" fill="#6DBE63" />
        <ellipse cx="148" cy="224" rx="20" ry="11" fill="#6DBE63" />
        <ellipse cx="66" cy="172" rx="11" ry="17" fill="#6DBE63" transform="rotate(20 66 172)" />
        <ellipse cx="174" cy="172" rx="11" ry="17" fill="#6DBE63" transform="rotate(-20 174 172)" />
        <polygon points="80,52 96,22 110,50" fill="#FFC857" />
        <polygon points="106,44 124,12 142,44" fill="#FF8A65" />
        <polygon points="136,50 152,22 166,54" fill="#FFC857" />
        <circle cx="120" cy="100" r="58" fill="#7BC96F" />
        <circle cx="86" cy="70" r="6" fill="#6DBE63" />
        <circle cx="150" cy="66" r="5" fill="#6DBE63" />
        <circle cx="120" cy="62" r="4" fill="#6DBE63" />
        <circle cx="78" cy="118" r="10" fill="#FF9E9E" opacity="0.75" />
        <circle cx="162" cy="118" r="10" fill="#FF9E9E" opacity="0.75" />
        {happyEyes && (
          <g stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M88 96 Q98 82 108 96" />
            <path d="M132 96 Q142 82 152 96" />
          </g>
        )}
        {squeezeEyes && (
          <g stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M88 84 L106 92 L88 100" />
            <path d="M152 84 L134 92 L152 100" />
          </g>
        )}
        {sleepyEyes && (
          <g stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M88 92 Q98 102 108 92" />
            <path d="M132 92 Q142 102 152 92" />
          </g>
        )}
        {!happyEyes && !squeezeEyes && !sleepyEyes && (
          <g>
            {eye(98)}
            {eye(142)}
          </g>
        )}
        {sadEyes && (
          <g stroke="#000" strokeWidth="4" strokeLinecap="round">
            <path d="M86 78 L108 84" />
            <path d="M154 78 L132 84" />
          </g>
        )}
        {mouth}
        {mood === 'sour' && <path d="M184 62 Q192 78 184 84 Q176 78 184 62 Z" fill="#8FD3F4" />}
        {mood === 'bitter' && (
          <path d="M176 64 q6 -6 12 0 t12 0" stroke="#8D6E52" strokeWidth="3" fill="none" strokeLinecap="round" />
        )}
        {mood === 'sweet' && (
          <text x="172" y="78" fontSize="28">
            💗
          </text>
        )}
        {mood === 'cheer' && (
          <text x="28" y="70" fontSize="28">
            ⭐
          </text>
        )}
        {mood === 'sad' && <path d="M104 108 Q110 120 104 124 Q98 120 104 108 Z" fill="#8FD3F4" />}
        {mood === 'tired' && (
          <text x="172" y="78" fontSize="28">
            💤
          </text>
        )}
      </svg>
    </div>
  )
}

// えもじに ない ものは SVGで えがく（はっぱの いろ・かき・すもも）
function Visual({ v }) {
  if (!v) return null
  let inner = v
  if (v.startsWith('leaf:')) {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <path d="M50 8 C84 28 88 68 50 94 C12 68 16 28 50 8 Z" fill={v.slice(5)} stroke="#3A2E28" strokeWidth="3" />
        <path d="M50 18 L50 92" stroke="#3A2E28" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  } else if (v === 'svg:persimmon') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <ellipse cx="50" cy="60" rx="36" ry="30" fill="#F58A2A" stroke="#3A2E28" strokeWidth="3" />
        <path d="M28 40 L50 32 L72 40 L60 48 L50 40 L40 48 Z" fill="#6DBE63" stroke="#3A2E28" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    )
  } else if (v === 'svg:beanie') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <path d="M20 66 Q18 20 50 20 Q82 20 80 66 Z" fill="#8B5A3C" stroke="#3A2E28" strokeWidth="3" />
        <path d="M28 46 H72" stroke="#F5C842" strokeWidth="5" strokeDasharray="5 5" />
        <rect x="14" y="62" width="72" height="18" rx="9" fill="#ffffff" stroke="#3A2E28" strokeWidth="3" />
        <circle cx="50" cy="14" r="9" fill="#ffffff" stroke="#3A2E28" strokeWidth="3" />
      </svg>
    )
  } else if (v === 'svg:snowball') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <circle cx="50" cy="52" r="34" fill="#F4FAFF" stroke="#8DBBE0" strokeWidth="3" />
        <path d="M34 44 Q40 36 48 40" stroke="#8DBBE0" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M54 66 Q62 70 68 62" stroke="#8DBBE0" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    )
  } else if (v === 'svg:igloo') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <path d="M10 80 Q10 24 50 24 Q90 24 90 80 Z" fill="#EAF6FF" stroke="#8DBBE0" strokeWidth="3" />
        <path d="M18 60 H82 M26 44 H74 M50 24 V44 M34 60 V44 M66 60 V44" stroke="#8DBBE0" strokeWidth="2" fill="none" />
        <path d="M40 80 Q40 58 50 58 Q60 58 60 80 Z" fill="#6F8FB0" />
      </svg>
    )
  } else if (v === 'svg:tablet') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <rect x="22" y="8" width="56" height="84" rx="8" fill="#9AA0A6" stroke="#3A2E28" strokeWidth="3" />
        <rect x="28" y="16" width="44" height="62" rx="3" fill="#3C4043" />
        <circle cx="50" cy="85" r="3" fill="#ffffff" />
      </svg>
    )
  } else if (v === 'svg:ketchup') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <rect x="34" y="36" width="32" height="56" rx="10" fill="#E8412F" stroke="#3A2E28" strokeWidth="3" />
        <path d="M42 36 L42 24 L58 24 L58 36 Z" fill="#E8412F" stroke="#3A2E28" strokeWidth="3" strokeLinejoin="round" />
        <rect x="44" y="10" width="12" height="14" rx="3" fill="#ffffff" stroke="#3A2E28" strokeWidth="3" />
        <ellipse cx="50" cy="64" rx="10" ry="13" fill="#ffffff" />
      </svg>
    )
  } else if (v === 'svg:lace') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 10
          return (
            <circle key={i} cx={50 + 33 * Math.cos(a)} cy={50 + 33 * Math.sin(a)} r="11" fill="#FFF3F8" stroke="#B58BA0" strokeWidth="2.5" />
          )
        })}
        <circle cx="50" cy="50" r="32" fill="#FFF3F8" />
        <circle cx="50" cy="50" r="20" fill="none" stroke="#B58BA0" strokeWidth="2.5" strokeDasharray="4 4" />
        <circle cx="50" cy="50" r="6" fill="none" stroke="#B58BA0" strokeWidth="2.5" />
      </svg>
    )
  } else if (v === 'svg:plum') {
    inner = (
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
        <circle cx="50" cy="58" r="32" fill="#8E3B6E" stroke="#3A2E28" strokeWidth="3" />
        <path d="M50 26 Q50 14 56 8" stroke="#3A2E28" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M56 14 Q74 6 84 16 Q70 26 56 14 Z" fill="#6DBE63" stroke="#3A2E28" strokeWidth="2" />
      </svg>
    )
  }
  return <div className="food">{inner}</div>
}

// でぃの の はなす・ふきだし・ひょうじょう を まとめた ふっく
function useDino(initialBubble) {
  const [mood, setMood] = useState('happy')
  const [talking, setTalking] = useState(false)
  const [bubble, setBubble] = useState(initialBubble)
  const [visual, setVisual] = useState('')
  const runRef = useRef(0)
  const recRef = useRef(null)

  const stop = useCallback(() => {
    runRef.current += 1
    cancelSpeech()
    if (recRef.current) {
      try {
        recRef.current.abort()
      } catch (e) {
        /* ignore */
      }
      recRef.current = null
    }
    setTalking(false)
  }, [])

  useEffect(() => () => stop(), [stop])

  const say = useCallback(async (text, { ja = '', mood: m, visual: v, rate } = {}) => {
    setBubble({ en: text, ja })
    if (m) setMood(m)
    if (v !== undefined) setVisual(v)
    await speakEn(text, { rate, onStart: () => setTalking(true) })
    setTalking(false)
  }, [])

  return { mood, setMood, talking, bubble, setBubble, visual, setVisual, runRef, recRef, stop, say }
}

function Stage({ dino, blank }) {
  return (
    <section className="stage">
      <div className="bubble">
        {dino.bubble.en && <div className="bubble-en">{dino.bubble.en}</div>}
        {blank && <div className="bubble-en bubble-blank">{blank}</div>}
        {dino.bubble.ja && <div className="bubble-ja">{dino.bubble.ja}</div>}
      </div>
      <div className="stage-row">
        <Dino mood={dino.mood} talking={dino.talking} />
        {dino.visual && <Visual key={dino.visual} v={dino.visual} />}
      </div>
    </section>
  )
}

/* ========================================================================
 * ことば（れっすん）
 * ==================================================================== */

function WordsApp() {
  const dino = useDino({ en: '', ja: '「はじめる」を おしてね' })
  const { mood, setMood, setBubble, setVisual, runRef, recRef, stop, say } = dino

  const [lessonId, setLessonId] = useState('l1')
  const [selected, setSelected] = useState(ALL_WORD_IDS)
  const [sub, setSub] = useState('story')
  const [playing, setPlaying] = useState(false)
  const [stepInfo, setStepInfo] = useState({ k: -1, n: 0 })

  const [answerStyle, setAnswerStyle] = useState('word')
  const [qOrder, setQOrder] = useState([])
  const [qIdx, setQIdx] = useState(0)
  const [qPhase, setQPhase] = useState('idle') // idle | asking | ready | listening | right | wrong | done
  const [score, setScore] = useState(0)
  const [heard, setHeard] = useState('')
  const [hintOn, setHintOn] = useState(false)
  const [note, setNote] = useState('')
  const triesRef = useRef(0)
  const SR = getSR()

  const lesson = LESSONS.find((l) => l.id === lessonId)
  const selectedWords = lesson.words.filter((w) => selected.includes(w.id))
  const currentWord = qOrder[qIdx]
  const isBusy = qPhase === 'asking'

  const stopAll = useCallback(() => {
    stop()
    setPlaying(false)
  }, [stop])

  const resetStage = (text) => {
    stopAll()
    setMood('happy')
    setVisual('')
    setQPhase('idle')
    setNote('')
    setHeard('')
    setBubble({ en: '', ja: text })
  }

  const toggleWord = (id) => {
    setSelected((cur) => {
      if (cur.includes(id)) {
        const remain = cur.filter((x) => x !== id)
        return lesson.words.some((w) => remain.includes(w.id)) ? remain : cur
      }
      return [...cur, id]
    })
  }

  const switchLesson = (id) => {
    setLessonId(id)
    setStepInfo({ k: -1, n: 0 })
    resetStage('「はじめる」を おしてね')
  }

  const switchSub = (s) => {
    setSub(s)
    resetStage('「はじめる」を おしてね')
  }

  /* ---------------------------- おはなし ---------------------------- */

  const playStory = async () => {
    stopAll()
    const id = runRef.current
    const steps = buildStory(lesson, selectedWords)
    setPlaying(true)
    steps.slice(0, 3).forEach((st) => prepareSpeech(st.en))
    for (let k = 0; k < steps.length; k++) {
      if (runRef.current !== id) return
      if (steps[k + 3]) prepareSpeech(steps[k + 3].en)
      setStepInfo({ k, n: steps.length })
      const s = steps[k]
      await say(s.en, { ja: s.ja, mood: s.mood, visual: s.visual })
      if (runRef.current !== id) return
      await sleep(350)
    }
    if (runRef.current === id) setPlaying(false)
  }

  /* ---------------------------- もんだい ---------------------------- */

  const askAt = async (order, i) => {
    stopAll()
    const id = runRef.current
    triesRef.current = 0
    setQIdx(i)
    setHeard('')
    setHintOn(false)
    setNote('')
    setQPhase('asking')
    const w = order[i]
    await say(lesson.q, { ja: `${lesson.qJa} こたえて みてね`, mood: 'ask', visual: w.emoji })
    if (runRef.current === id) setQPhase('ready')
  }

  const startQuiz = () => {
    const order = shuffle(selectedWords)
    setQOrder(order)
    setScore(0)
    askAt(order, 0)
  }

  const judge = async (alts, forced = false) => {
    const w = qOrder[qIdx]
    if (!w) return
    const ok = forced || matchesWord(alts, w)
    const id = runRef.current
    if (ok) {
      setQPhase('right')
      setScore((s) => s + 1)
      const line = lesson.right ? lesson.right(w) : `That's right! ${lesson.a(w)}`
      await say(line, { ja: 'せいかい！ すごいね！', mood: 'cheer' })
      return
    }
    triesRef.current += 1
    setQPhase('wrong')
    if (triesRef.current >= 2) {
      setHintOn(true)
      await say(`${lesson.a(w)} Say ${w.en}!`, {
        ja: `こたえは「${w.ja}」だよ。いっしょに いってみよう`,
        mood: w.mood,
      })
    } else {
      await say('Try again!', { ja: 'もういちど いってみよう', mood: 'ask' })
    }
    if (runRef.current === id) setQPhase('ready')
  }

  const listen = async () => {
    if (qPhase === 'listening') {
      try {
        recRef.current && recRef.current.stop()
      } catch (e) {
        /* ignore */
      }
      return
    }
    if (!SR) {
      setNote('この たんまつでは こえの はんてい が つかえません。いえたら「いえたよ！」を おしてね')
      return
    }
    stopAll()
    setNote('')
    setHeard('')
    setQPhase('listening')
    await sleep(250)
    try {
      recRef.current = recognizeOnce(SR, {
        onAlts: (alts) => {
          setHeard(alts[0] || '')
          judge(alts)
        },
        onError: (code) => {
          setNote(micErrorMessage(code))
          setQPhase((p) => (p === 'listening' ? 'ready' : p))
        },
        onEnd: (got) => {
          if (!got) setQPhase((p) => (p === 'listening' ? 'ready' : p))
        },
      })
    } catch (e) {
      setNote('まいくを はじめられませんでした。もういちど おしてね')
      setQPhase('ready')
    }
  }

  const modelVoice = () => {
    const w = currentWord
    if (!w) return
    stopAll()
    if (qPhase === 'wrong') setQPhase('ready')
    const text = answerStyle === 'phrase' ? lesson.a(w) : w.en
    say(text, { ja: `「${w.ja}」だよ`, mood: w.mood, rate: PREFS.rate * 0.85 })
  }

  const nextQuestion = async () => {
    if (qIdx + 1 < qOrder.length) {
      askAt(qOrder, qIdx + 1)
    } else {
      stopAll()
      setQPhase('done')
      setVisual('')
      await say('Great job!', { ja: 'よく できました！', mood: 'cheer' })
    }
  }

  const showBlank = sub === 'quiz' && answerStyle === 'phrase' && qPhase !== 'idle' && qPhase !== 'done'
  const locked = playing || isBusy || qPhase === 'listening'

  return (
    <>
      <div className="lesson-grid">
        {LESSONS.map((l) => (
          <button
            key={l.id}
            className={lessonId === l.id ? 'active' : ''}
            onClick={() => switchLesson(l.id)}
            disabled={locked}
          >
            {l.title}
          </button>
        ))}
      </div>

      <div className="toggle-row">
        <button className={sub === 'story' ? 'active' : ''} onClick={() => switchSub('story')}>
          おはなし
        </button>
        <button className={sub === 'quiz' ? 'active' : ''} onClick={() => switchSub('quiz')}>
          もんだい
        </button>
      </div>

      <Stage dino={dino} blank={showBlank ? lesson.blank : ''} />

      {sub === 'story' && (
        <section className="card">
          <p className="section-title">でぃのと おはなし</p>
          <p className="hint-text">でぃのが はなします。きいて まねしてみよう。</p>
          {playing && (
            <div className="dots">
              {Array.from({ length: stepInfo.n }).map((_, i) => (
                <span key={i} className={`dot${i <= stepInfo.k ? ' on' : ''}`} />
              ))}
            </div>
          )}
          <div className="button-row">
            <button className="btn-primary" onClick={playStory} disabled={playing}>
              {stepInfo.k >= 0 && !playing ? 'もういちど' : 'はじめる'}
            </button>
            <button className="btn-secondary" onClick={() => { stopAll(); setMood('happy') }} disabled={!playing}>
              とめる
            </button>
          </div>
        </section>
      )}

      {sub === 'quiz' && (
        <section className="card">
          <p className="section-title">でぃのの しつもん</p>
          <div className="toggle-row">
            <button
              className={answerStyle === 'word' ? 'active' : ''}
              onClick={() => setAnswerStyle('word')}
              disabled={isBusy || qPhase === 'listening'}
            >
              たんごで こたえる
            </button>
            <button
              className={answerStyle === 'phrase' ? 'active' : ''}
              onClick={() => setAnswerStyle('phrase')}
              disabled={isBusy || qPhase === 'listening'}
            >
              ぶんで こたえる
            </button>
          </div>

          {(qPhase === 'idle' || qPhase === 'done') && (
            <div className="button-row">
              {qPhase === 'done' && (
                <p className="score-line">
                  ⭐ {score} / {qOrder.length}　ぜんぶ できたね！
                </p>
              )}
              <button className="btn-primary" onClick={startQuiz}>
                {qPhase === 'done' ? 'もういちど' : 'はじめる'}
              </button>
            </div>
          )}

          {qPhase !== 'idle' && qPhase !== 'done' && (
            <>
              <p className="hint-text">
                {qIdx + 1} / {qOrder.length} もんめ　⭐ {score}
                {hintOn && currentWord ? `　ヒント：${currentWord.ja}` : ''}
              </p>

              {qPhase !== 'right' && (
                <div className="mic-area">
                  <button
                    className={`mic-btn${qPhase === 'listening' ? ' listening' : ''}`}
                    onClick={listen}
                    aria-label="おはなしする"
                  >
                    🎤
                  </button>
                  <span className="mic-label">
                    {qPhase === 'listening' ? 'きいているよ…（もういちど おすと おわり）' : 'おして おはなしする'}
                  </span>
                </div>
              )}

              {heard && qPhase !== 'right' && <p className="hint-text">きこえた ことば：{heard}</p>}
              {note && <p className="hint-text">{note}</p>}
              {!SR && (
                <p className="hint-text">
                  この たんまつでは こえの はんてい が つかえません。いえたら「いえたよ！」を おしてね。
                </p>
              )}

              <div className="button-row">
                {qPhase === 'right' ? (
                  <button className="btn-primary" onClick={nextQuestion}>
                    つぎへ
                  </button>
                ) : (
                  <>
                    <button className="btn-secondary" onClick={modelVoice} disabled={isBusy || qPhase === 'listening'}>
                      おてほんを きく
                    </button>
                    <button className="btn-yellow" onClick={() => judge([], true)} disabled={qPhase === 'listening'}>
                      いえたよ！
                    </button>
                  </>
                )}
                {hintOn && qPhase !== 'right' && (
                  <button className="btn-ghost" onClick={nextQuestion}>
                    つぎへ とばす
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      )}

      <section className="card">
        <p className="section-title">たんごを えらぶ</p>
        <p className="hint-text">あそびたい たんごを さわって えらんでね（ひとつは のこります）。</p>
        <div className="word-grid">
          {lesson.words.map((w) => (
            <button
              key={w.id}
              className={`word-card${selected.includes(w.id) ? ' selected' : ''}`}
              onClick={() => toggleWord(w.id)}
              disabled={locked}
            >
              <span className="word-emoji">
                <Visual v={w.emoji} />
              </span>
              <span className="word-en">{w.en}</span>
              <span className="word-ja">{w.ja}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

/* ========================================================================
 * ふぉにっくす（もじの おと・かきじゅん・あてっこ）
 * ==================================================================== */

// ゆびで なぞって れんしゅうする キャンバス
function TraceCanvas({ text }) {
  const ref = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)

  const paintGuide = useCallback(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#FFFDFA'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.font = '700 440px "Hiragino Maru Gothic ProN", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.lineWidth = 6
    ctx.strokeStyle = '#E3C9B1'
    ctx.setLineDash([16, 14])
    ctx.strokeText(text, c.width / 2, c.height * 0.78)
    ctx.setLineDash([])
  }, [text])

  useEffect(() => {
    paintGuide()
  }, [paintGuide])

  const pos = (e) => {
    const c = ref.current
    const r = c.getBoundingClientRect()
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height }
  }

  const stroke = (from, to) => {
    const ctx = ref.current.getContext('2d')
    ctx.strokeStyle = '#FF8A65'
    ctx.lineWidth = 24
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x, to.y)
    ctx.stroke()
  }

  const down = (e) => {
    e.preventDefault()
    ref.current.setPointerCapture(e.pointerId)
    drawing.current = true
    last.current = pos(e)
    stroke(last.current, last.current)
  }
  const move = (e) => {
    if (!drawing.current) return
    const p = pos(e)
    stroke(last.current, p)
    last.current = p
  }
  const up = () => {
    drawing.current = false
  }

  return (
    <>
      <canvas
        ref={ref}
        width={560}
        height={560}
        className="trace-canvas"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      />
      <div className="button-row">
        <button className="btn-secondary" onClick={paintGuide}>
          けして やりなおす
        </button>
      </div>
    </>
  )
}

function PhonicsApp() {
  const dino = useDino({ en: '', ja: 'もじを えらんで「きく」を おしてね' })
  const { setMood, setBubble, setVisual, runRef, recRef, stop, say } = dino

  const [li, setLi] = useState(0)
  const [sub, setSub] = useState('listen') // listen | trace | quiz
  const [upper, setUpper] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [listeningId, setListeningId] = useState('')
  const [note, setNote] = useState('')
  const [heard, setHeard] = useState('')

  const [qOrder, setQOrder] = useState([])
  const [qIdx, setQIdx] = useState(0)
  const [qPhase, setQPhase] = useState('idle') // idle | asking | ready | right | done
  const [score, setScore] = useState(0)
  const [wrongLetter, setWrongLetter] = useState('')
  const [qChoices, setQChoices] = useState([])
  const SR = getSR()

  const ph = PHONICS[li]
  const busy = playing || qPhase === 'asking' || !!listeningId

  const stopAll = useCallback(() => {
    stop()
    setPlaying(false)
    setListeningId('')
  }, [stop])

  const reset = (text) => {
    stopAll()
    setMood('happy')
    setVisual('')
    setQPhase('idle')
    setNote('')
    setHeard('')
    setWrongLetter('')
    setBubble({ en: '', ja: text })
  }

  const chooseLetter = (i) => {
    setLi(i)
    reset('「きく」を おしてね')
  }

  const chooseSub = (s) => {
    setSub(s)
    reset(s === 'listen' ? '「きく」を おしてね' : s === 'trace' ? 'ゆびで なぞって かいてみよう' : '「はじめる」を おしてね')
  }

  /* -------------------------------- きく -------------------------------- */

  const playLetter = async () => {
    stopAll()
    const id = runRef.current
    setPlaying(true)
    const steps = [
      { en: ph.letter, ja: `「${ph.letter}」だよ`, mood: 'happy', visual: '' },
      { en: ph.sound, ja: 'この おとを まねして みよう', mood: 'happy', rate: PREFS.rate * 0.8 },
      ...ph.words.map((w) => ({ en: w.en, ja: `「${w.ja}」`, mood: 'happy', visual: w.emoji })),
      { en: ph.sound, ja: 'おなじ おとから はじまるね！', mood: 'cheer' },
    ]
    steps.forEach((st) => prepareSpeech(st.en))
    for (const s of steps) {
      if (runRef.current !== id) return
      await say(s.en, { ja: s.ja, mood: s.mood, visual: s.visual, rate: s.rate })
      if (runRef.current !== id) return
      await sleep(450)
    }
    if (runRef.current === id) setPlaying(false)
  }

  const hearWord = (w) => {
    stopAll()
    say(w.en, { ja: `「${w.ja}」`, mood: 'happy', visual: w.emoji, rate: PREFS.rate * 0.85 })
  }

  const tryWord = async (w) => {
    if (listeningId === w.id) {
      try {
        recRef.current && recRef.current.stop()
      } catch (e) {
        /* ignore */
      }
      return
    }
    if (!SR) {
      setNote('この たんまつでは こえの はんてい が つかえません。おてほんを きいて まねしてみよう')
      return
    }
    stopAll()
    setNote('')
    setHeard('')
    setVisual(w.emoji)
    setBubble({ en: w.en, ja: 'いってみよう！' })
    setListeningId(w.id)
    await sleep(250)
    try {
      recRef.current = recognizeOnce(SR, {
        onAlts: async (alts) => {
          setHeard(alts[0] || '')
          setListeningId('')
          if (matchesWord(alts, w)) {
            await say(`Great! ${w.en}!`, { ja: 'じょうず！ よく いえたね', mood: 'cheer', visual: w.emoji })
          } else {
            await say('Try again!', { ja: 'もういちど いってみよう', mood: 'ask', visual: w.emoji })
          }
        },
        onError: (code) => {
          setNote(micErrorMessage(code))
          setListeningId('')
        },
        onEnd: () => setListeningId(''),
      })
    } catch (e) {
      setNote('まいくを はじめられませんでした。もういちど おしてね')
      setListeningId('')
    }
  }

  /* ------------------------------- あてる ------------------------------- */

  const askAt = async (order, i) => {
    stopAll()
    const id = runRef.current
    setQIdx(i)
    setWrongLetter('')
    const w = order[i]
    const others = shuffle(PHONICS.map((p) => p.letter).filter((l) => l !== w.letter)).slice(0, 3)
    setQChoices(shuffle([w.letter, ...others]))
    setQPhase('asking')
    await say(w.en, { ja: 'はじめの おとは どの もじかな？', mood: 'ask', visual: w.emoji, rate: PREFS.rate * 0.85 })
    if (runRef.current === id) setQPhase('ready')
  }

  const startQuiz = () => {
    const order = shuffle(PHONICS_WORDS).slice(0, 8)
    setQOrder(order)
    setScore(0)
    askAt(order, 0)
  }

  const pickLetter = async (L) => {
    const w = qOrder[qIdx]
    if (!w || qPhase !== 'ready') return
    if (L === w.letter) {
      setQPhase('right')
      setScore((s) => s + 1)
      await say(`Yes! ${w.en}. ${w.letter}!`, { ja: `せいかい！「${w.letter}」の おとだね`, mood: 'cheer' })
    } else {
      setWrongLetter(L)
      setQPhase('asking')
      await say('Try again!', { ja: 'もういちど かんがえよう', mood: 'ask' })
      setQPhase('ready')
    }
  }

  const nextQuestion = async () => {
    if (qIdx + 1 < qOrder.length) {
      askAt(qOrder, qIdx + 1)
    } else {
      stopAll()
      setQPhase('done')
      setVisual('')
      await say('Great job!', { ja: 'よく できました！', mood: 'cheer' })
    }
  }

  const replayWord = () => {
    const w = qOrder[qIdx]
    if (!w) return
    say(w.en, { ja: 'はじめの おとは どの もじかな？', mood: 'ask', visual: w.emoji, rate: PREFS.rate * 0.8 })
  }

  return (
    <>
      <div className="letter-grid">
        {PHONICS.map((p, i) => (
          <button key={p.letter} className={`letter-btn${i === li ? ' active' : ''}`} onClick={() => chooseLetter(i)} disabled={busy}>
            {p.letter} {p.lower}
          </button>
        ))}
      </div>

      <div className="toggle-row">
        <button className={sub === 'listen' ? 'active' : ''} onClick={() => chooseSub('listen')} disabled={busy}>
          きく
        </button>
        <button className={sub === 'trace' ? 'active' : ''} onClick={() => chooseSub('trace')} disabled={busy}>
          かく
        </button>
        <button className={sub === 'quiz' ? 'active' : ''} onClick={() => chooseSub('quiz')} disabled={busy}>
          あてる
        </button>
      </div>

      <Stage dino={dino} blank="" />

      {sub === 'listen' && (
        <section className="card">
          <p className="section-title">
            「{ph.letter} {ph.lower}」の おと
          </p>
          <div className="big-letter">
            {ph.letter} {ph.lower}
          </div>
          <div className="button-row">
            <button className="btn-primary" onClick={playLetter} disabled={playing}>
              おとを きく
            </button>
            <button className="btn-secondary" onClick={() => { stopAll(); setMood('happy') }} disabled={!playing}>
              とめる
            </button>
          </div>
          <p className="hint-text">ことばを さわると おてほんが きけるよ。マイクで いってみよう。</p>
          <div className="word-grid">
            {ph.words.map((w) => (
              <div key={w.id} className="phonics-word">
                <button className="word-card" onClick={() => hearWord(w)} disabled={playing || !!listeningId}>
                  <span className="word-emoji">{w.emoji}</span>
                  <span className="word-en">{w.en}</span>
                  <span className="word-ja">{w.ja}</span>
                </button>
                <button
                  className={`btn-yellow mini${listeningId === w.id ? ' listening-btn' : ''}`}
                  onClick={() => tryWord(w)}
                  disabled={playing || (!!listeningId && listeningId !== w.id)}
                >
                  {listeningId === w.id ? 'きいているよ…' : '🎤 いってみる'}
                </button>
              </div>
            ))}
          </div>
          {heard && <p className="hint-text">きこえた ことば：{heard}</p>}
          {note && <p className="hint-text">{note}</p>}
          <p className="hint-text">
            おとの こえは たんまつの よみあげで だしています。ほんとうの おとと すこし ちがうことが あるので、おうちの ひとと いっしょに まねしてね。
          </p>
        </section>
      )}

      {sub === 'trace' && (
        <section className="card">
          <p className="section-title">なぞって かこう</p>
          <div className="toggle-row">
            <button className={upper ? 'active' : ''} onClick={() => setUpper(true)}>
              おおもじ {ph.letter}
            </button>
            <button className={!upper ? 'active' : ''} onClick={() => setUpper(false)}>
              こもじ {ph.lower}
            </button>
          </div>
          <TraceCanvas text={upper ? ph.letter : ph.lower} />
          {upper && (
            <ol className="stroke-list">
              {ph.strokes.map((s, i) => (
                <li key={s}>
                  <span className="stroke-num">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      {sub === 'quiz' && (
        <section className="card">
          <p className="section-title">はじめの おとは どの もじ？</p>

          {(qPhase === 'idle' || qPhase === 'done') && (
            <div className="button-row">
              {qPhase === 'done' && (
                <p className="score-line">
                  ⭐ {score} / {qOrder.length}　ぜんぶ できたね！
                </p>
              )}
              <button className="btn-primary" onClick={startQuiz}>
                {qPhase === 'done' ? 'もういちど' : 'はじめる'}
              </button>
            </div>
          )}

          {qPhase !== 'idle' && qPhase !== 'done' && (
            <>
              <p className="hint-text">
                {qIdx + 1} / {qOrder.length} もんめ　⭐ {score}
              </p>
              <div className="letter-grid">
                {qChoices.map((L) => (
                  <button
                    key={L}
                    className={`letter-btn${wrongLetter === L ? ' wrong' : ''}`}
                    onClick={() => pickLetter(L)}
                    disabled={qPhase !== 'ready'}
                  >
                    {L}
                  </button>
                ))}
              </div>
              <div className="button-row">
                {qPhase === 'right' ? (
                  <button className="btn-primary" onClick={nextQuestion}>
                    つぎへ
                  </button>
                ) : (
                  <button className="btn-secondary" onClick={replayWord} disabled={qPhase === 'asking'}>
                    もういちど きく
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      )}
    </>
  )
}

/* ========================================================================
 * こえの せってい（はやさ・きれいな こえ）
 * ==================================================================== */

function VoiceSettings({ rate, changeRate, engine, changeEngine, kVoice, changeKVoice, voices, voiceURI, changeVoice }) {
  const tts = useTTSStatus()
  const pct = Math.round(tts.progress * 100)
  const ready = tts.status === 'ready'

  const prepare = async () => {
    try {
      await loadKokoro()
      changeEngine('kokoro')
    } catch (e) {
      /* エラーは じょうたいに のこる */
    }
  }

  return (
    <section className="card">
      <p className="section-title">こえの せってい</p>

      <div className="toggle-row">
        {[
          ['とても ゆっくり', 0.55],
          ['ゆっくり', 0.7],
          ['ふつう', 0.9],
        ].map(([label, r]) => (
          <button key={r} className={rate === r ? 'active' : ''} onClick={() => changeRate(r)}>
            {label}
          </button>
        ))}
      </div>

      {!ready && tts.status !== 'loading' && (
        <>
          <p className="hint-text">
            えいごの ネイティブに ちかい「きれいな こえ」を つかえます。はじめに データを ダウンロードします（やく 90MB）。wi-fiで おねがいします。いちど ダウンロードすると、つぎからは すぐ つかえます。
          </p>
          <div className="button-row">
            <button className="btn-primary" onClick={prepare}>
              きれいな えいごの こえを じゅんびする
            </button>
          </div>
          {tts.status === 'error' && (
            <p className="hint-text">じゅんびできませんでした。たんまつの こえで あそべます。（{tts.error.slice(0, 80)}）</p>
          )}
        </>
      )}

      {tts.status === 'loading' && (
        <>
          <p className="hint-text">じゅんびちゅう… {pct}%（とじないで まってね）</p>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${pct}%` }} />
          </div>
        </>
      )}

      {ready && (
        <>
          <div className="toggle-row">
            <button className={engine === 'kokoro' ? 'active' : ''} onClick={() => changeEngine('kokoro')}>
              きれいな こえ
            </button>
            <button className={engine === 'browser' ? 'active' : ''} onClick={() => changeEngine('browser')}>
              たんまつの こえ
            </button>
          </div>
          {engine === 'kokoro' && (
            <select className="voice-select" value={kVoice} onChange={(e) => changeKVoice(e.target.value)}>
              {KOKORO_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          )}
        </>
      )}

      {(engine === 'browser' || !ready) && voices.length > 0 && (
        <select className="voice-select" value={voiceURI} onChange={(e) => changeVoice(e.target.value)}>
          <option value="">おまかせ（いちばん きれいな こえを さがす）</option>
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name}（{v.lang}）
            </option>
          ))}
        </select>
      )}

      <div className="button-row">
        <button className="btn-secondary" onClick={() => speakEn("Hello! I'm Dino! How are you?")}>
          こえを きいてみる
        </button>
      </div>
      <p className="hint-text">
        「きれいな こえ」は アメリカえいごの こえです。ほんものの ひとの こえでは ないので、すこし ちがって きこえる ことが あります。たんまつの こえは、iPhoneの「せってい」で えいごの「ぷれみあむ」の こえを いれると もっと きれいになります。
      </p>
    </section>
  )
}

/* ========================================================================
 * アプリ ぜんたい
 * ==================================================================== */

const readStore = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback
  } catch (e) {
    return fallback
  }
}
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, String(value))
  } catch (e) {
    /* ignore */
  }
}

export default function App() {
  const [mode, setMode] = useState('words')
  const [voices, setVoices] = useState([])
  const [voiceURI, setVoiceURI] = useState(() => readStore('eigo_voice', ''))
  const [rate, setRate] = useState(() => Number(readStore('eigo_rate2', '0.7')) || 0.7)
  const [engine, setEngine] = useState(() => readStore('eigo_engine', 'browser'))
  const [kVoice, setKVoice] = useState(() => readStore('eigo_kvoice', 'am_michael'))

  PREFS.voiceURI = voiceURI
  PREFS.rate = rate
  PREFS.engine = engine
  PREFS.kVoice = kVoice

  // たんまつの こえの いちらん
  useEffect(() => {
    if (!('speechSynthesis' in window)) return undefined
    const synth = window.speechSynthesis
    const load = () => setVoices(synth.getVoices().filter((v) => /^en/i.test(v.lang)))
    load()
    synth.onvoiceschanged = load
    return () => {
      synth.onvoiceschanged = null
    }
  }, [])

  // iPhone で おとが でるように（さいしょの タップで おとを ゆるす）
  useEffect(() => {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'
    } catch (e) {
      /* ignore */
    }
    const unlock = () => {
      try {
        const ctx = getCtx()
        if (ctx.state === 'suspended') ctx.resume()
        const src = ctx.createBufferSource()
        src.buffer = ctx.createBuffer(1, 1, 22050)
        src.connect(ctx.destination)
        src.start(0)
      } catch (e) {
        /* ignore */
      }
    }
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('touchend', unlock)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('touchend', unlock)
    }
  }, [])

  // まえに「きれいな こえ」を えらんでいたら、じどうで よみこむ
  useEffect(() => {
    if (readStore('eigo_engine', 'browser') === 'kokoro') loadKokoro().catch(() => {})
  }, [])

  const changeVoice = (uri) => {
    setVoiceURI(uri)
    writeStore('eigo_voice', uri)
  }
  const changeRate = (r) => {
    setRate(r)
    writeStore('eigo_rate2', r)
  }
  const changeEngine = (e) => {
    setEngine(e)
    writeStore('eigo_engine', e)
  }
  const changeKVoice = (v) => {
    setKVoice(v)
    writeStore('eigo_kvoice', v)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="logo-dot" />
        <h1>えいごで あそぼう</h1>
      </header>

      <div className="toggle-row">
        <button className={mode === 'words' ? 'active' : ''} onClick={() => setMode('words')}>
          ことば
        </button>
        <button className={mode === 'phonics' ? 'active' : ''} onClick={() => setMode('phonics')}>
          ふぉにっくす
        </button>
      </div>

      {mode === 'words' ? <WordsApp key="words" /> : <PhonicsApp key="phonics" />}

      <VoiceSettings
        rate={rate}
        changeRate={changeRate}
        engine={engine}
        changeEngine={changeEngine}
        kVoice={kVoice}
        changeKVoice={changeKVoice}
        voices={voices}
        voiceURI={voiceURI}
        changeVoice={changeVoice}
      />
    </div>
  )
}
