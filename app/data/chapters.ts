export interface Choice {
  text: string;
  correct: boolean;
}

export interface Chapter {
  color: string;
  colorDark: string;
  buddy: string;
  conceptEmoji: string;
  conceptName: string;
  buddySays: string;
  defIcon: string;
  defText: string;
  codeTitle: string;
  code: string;
  question: string;
  questionCode: string | null;
  choices: Choice[];
  ok: string;
  bad: string;
  nextLabel: string;
}

export const chapters: Chapter[] = [
  {
    color: "#4D9FEC",
    colorDark: "#2a7bc8",
    buddy: "🦊",
    conceptEmoji: "📦",
    conceptName: "Variables",
    buddySays: `Hey! I'm <b>Byte the Fox</b> 🦊, your coding buddy! Today we're going on an adventure!<br/><br/>First, let's learn about <em>variables</em>. They're like little <b>treasure boxes</b> that store information!`,
    defIcon: "📦",
    defText: `A <code>variable</code> is like a labeled box. You give it a name and put a value inside. Later you can use that name to get the value back!`,
    codeTitle: "🎒 Byte packs for the journey",
    code: `<span class="code-kw">let</span> name = <span class="code-str">"Byte"</span>     <span class="code-cm">← stores a word</span>
<span class="code-kw">let</span> coins = <span class="code-num">10</span>       <span class="code-cm">← stores a number</span>
<span class="code-kw">let</span> hasSword = <span class="code-kw">true</span>  <span class="code-cm">← stores yes/no</span>`,
    question: "Byte packed 10 coins. What does this code store?",
    questionCode: null,
    choices: [
      { text: 'A box called "coins" holding the number 10 ✅', correct: true },
      { text: "It draws 10 golden coins on the screen 🪙", correct: false },
      { text: "It deletes all of Byte's coins forever 😱", correct: false },
      { text: "It counts to 10 really fast ⚡", correct: false },
    ],
    ok: `🎉 YES! "coins" is the box name, and 10 is what's stored inside. Whenever we write "coins" later in our code, we get 10 back! Byte is ready to go! 🦊`,
    bad: `Almost! Think of it like this: <code>let coins = 10</code> creates a box called "coins" and puts the number 10 inside. The name is "coins", the value is 10!`,
    nextLabel: "Next: Loops! 🔁",
  },
  {
    color: "#52C41A",
    colorDark: "#2d8c0a",
    buddy: "🦊",
    conceptEmoji: "🔁",
    conceptName: "Loops",
    buddySays: `We're in the <b>Mushroom Forest</b>! 🍄 I need to jump over <b>5 puddles</b>.<br/><br/>Writing "jump" 5 times is SO boring. That's why we use <em>loops</em> — they repeat code for us!`,
    defIcon: "🔁",
    defText: `A <code>loop</code> repeats the same code many times. Instead of writing the same thing over and over, you write it once and tell it how many times to repeat!`,
    codeTitle: "🍄 Jumping over puddles",
    code: `<span class="code-cm">// Without a loop — boring! 😴</span>
<span class="code-fn">jump</span>()
<span class="code-fn">jump</span>()
<span class="code-fn">jump</span>()

<span class="code-cm">// With a loop — awesome! 😎</span>
<span class="code-kw">for</span> (<span class="code-kw">let</span> i = <span class="code-num">0</span>; i &lt; <span class="code-num">5</span>; i++) {
  <span class="code-fn">jump</span>()   <span class="code-cm">← runs 5 times!</span>
}`,
    question: "How many times does Byte jump with this loop? 🐾",
    questionCode: `for (let i = 0; i < 3; i++) {\n  jump()\n}`,
    choices: [
      { text: "1 time 🐾", correct: false },
      { text: "2 times 🐾🐾", correct: false },
      { text: "3 times 🐾🐾🐾", correct: true },
      { text: "4 times 🐾🐾🐾🐾", correct: false },
    ],
    ok: `🌟 AMAZING! i starts at 0, then 1, then 2 — that's 3 jumps! When i reaches 3, the loop stops because 3 is NOT less than 3. Byte cleared all the puddles! 🎊`,
    bad: `Count with me: i=0 (jump!), i=1 (jump!), i=2 (jump!), i=3 (STOP — 3 is not less than 3). That's 3 jumps total! 🐾🐾🐾`,
    nextLabel: "Next: Functions! ⚙️",
  },
  {
    color: "#FF6B35",
    colorDark: "#c44a15",
    buddy: "🦊",
    conceptEmoji: "⚙️",
    conceptName: "Functions",
    buddySays: `Whoa, a <b>lava river</b>! 🌋 I need to build a bridge. I'm going to use the same <b>bridge spell</b> 3 times!<br/><br/>A <em>function</em> is like a spell you write once and can use again and again!`,
    defIcon: "⚙️",
    defText: `A <code>function</code> is a mini-program inside your program. You write it once, give it a name, then <em>call</em> it whenever you need it. Functions can take inputs and give back answers!`,
    codeTitle: "🌉 The bridge-building spell",
    code: `<span class="code-cm">// Write the spell once:</span>
<span class="code-kw">function</span> <span class="code-fn">buildBridge</span>(width) {
  <span class="code-fn">placeStones</span>(width)
  <span class="code-fn">addRailing</span>()
  <span class="code-kw">return</span> <span class="code-str">"Bridge ready! 🌉"</span>
}

<span class="code-cm">// Use it anytime!</span>
<span class="code-fn">buildBridge</span>(<span class="code-num">5</span>)
<span class="code-fn">buildBridge</span>(<span class="code-num">10</span>)`,
    question: "What does this function give back (return)? 🎁",
    questionCode: `function add(a, b) {\n  return a + b\n}\nadd(3, 4)`,
    choices: [
      { text: "3 (just the first number)", correct: false },
      { text: "4 (just the second number)", correct: false },
      { text: "7 (adds 3 + 4 together)", correct: true },
      { text: "Nothing at all", correct: false },
    ],
    ok: `🔥 PERFECT! add(3, 4) → a is 3, b is 4, so 3 + 4 = 7! The function does the math and "returns" (gives back) the answer. Functions are like little calculators! 🧮`,
    bad: `Trace it step by step: add(3, 4) — a = 3, b = 4 — then return a + b means return 3 + 4 = 7. The function gives back 7!`,
    nextLabel: "Next: If/Else! 🤔",
  },
  {
    color: "#FF6B9D",
    colorDark: "#c0366a",
    buddy: "🦊",
    conceptEmoji: "🤔",
    conceptName: "If / Else",
    buddySays: `There's a <b>guard dragon</b>! 🐉 It only lets me pass if I have <b>5 or more gems</b>.<br/><br/>Code can make decisions like this using <em>if / else</em>! If something is true — do one thing. Otherwise — do another!`,
    defIcon: "🤔",
    defText: `<code>if / else</code> lets your code make decisions! If a condition is <b>true</b>, run the first block. If it's <b>false</b>, run the else block. Only ONE block ever runs!`,
    codeTitle: "🐉 The dragon checkpoint",
    code: `<span class="code-kw">let</span> gems = <span class="code-num">7</span>

<span class="code-kw">if</span> (gems &gt;= <span class="code-num">5</span>) {
  <span class="code-fn">passTheDragon</span>()  <span class="code-cm">← 7 ≥ 5 is TRUE!</span>
} <span class="code-kw">else</span> {
  <span class="code-fn">runAway</span>()          <span class="code-cm">← skipped</span>
}`,
    question: "Byte has 3 gems. The dragon needs 5. What happens? 💎",
    questionCode: null,
    choices: [
      { text: "passTheDragon() runs — Byte sneaks past! 🐉", correct: false },
      { text: "runAway() runs — Byte runs away! 🏃‍♂️", correct: true },
      { text: "Both blocks run at the same time", correct: false },
      { text: "The code breaks — foxes can't count gems 🦊", correct: false },
    ],
    ok: `🌈 BRILLIANT! 3 >= 5 is FALSE, so the else block runs — Byte runs away! The dragon will have to wait for another day. if/else only ever runs ONE side! 🏃‍♂️💨`,
    bad: `Is 3 greater than or equal to 5? Nope! So the if condition is FALSE. When that happens, the else block runs instead — Byte has to run away! 🏃`,
    nextLabel: "Next: Objects! 📋",
  },
  {
    color: "#9B59B6",
    colorDark: "#6a2d8a",
    buddy: "🦊",
    conceptEmoji: "📋",
    conceptName: "Objects",
    buddySays: `We made it to the <b>Crystal Castle</b>! 🏰✨ I need to keep track of all my stuff — name, gems, health...<br/><br/>Instead of loads of separate boxes, I can put everything in one <em>object</em>! Like a character card in a game!`,
    defIcon: "📋",
    defText: `An <code>object</code> groups related information together. It has <b>keys</b> (like labels) and <b>values</b> (the actual info). Use a dot to get any piece: <code>byte.gems</code>`,
    codeTitle: "🦊 Byte's character card",
    code: `<span class="code-kw">const</span> byte = {
  name:   <span class="code-str">"Byte"</span>,
  gems:   <span class="code-num">12</span>,
  health: <span class="code-num">100</span>,
  hasSword: <span class="code-kw">true</span>
}

<span class="code-cm">// Get info with a dot:</span>
byte.name    <span class="code-cm">→ "Byte"</span>
byte.gems    <span class="code-cm">→ 12</span>`,
    question: "What does byte.health give us? 💖",
    questionCode: null,
    choices: [
      { text: '"health" — the key name as text', correct: false },
      { text: "100 — the value stored at health", correct: true },
      { text: "The whole byte object", correct: false },
      { text: "true — the last value in the object", correct: false },
    ],
    ok: `🏆 INCREDIBLE! byte.health goes to the "health" key and gives back 100. Dot notation is like pointing at a drawer in a filing cabinet and saying "give me what's in there!" 🗂️`,
    bad: `Dot notation finds the KEY and gives you the VALUE. Look at the object — health: 100 — so byte.health gives us 100, not the word "health"!`,
    nextLabel: "🎉 See my results!",
  },
];
