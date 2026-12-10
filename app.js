/* 비밀번호 생성기 — 모든 생성과 계산은 브라우저 안에서만 수행됩니다. */
'use strict';

/* ============================================================
   1. 단어 목록 (패스프레이즈용, 모두 소문자)
   ============================================================ */
const WORDLIST_EN = (
  'able acorn actor adult agent alarm album alert almond amber anchor angel ankle apple apron ' +
  'arbor arch arctic arena arrow artist atlas attic autumn avenue badge bagel baker bamboo ' +
  'banana bandit banjo barley barrel basil basket beach beacon beaver bell belt bench berry ' +
  'bicycle birch bird biscuit bishop bison blade blanket blimp block bloom blue board boat ' +
  'bobcat bolt bonus border bottle boulder bracket branch brave bread brick bridge bright ' +
  'broom brush bubble bucket buffalo bugle bunny butter button cabbage cabin cable cactus ' +
  'camel camera candle candy canoe canvas canyon captain caramel caravan carbon cargo carpet ' +
  'carrot castle cave cedar celery chalk chapel cherry chess chestnut chicken chimney chocolate ' +
  'cider cinema circus citizen city clam clarinet clay cliff clock cloud clover coach coast ' +
  'cobalt coconut coffee coin comet compass concert cone cookie coral cork corn corner ' +
  'cosmos cottage cotton couch country cougar court cousin crab cradle crane crayon cream ' +
  'creek cricket crimson cross crow crown crystal cube cucumber curtain cushion daffodil daisy ' +
  'dance dandelion danger dart dawn deer delta denim desert desk dessert diamond diary dice ' +
  'diesel digit dinner dolphin donkey donut door dragon drama drawer dream dress drift drum ' +
  'duck dune dusk eagle earth echo eclipse edge elbow elder elephant ember emerald engine ' +
  'envelope epic equal eraser essay estate evening event exit expert fable fabric factory ' +
  'falcon family farm feather fence fern ferry field filter finger fire flag flame flute foam ' +
  'fog foil forest fork fortress fossil fountain fox frame friend frog frost fruit fuel ' +
  'galaxy gallery garden garlic gate gauge gazelle gear gecko gem ghost giant gift ginger ' +
  'giraffe glacier glass globe glove gold goose gorilla gown grain grape grass gravity green ' +
  'grill grove guitar gulf habit hail hammer hamster harbor harp hawk hazel heart hedge hero ' +
  'hidden hill hive hobby hockey honey hood hook horizon horn horse hotel hour house humor ' +
  'hunter hut icicle igloo image inch ink insect iron island ivory jacket jade jaguar jasmine ' +
  'javelin jazz jelly jersey jewel journey judge juice jungle junior juniper jury justice ' +
  'kale kayak kettle key keyboard kilt kimono king kiosk kite kitten kiwi knee knife knight ' +
  'knot koala label lace ladder lagoon lake lamb lamp lance land lane lantern lark laser ' +
  'latch laundry lava lawn layer leaf league leather ledge leek legend lemon lens leopard ' +
  'letter lettuce level library lid light lily lime linen link lion liquid list lizard llama ' +
  'lobby lobster lock lotus lounge luck luggage lumber lunar lunch lynx magnet mahogany mail ' +
  'mango maple marble march market mask meadow medal melody melon mentor metal meteor method ' +
  'middle mildew mint mirror mission mitten model moment monarch monitor month moon moose ' +
  'morning mortar mosaic moss motel mother motion motor mountain mouse mouth muffin mug mule ' +
  'museum mushroom music napkin narrow nectar needle neon nest nettle nickel night noble ' +
  'nomad north novel nugget nutmeg oak oasis object ocean office olive omega onion opera ' +
  'orange orchid organ otter oven owl oxide oyster paddle pagoda paint palace palm panda ' +
  'panel pansy paper parade parcel park parrot parsley pasta path patio pattern peach peanut ' +
  'pearl pebble pecan pedal pencil penguin pepper perch petal pewter phone photo piano pickle ' +
  'pigeon pillow pilot pine pink pioneer pipe pistachio pitch planet plate plaza plum pocket ' +
  'poem poet point polar pond pony poplar poppy porch portal pottery powder prairie prism ' +
  'prize pub puzzle quartz queen quill quilt quince rabbit radar radio raft rail rain raisin ' +
  'rally ramp ranch raven ravine razor recipe reef region relay remedy ribbon rice ridge rifle ' +
  'ring river road roast robin robot rocket rodeo roof rook rope rose rosemary rowboat ruby ' +
  'rugby ruler rumor rustic saddle safari saffron sail salad salmon salon salt sample sand ' +
  'sandal sapphire sardine satin sauna scarf school science scissors scooter scout screen ' +
  'scroll sea seal season seat sedan seed selenite senate serve shade shadow shell shelter ' +
  'sherbet shield shirt shore shrimp shrine shuttle sidecar signal silk silver sink siren ' +
  'sketch ski skirt sky slate sled sleigh slide slipper slope smith snail snow soap soccer ' +
  'sock sofa soil solar soldier sonnet soprano sound soup south space spade sparrow spice ' +
  'spider spoon sport spring sprout spruce square squid stable stadium star starch station ' +
  'statue steam steel stem stereo stick stitch stone stool storm story stove strand stream ' +
  'street string studio study stump sugar suitcase summer summit sun sunflower sunset surf ' +
  'swallow swamp swan sweater swing switch sword syrup table tablet tail tale talent tambourine ' +
  'tangerine tank tape target task tax tea teacher teak teapot telescope temple tennis tent ' +
  'terrace theater theory thimble thistle thread throne thumb thunder ticket tide tiger tile ' +
  'timber time tin toast toffee tomato tone tongue tool tooth topaz torch tortoise towel tower ' +
  'town toy track trade trail train trap travel tray treasure tree trench triangle tribe trip ' +
  'trophy trout truck trumpet trunk trust tube tulip tuna tunnel turkey turtle twig twist ' +
  'umbrella uncle uniform union unit unity upper valley van vanilla vase vault velvet vendor ' +
  'verse vessel vest village vine violet violin visa vision voice volcano voyage waffle wagon ' +
  'waist walk wall walnut walrus wand warden warehouse warmth wasp watch water wave wax ' +
  'weather weaver web wedge well west whale wheat wheel whistle wild willow wind window wine ' +
  'wing winter wire wisdom wolf wonder wood wool word work world worm wrap wreath wrist yard ' +
  'yarn year yellow yogurt zebra zen zero zone'
).split(/\s+/).filter(Boolean);

const WORDLIST_KO = (
  '가방 가을 강아지 거울 계단 고양이 공원 과일 구름 기차 김치 꽃병 나무 나비 낙엽 노래 ' +
  '눈물 다리 달빛 당근 대나무 도시 돌고래 동굴 두부 등대 라면 레몬 마늘 마을 매미 ' +
  '메모 모래 목장 물고기 미술 바다 바람 바위 밤하늘 배추 별빛 병아리 복숭아 봄비 부엌 ' +
  '북극 비둘기 빗방울 사과 사막 산책 새벽 생일 서랍 선물 설탕 소나무 손목 수박 숲길 ' +
  '시계 신발 실크 아침 악기 안경 양초 어린이 얼음 여름 연필 열쇠 오렌지 옥수수 온천 ' +
  '요리 우산 우체국 운동 은하수 음악 의자 이불 인형 일기 자전거 장미 재킷 전등 정원 ' +
  '젖소 조약돌 종이 주머니 지도 진달래 창문 책상 천둥 체리 초콜릿 축제 치즈 친구 ' +
  '침대 커피 코끼리 콩나물 쿠키 탁자 태양 토끼 파도 팔찌 편지 포도 풍선 피아노 하늘 ' +
  '학교 햇살 호수 홍차 화분 횃불 휴지 거북이 고드름 관악기 광장 구슬 국수 귤 그릇 ' +
  '금붕어 기린 깃발 꼬리 꿀벌 낙타 남극 노을 농구 다람쥐 단풍 달걀 덮개 도토리 독서 ' +
  '드럼 등불 딸기 땅콩 뜨개질 라디오 마당 만화 망원경 머리카락 멜론 명절 모자 목도리 ' +
  '무지개 문어 물감 미역 민들레 바구니 바이올린 박수 반딧불 발자국 버섯 번개 베개 ' +
  '벽돌 병풍 보리밥 봉숭아 부채 분필 불꽃 비누 빨래 사탕 산호 살구 삼각형 상자 새해 ' +
  '샌드위치 서커스 석양 선풍기 소방차 손수건 송아지 수첩 스케치 슬리퍼 시금치 식탁 ' +
  '신문 심장 씨앗 아기 아몬드 약속 양말 여우 연못 영화 예술 옷장 완두콩 와플 우유 ' +
  '원숭이 월요일 유리 은행 음표 잉크 잔디 장갑 재봉틀 저녁 전화 접시 조개 종달새 ' +
  '주전자 줄넘기 지갑 지렁이 진주 찻잔 참새 책갈피 천사 청바지 초대장 촛불 추억 축구 ' +
  '치약 칠판 카메라 콜라 큰길 키위 타조 택시 터널 텐트 토마토 통나무 트렁크 파스타 ' +
  '팬케이크 펭귄 포크 표범 피자 필통 하마 항구 해바라기 햄버거 향수 현악기 형광등 ' +
  '호박 황소 회전목마 훈제 흙길 흰색'
).split(/\s+/).filter(Boolean);

/* ============================================================
   2. 문자군 · 흔한 패턴
   ============================================================ */
const CHAR_SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/'
};

/* 헷갈리는 문자: 눈으로 구분하기 어려운 글자 */
const AMBIGUOUS_CHARS = new Set('0O1lI|`\'"{}[]()/\\');

/* 흔히 유출된 비밀번호 상위권에 자주 나오는 문자열 */
const COMMON_PASSWORDS = [
  'password', 'password1', 'passw0rd', '123456', '1234567', '12345678', '123456789',
  '1234567890', '111111', '000000', '123123', '123321', '654321', 'qwerty', 'qwerty123',
  'qwertyuiop', 'abc123', 'abcd1234', 'iloveyou', 'admin', 'administrator', 'welcome',
  'welcome1', 'monkey', 'dragon', 'letmein', 'football', 'baseball', 'master', 'sunshine',
  'princess', 'login', 'starwars', 'hello123', 'freedom', 'whatever', 'trustno1', 'shadow',
  'superman', 'batman', 'computer', 'asdfgh', 'zxcvbn', '1q2w3e4r', '1qaz2wsx', 'aa123456',
  'dkssud', 'tkfkd', 'qkqh', 'dlstn', 'gksrmf', 'ahdma', 'rkdtlr', 'wlsdn'
];

const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', '!@#$%^&*()'];
const SEQUENCE_ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

/* ============================================================
   3. 암호학적 난수 (Math.random 사용 안 함)
   ============================================================ */
function cryptoFill(buf) {
  const c = (typeof globalThis !== 'undefined' && globalThis.crypto) || null;
  if (!c || typeof c.getRandomValues !== 'function') {
    throw new Error('crypto-unavailable');
  }
  c.getRandomValues(buf);
}

/* 시험에서 난수원을 바꿔 끼울 수 있게 한 겹 둡니다. */
let uint32Source = cryptoFill;

function setUint32Source(fn) {
  uint32Source = typeof fn === 'function' ? fn : cryptoFill;
}

/**
 * 0 이상 max-1 이하의 정수를 편향 없이 뽑습니다.
 * 2^32 를 max 로 나눈 나머지 구간(초과분)은 버리는 rejection sampling.
 */
function randomInt(max) {
  if (!Number.isInteger(max) || max < 1 || max > 4294967296) {
    throw new RangeError('randomInt: max must be an integer between 1 and 2^32');
  }
  if (max === 1) return 0;
  const range = 4294967296;
  const limit = Math.floor(range / max) * max;
  const buf = new Uint32Array(1);
  for (let tries = 0; tries < 1000; tries++) {
    uint32Source(buf);
    const value = buf[0] >>> 0;
    if (value < limit) return value % max;
  }
  /* 실제로는 도달하지 않는 안전망 (난수원이 망가진 경우) */
  uint32Source(buf);
  return (buf[0] >>> 0) % max;
}

function randomChar(chars) {
  return chars.charAt(randomInt(chars.length));
}

function shuffleInPlace(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const tmp = array[i];
    array[i] = array[j];
    array[j] = tmp;
  }
  return array;
}

function filterSet(chars, excludeAmbiguous) {
  if (!excludeAmbiguous) return chars;
  let out = '';
  for (const ch of chars) {
    if (!AMBIGUOUS_CHARS.has(ch)) out += ch;
  }
  return out;
}

/* ============================================================
   4. 생성기
   ============================================================ */
const PW_MIN = 8;
const PW_MAX = 64;

/**
 * @param {{length:number, upper:boolean, lower:boolean, digits:boolean, symbols:boolean,
 *          excludeAmbiguous:boolean, requireAll:boolean}} opts
 * @returns {{value:string, bits:number, pool:number}|{error:string}}
 */
function generatePassword(opts) {
  const length = Math.round(Number(opts.length));
  if (!Number.isFinite(length) || length < PW_MIN || length > PW_MAX) {
    return { error: '길이는 ' + PW_MIN + '자 이상 ' + PW_MAX + '자 이하로 정해 주세요.' };
  }
  const exclude = !!opts.excludeAmbiguous;
  const sets = [];
  if (opts.upper) sets.push(filterSet(CHAR_SETS.upper, exclude));
  if (opts.lower) sets.push(filterSet(CHAR_SETS.lower, exclude));
  if (opts.digits) sets.push(filterSet(CHAR_SETS.digits, exclude));
  if (opts.symbols) sets.push(filterSet(CHAR_SETS.symbols, exclude));

  const usable = sets.filter((s) => s.length > 0);
  if (usable.length === 0) {
    return { error: '문자 종류를 하나 이상 선택해 주세요.' };
  }
  const requireAll = !!opts.requireAll;
  if (requireAll && length < usable.length) {
    return { error: '선택한 문자 종류가 ' + usable.length + '가지라 길이가 너무 짧습니다.' };
  }

  const pool = usable.join('');
  const chars = [];
  if (requireAll) {
    for (const set of usable) chars.push(randomChar(set));
  }
  while (chars.length < length) chars.push(randomChar(pool));
  shuffleInPlace(chars);

  return {
    value: chars.join(''),
    bits: length * Math.log2(pool.length),
    pool: pool.length
  };
}

/**
 * 단어 목록에서 count개를 비복원 추출할 때의 엔트로피(bit).
 * 목록 크기가 언어마다 달라(영어 876·한국어 280) 같은 단어 수라도 값이 다릅니다.
 */
function passphraseBits(count, listLength) {
  let bits = 0;
  for (let i = 0; i < count; i++) bits += Math.log2(listLength - i);
  return bits;
}

/**
 * @param {{words:number, lang:'ko'|'en', separator:string, capitalize:boolean, addNumber:boolean}} opts
 */
function generatePassphrase(opts) {
  const list = opts.lang === 'ko' ? WORDLIST_KO : WORDLIST_EN;
  const count = Math.round(Number(opts.words));
  if (!Number.isFinite(count) || count < 3 || count > 8) {
    return { error: '단어 개수는 3개 이상 8개 이하로 정해 주세요.' };
  }

  /* 비복원 추출: 같은 단어가 두 번 나오지 않습니다. */
  const indices = [];
  for (let i = 0; i < list.length; i++) indices.push(i);
  const picked = [];
  let bits = passphraseBits(count, list.length);
  for (let i = 0; i < count; i++) {
    const j = i + randomInt(list.length - i);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
    picked.push(list[indices[i]]);
  }

  let words = picked.slice();
  if (opts.capitalize && opts.lang !== 'ko') {
    words = words.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  }

  const sepChoice = opts.separator || '-';
  const randomSep = sepChoice === 'random';
  const sepPool = ['.', '-', '_'];
  let value = '';
  for (let i = 0; i < words.length; i++) {
    if (i > 0) {
      if (randomSep) {
        value += sepPool[randomInt(sepPool.length)];
        bits += Math.log2(sepPool.length);
      } else if (sepChoice === 'space') {
        value += ' ';
      } else {
        value += sepChoice;
      }
    }
    value += words[i];
  }

  if (opts.addNumber) {
    value += String(10 + randomInt(90));
    bits += Math.log2(90);
  }

  return {
    value: value,
    bits: bits,
    words: picked.slice(),
    listLength: list.length,
    lang: opts.lang === 'ko' ? 'ko' : 'en'
  };
}

/**
 * 3연속(123·987)·3반복(111)을 피했을 때 남는 PIN 경우의 수.
 * 마지막 두 자리 (a, b) 상태로 DP를 돌려 정확히 셉니다.
 */
function pinAllowedCount(length) {
  if (!Number.isInteger(length) || length < 1) return 0;
  if (length === 1) return 10;
  if (length === 2) return 100;
  let dp = new Array(100).fill(0);
  for (let a = 0; a < 10; a++) {
    for (let b = 0; b < 10; b++) dp[a * 10 + b] = 1;
  }
  for (let len = 3; len <= length; len++) {
    const next = new Array(100).fill(0);
    for (let a = 0; a < 10; a++) {
      for (let b = 0; b < 10; b++) {
        const ways = dp[a * 10 + b];
        if (!ways) continue;
        for (let d = 0; d < 10; d++) {
          if (a === b && b === d) continue;
          if (b - a === 1 && d - b === 1) continue;
          if (a - b === 1 && b - d === 1) continue;
          next[b * 10 + d] += ways;
        }
      }
    }
    dp = next;
  }
  let total = 0;
  for (let i = 0; i < 100; i++) total += dp[i];
  return total;
}

/**
 * @param {{length:number, avoidPatterns:boolean}} opts
 */
function generatePin(opts) {
  const length = Math.round(Number(opts.length));
  if (!Number.isFinite(length) || length < 4 || length > 12) {
    return { error: 'PIN 길이는 4자리 이상 12자리 이하로 정해 주세요.' };
  }
  const digits = CHAR_SETS.digits;

  const isFlat = (s) => {
    if (!opts.avoidPatterns) return false;
    for (let i = 2; i < s.length; i++) {
      const a = s.charCodeAt(i - 2);
      const b = s.charCodeAt(i - 1);
      const c = s.charCodeAt(i);
      if (a === b && b === c) return true;
      if (b - a === 1 && c - b === 1) return true;
      if (a - b === 1 && b - c === 1) return true;
    }
    return false;
  };

  let value = '';
  for (let attempt = 0; attempt < 400; attempt++) {
    const chars = [];
    for (let i = 0; i < length; i++) chars.push(randomChar(digits));
    value = chars.join('');
    if (!isFlat(value)) break;
  }

  const rawBits = length * Math.log2(10);
  const constrained = !!opts.avoidPatterns;
  const rawTotal = Math.pow(10, length);
  if (!constrained) {
    return {
      value: value, bits: rawBits, rawBits: rawBits, pool: 10,
      combinations: rawTotal, rawCombinations: rawTotal, constrained: false, length: length
    };
  }

  /* 회피 옵션을 켜면 경우의 수가 줄어드므로, 남는 경우의 수로 엔트로피를 다시 계산합니다. */
  const allowed = pinAllowedCount(length);
  return {
    value: value,
    bits: Math.log2(allowed),
    rawBits: rawBits,
    pool: 10,
    combinations: allowed,
    rawCombinations: rawTotal,
    constrained: true,
    length: length
  };
}

/* ============================================================
   5. 강도 분석 (엔트로피 + 패턴 감점)
   ============================================================ */
function classifyChars(value) {
  const classes = {
    lower: /[a-z]/.test(value),
    upper: /[A-Z]/.test(value),
    digits: /[0-9]/.test(value),
    symbols: /[^a-zA-Z0-9]/.test(value),
    nonAscii: false
  };
  for (const ch of value) {
    if (ch.charCodeAt(0) > 127) {
      classes.nonAscii = true;
      break;
    }
  }
  return classes;
}

function poolSizeOf(classes) {
  let size = 0;
  if (classes.lower) size += 26;
  if (classes.upper) size += 26;
  if (classes.digits) size += 10;
  if (classes.symbols) size += 33;
  if (classes.nonAscii) size += 1000;
  return size;
}

function countSequentialRuns(value) {
  let extra = 0;
  let i = 0;
  const lower = value.toLowerCase();
  while (i < lower.length) {
    if (SEQUENCE_ALPHABET.indexOf(lower.charAt(i)) === -1) { i++; continue; }
    if (i + 2 >= lower.length) break;
    const a = SEQUENCE_ALPHABET.indexOf(lower.charAt(i));
    const b = SEQUENCE_ALPHABET.indexOf(lower.charAt(i + 1));
    const c = SEQUENCE_ALPHABET.indexOf(lower.charAt(i + 2));
    if ((b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) {
      let run = 3;
      let prev = c;
      let k = i + 3;
      const step = b - a;
      while (k < lower.length) {
        const next = SEQUENCE_ALPHABET.indexOf(lower.charAt(k));
        if (next === prev + step) { run++; prev = next; k++; } else break;
      }
      extra += Math.max(0, run - 2);
      i = k;
    } else {
      i++;
    }
  }
  return extra;
}

function hasKeyboardRun(value) {
  const lower = value.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    for (let i = 0; i + 4 <= row.length; i++) {
      const chunk = row.slice(i, i + 4);
      const reversed = chunk.split('').reverse().join('');
      if (lower.indexOf(chunk) !== -1 || lower.indexOf(reversed) !== -1) return true;
    }
  }
  return false;
}

function countRepeats(value) {
  let total = 0;
  let longest = 0;
  let runs = 0;
  let i = 0;
  while (i < value.length) {
    let j = i + 1;
    while (j < value.length && value.charAt(j) === value.charAt(i)) j++;
    if (j - i >= 2) {
      total += (j - i - 1);
      runs += 1;
      if (j - i > longest) longest = j - i;
    }
    i = j;
  }
  return { total: total, longest: longest, runs: runs };
}

function repeatedBlockLength(value) {
  const length = value.length;
  for (let size = 1; size <= 4; size++) {
    if (length < size * 2) break;
    const block = value.slice(0, size);
    let ok = true;
    for (let i = 0; i < length; i++) {
      if (value.charAt(i) !== block.charAt(i % size)) { ok = false; break; }
    }
    if (ok) return size;
  }
  return 0;
}

function hasDateLike(value) {
  if (/(19|20)\d{2}/.test(value)) return true;
  if (/\d{6,}/.test(value)) return true;
  return false;
}

/**
 * 비밀번호 강도를 추정합니다.
 * @param {string} password
 * @param {number} [knownBits] 생성기가 아는 이론 엔트로피 (있으면 이 값을 기준으로)
 */
function analyzePassword(password, knownBits) {
  const value = String(password == null ? '' : password);
  const classes = classifyChars(value);
  const pool = poolSizeOf(classes);
  const length = value.length;
  const notes = [];

  const classesCount =
    (classes.lower ? 1 : 0) + (classes.upper ? 1 : 0) + (classes.digits ? 1 : 0) +
    (classes.symbols ? 1 : 0) + (classes.nonAscii ? 1 : 0);

  if (length === 0) {
    return {
      length: 0, bits: 0, pool: 0, score: 0, label: '없음', crackSeconds: 0,
      crackText: '—', classes, classesCount: 0, notes: [], known: false
    };
  }

  const rawBits = pool > 0 ? length * Math.log2(pool) : 0;
  let bits = Number.isFinite(knownBits) ? Math.min(rawBits, knownBits) : rawBits;
  const known = Number.isFinite(knownBits);
  let penalty = 0;
  let forceWeak = false;

  const lower = value.toLowerCase();
  const commonExact = COMMON_PASSWORDS.indexOf(lower) !== -1;
  const commonSub = /password|passw0rd|admin|qwerty|welcome|letmein|iloveyou|abc123|monkey|dragon|dkssud|qkqh/.test(lower);

  if (commonExact) {
    penalty += 40;
    forceWeak = true;
    notes.push({ level: 'bad', text: '유출 목록에 자주 나오는 비밀번호와 같습니다. 다른 값을 쓰세요.' });
  } else if (commonSub) {
    penalty += 14;
    notes.push({ level: 'bad', text: '‘password’·‘admin’처럼 공격자가 먼저 넣어 보는 단어가 들어 있습니다.' });
  }

  const repeatInfo = countRepeats(value);
  if (repeatInfo.total > 0 && !known) {
    penalty += Math.min(12, repeatInfo.total * 1.6);
    notes.push({
      level: 'warn',
      text: repeatInfo.longest >= 3
        ? '같은 문자가 ' + repeatInfo.longest + '번 이어지는 곳이 있습니다.'
        : '같은 문자가 두 번 이어지는 곳이 ' + repeatInfo.runs + '군데 있습니다.'
    });
  }

  if (!known) {
    const seqExtra = countSequentialRuns(value);
    if (seqExtra > 0) {
      penalty += Math.min(12, seqExtra * 2);
      notes.push({ level: 'warn', text: 'abc·123처럼 이어지는 순서가 ' + seqExtra + '자리 있습니다.' });
    }

    if (hasKeyboardRun(value)) {
      penalty += 8;
      notes.push({ level: 'warn', text: '키보드 배열(qwerty·asdf·1234)이 그대로 들어 있습니다.' });
    }

    const blockLen = repeatedBlockLength(value);
    if (blockLen > 0 && length >= blockLen * 3) {
      penalty += 20;
      notes.push({ level: 'bad', text: '같은 덩어리(' + blockLen + '자)가 반복되는 형태입니다.' });
    }

    if (classes.digits && !classes.lower && !classes.upper && !classes.symbols) {
      notes.push({ level: 'warn', text: '숫자만으로 되어 있어 경우의 수가 적습니다.' });
    }
    if (classes.digits && hasDateLike(value)) {
      penalty += 4;
      notes.push({ level: 'warn', text: '생년월일·연도로 보이는 숫자가 들어 있습니다.' });
    }

    const distinct = new Set(value.split('')).size;
    if (length >= 6 && distinct / length < 0.5) {
      penalty += 4;
      notes.push({ level: 'warn', text: '쓰인 글자의 종류가 적어 반복이 많습니다(' + distinct + '종).' });
    }

    if (length < 8) {
      notes.push({ level: 'warn', text: '8자 미만은 요즘 기준으로 짧습니다.' });
    }
  } else {
    notes.push({ level: 'good', text: '암호학적 난수로 방금 생성된 값입니다. 사람이 만든 패턴이 없습니다.' });
  }

  if (classes.nonAscii) {
    notes.push({ level: 'info', text: '한글·기호 등 비ASCII 문자가 있습니다. 일부 사이트는 입력을 받지 않을 수 있습니다.' });
  }

  if (!known) bits = Math.max(0, bits - penalty);
  if (forceWeak) bits = Math.min(bits, 10);

  const score = scoreOfBits(bits);
  const crackSeconds = bits > 0 ? Math.pow(2, bits - 1) / 1e10 : 0;

  return {
    length,
    bits,
    rawBits,
    penalty: known ? 0 : penalty,
    pool,
    score,
    label: LABELS[score],
    crackSeconds,
    crackText: formatCrackTime(crackSeconds),
    classes,
    classesCount,
    notes,
    known
  };
}

const LABELS = ['매우 약함', '약함', '보통', '강함', '매우 강함'];

/** 결과 엔트로피가 어떤 문자 풀·목록에서 나온 값인지 짧게 설명합니다. */
function describePool(kind, result) {
  if (kind === 'password') {
    return '실제 문자 ' + result.pool + '종 × ' + String(result.value ? result.value.length : 0) + '자 기준';
  }
  if (kind === 'passphrase') {
    return (result.lang === 'ko' ? '한국어' : '영어') + ' 단어 ' + result.listLength + '개 기준';
  }
  return result.constrained ? '숫자 10종 · 3연속·3반복 회피 반영' : '숫자 10종 기준';
}

/** 결과와 함께 보여 줄 생성 방식별 추가 안내. */
function generationNotes(kind, result) {
  const notes = [];
  if (kind === 'pin' && result.constrained) {
    notes.push({
      level: 'info',
      text: '3연속·3반복 회피를 켜서 경우의 수가 ' + formatNumber(result.rawCombinations) +
        '가지에서 ' + formatNumber(result.combinations) + '가지로 줄었습니다. 엔트로피도 ' +
        result.rawBits.toFixed(2) + 'bit → ' + result.bits.toFixed(2) + 'bit로 계산했습니다.'
    });
  }
  return notes;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return '—';
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 엔트로피 표시: 표와 같은 소수 한 자리로 보여 섞이지 않게 합니다. */
function formatBits(bits) {
  if (!Number.isFinite(bits)) return '—';
  return bits.toFixed(1) + ' bit';
}

function scoreOfBits(bits) {
  if (!Number.isFinite(bits) || bits < 28) return 0;
  if (bits < 45) return 1;
  if (bits < 60) return 2;
  if (bits < 80) return 3;
  return 4;
}

/**
 * 초당 100억 회(빠른 해시 · GPU) 시도를 가정한 평균 해독 시간.
 */
function formatCrackTime(seconds) {
  if (!Number.isFinite(seconds)) return '사실상 불가능';
  if (seconds <= 0) return '즉시';
  if (seconds < 1) return '1초 미만';
  if (seconds < 60) return Math.round(seconds) + '초';
  if (seconds < 3600) return Math.round(seconds / 60) + '분';
  if (seconds < 86400) return Math.round(seconds / 3600) + '시간';
  if (seconds < 86400 * 365) return Math.round(seconds / 86400) + '일';

  const years = seconds / (86400 * 365.25);
  if (years < 1e4) return Math.round(years).toLocaleString('ko-KR') + '년';

  const exponent = Math.floor(Math.log10(years));
  const mantissa = years / Math.pow(10, exponent);
  return '약 ' + mantissa.toFixed(1) + '×10^' + exponent + '년';
}

function yearsFromSeconds(seconds) {
  return seconds / (86400 * 365.25);
}

/* ============================================================
   6. 화면 (DOM)
   ============================================================ */
function init() {
  const $ = (id) => document.getElementById(id);

  const el = {
    tabPassword: $('tabPassword'),
    tabPassphrase: $('tabPassphrase'),
    tabPin: $('tabPin'),
    panelPassword: $('panelPassword'),
    panelPassphrase: $('panelPassphrase'),
    panelPin: $('panelPin'),

    pwLength: $('pwLength'),
    pwLengthNum: $('pwLengthNum'),
    optUpper: $('optUpper'),
    optLower: $('optLower'),
    optDigits: $('optDigits'),
    optSymbols: $('optSymbols'),
    optExclude: $('optExclude'),
    optRequire: $('optRequire'),

    ppWords: $('ppWords'),
    ppWordsNum: $('ppWordsNum'),
    ppWordsHint: $('ppWordsHint'),
    ppSeparator: $('ppSeparator'),
    ppCapital: $('ppCapital'),
    ppNumber: $('ppNumber'),
    ppLang: $('ppLang'),

    pinLength: $('pinLength'),
    pinLengthNum: $('pinLengthNum'),
    pinAvoid: $('pinAvoid'),

    resultValue: $('resultValue'),
    resultKind: $('resultKind'),
    resultLabel: $('resultLabel'),
    resultBits: $('resultBits'),
    resultPool: $('resultPool'),
    resultCrack: $('resultCrack'),
    resultNotes: $('resultNotes'),
    resultMeter: $('resultMeter'),

    btnGenerate: $('btnGenerate'),
    btnCopy: $('btnCopy'),
    btnReveal: $('btnReveal'),

    historyList: $('historyList'),
    historyEmpty: $('historyEmpty'),

    checkInput: $('checkInput'),
    checkReveal: $('checkReveal'),
    checkLabel: $('checkLabel'),
    checkBits: $('checkBits'),
    checkCrack: $('checkCrack'),
    checkNotes: $('checkNotes'),
    checkMeter: $('checkMeter'),
    checkSummary: $('checkSummary'),

    themeToggle: $('themeToggle'),
    toast: $('toast'),
    year: $('year')
  };

  const state = {
    tab: 'password',
    current: null,
    revealed: true,
    checkRevealed: false,
    history: [],
    toastTimer: 0
  };

  const meterSegs = [];
  for (let i = 1; i <= 5; i++) meterSegs.push($('seg' + i));
  const checkSegs = [];
  for (let i = 1; i <= 5; i++) checkSegs.push($('cseg' + i));

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function showToast(message, isError) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.hidden = false;
    el.toast.classList.toggle('err', !!isError);
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.toast.hidden = true;
    }, 2600);
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function paintMeter(segs, score) {
    for (let i = 0; i < segs.length; i++) {
      const node = segs[i];
      if (!node) continue;
      node.className = 'meter-seg' + (i <= score ? ' on s' + score : '');
    }
  }

  function notesHtml(notes) {
    if (!notes.length) return '';
    return notes.map(function (note) {
      return '<li class="note ' + note.level + '">' + escapeHtml(note.text) + '</li>';
    }).join('');
  }

  /* ---------- 옵션 읽기 ---------- */
  function passwordOptions() {
    return {
      length: clamp(parseInt(el.pwLength.value, 10) || 16, PW_MIN, PW_MAX),
      upper: !!el.optUpper.checked,
      lower: !!el.optLower.checked,
      digits: !!el.optDigits.checked,
      symbols: !!el.optSymbols.checked,
      excludeAmbiguous: !!el.optExclude.checked,
      requireAll: !!el.optRequire.checked
    };
  }

  function passphraseOptions() {
    return {
      words: clamp(parseInt(el.ppWords.value, 10) || 5, 3, 8),
      lang: el.ppLang.value === 'ko' ? 'ko' : 'en',
      separator: el.ppSeparator.value || '-',
      capitalize: !!el.ppCapital.checked,
      addNumber: !!el.ppNumber.checked
    };
  }

  function pinOptions() {
    return {
      length: clamp(parseInt(el.pinLength.value, 10) || 6, 4, 12),
      avoidPatterns: !!el.pinAvoid.checked
    };
  }

  /* ---------- 패스프레이즈 안내 (언어·단어 수에 따라 다시 계산) ---------- */
  function updatePassphraseHint() {
    if (!el.ppWordsHint) return;
    const opts = passphraseOptions();
    const list = opts.lang === 'ko' ? WORDLIST_KO : WORDLIST_EN;
    const n = list.length;
    const langName = opts.lang === 'ko' ? '한국어' : '영어';
    const current = passphraseBits(opts.words, n);
    const five = passphraseBits(5, n);
    const four = passphraseBits(4, n);
    const three = passphraseBits(3, n);
    let text = langName + ' 단어 ' + n + '개 중 ' + opts.words + '개를 고르면 약 ' +
      current.toFixed(1) + 'bit입니다.';
    if (opts.words < 5) {
      text += ' 5개는 약 ' + five.toFixed(1) + 'bit이니 5개 이상을 권장합니다.';
    } else {
      text += ' 4개는 약 ' + four.toFixed(1) + 'bit, 3개는 약 ' + three.toFixed(1) + 'bit로 금방 약해집니다.';
    }
    text += ' 구분 기호·끝 숫자 엔트로피는 여기에 더해집니다.';
    el.ppWordsHint.textContent = text;
  }

  /* ---------- 결과 표시 ---------- */
  function setResult(kind, result) {
    if (result.error) {
      showToast(result.error, true);
      return;
    }
    const analysis = analyzePassword(result.value, result.bits);
    const notes = analysis.notes.concat(generationNotes(kind, result));
    state.current = {
      kind: kind,
      value: result.value,
      bits: result.bits,
      analysis: analysis
    };

    el.resultValue.textContent = result.value;
    el.resultValue.classList.toggle('masked', !state.revealed);
    el.resultKind.textContent = kind === 'password' ? '비밀번호' : kind === 'passphrase' ? '패스프레이즈' : 'PIN';
    el.resultLabel.textContent = analysis.label;
    el.resultLabel.dataset.score = String(analysis.score);
    el.resultBits.textContent = formatBits(analysis.bits);
    if (el.resultPool) el.resultPool.textContent = describePool(kind, result);
    el.resultCrack.textContent = analysis.crackText;
    el.resultNotes.innerHTML = notesHtml(notes);
    paintMeter(meterSegs, analysis.score);

    el.btnReveal.textContent = state.revealed ? '가리기' : '보기';
    el.btnReveal.setAttribute('aria-pressed', state.revealed ? 'false' : 'true');
  }

  function generate(record) {
    let result;
    try {
      if (state.tab === 'password') {
        result = generatePassword(passwordOptions());
      } else if (state.tab === 'passphrase') {
        result = generatePassphrase(passphraseOptions());
      } else {
        result = generatePin(pinOptions());
      }
    } catch (err) {
      showToast('이 브라우저에서는 안전한 난수(crypto)를 쓸 수 없습니다. 최신 브라우저로 열어 주세요.', true);
      return;
    }
    if (result.error) {
      showToast(result.error, true);
      return;
    }
    setResult(state.tab, result);
    if (record) addHistory(state.tab, result.value, result.bits);
  }

  function addHistory(kind, value, bits) {
    if (state.history.length && state.history[0].value === value) return;
    state.history = state.history.filter(function (item) {
      return item.value !== value;
    });
    state.history.unshift({
      kind: kind,
      value: value,
      bits: Number(bits.toFixed(1))
    });
    state.history = state.history.slice(0, 5);
    renderHistory();
  }

  function renderHistory() {
    if (!el.historyList) return;
    if (!state.history.length) {
      el.historyList.innerHTML = '';
      if (el.historyEmpty) el.historyEmpty.hidden = false;
      return;
    }
    if (el.historyEmpty) el.historyEmpty.hidden = true;
    el.historyList.innerHTML = state.history.map(function (item, index) {
      const label = item.kind === 'password' ? '비밀번호' : item.kind === 'passphrase' ? '패스프레이즈' : 'PIN';
      return '<li class="history-item">' +
        '<span class="history-kind">' + label + '</span>' +
        '<code class="history-value">' + escapeHtml(item.value) + '</code>' +
        '<span class="history-bits">' + item.bits + ' bit</span>' +
        '<button type="button" class="link-btn history-copy" data-index="' + index + '">복사</button>' +
        '</li>';
    }).join('');
    const buttons = el.historyList.querySelectorAll('.history-copy');
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        const index = parseInt(event.currentTarget.getAttribute('data-index'), 10);
        const item = state.history[index];
        if (item) copyText(item.value, '복사했습니다. 붙여넣을 곳에 바로 쓸 수 있어요.');
      });
    }
  }

  /* ---------- 복사 ---------- */
  function copyText(text, okMessage) {
    if (!text) return;

    function fallback() {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand && document.execCommand('copy');
        document.body.removeChild(area);
        showToast(ok ? okMessage : '복사하지 못했습니다. 값을 직접 선택해 복사해 주세요.', !ok);
      } catch (err) {
        showToast('복사하지 못했습니다. 값을 직접 선택해 복사해 주세요.', true);
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMessage, false);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- 탭 ---------- */
  function setTab(tab) {
    state.tab = tab;
    const tabs = [
      { key: 'password', button: el.tabPassword, panel: el.panelPassword },
      { key: 'passphrase', button: el.tabPassphrase, panel: el.panelPassphrase },
      { key: 'pin', button: el.tabPin, panel: el.panelPin }
    ];
    tabs.forEach(function (item) {
      const active = item.key === tab;
      if (item.button) {
        item.button.classList.toggle('active', active);
        item.button.setAttribute('aria-selected', active ? 'true' : 'false');
        item.button.tabIndex = active ? 0 : -1;
      }
      if (item.panel) item.panel.hidden = !active;
    });
    generate(true);
  }

  /* ---------- 길이 입력 동기화 ---------- */
  function bindLength(rangeEl, numberEl, min, max, onChange) {
    if (rangeEl) {
      rangeEl.addEventListener('input', function () {
        const value = clamp(parseInt(rangeEl.value, 10) || min, min, max);
        if (numberEl) numberEl.value = String(value);
        onChange(false);
      });
    }
    if (numberEl) {
      numberEl.addEventListener('input', function () {
        const value = clamp(parseInt(numberEl.value, 10) || min, min, max);
        if (rangeEl) rangeEl.value = String(value);
        onChange(false);
      });
      numberEl.addEventListener('change', function () {
        const value = clamp(parseInt(numberEl.value, 10) || min, min, max);
        numberEl.value = String(value);
        if (rangeEl) rangeEl.value = String(value);
      });
    }
  }

  /* ---------- 강도 검사기 ---------- */
  function updateChecker() {
    const value = el.checkInput.value;
    if (!value) {
      el.checkSummary.textContent = '비밀번호를 입력하면 강도를 계산합니다.';
      el.checkLabel.textContent = '대기';
      el.checkLabel.dataset.score = '0';
      el.checkBits.textContent = '0 bit';
      el.checkCrack.textContent = '—';
      el.checkNotes.innerHTML = '';
      paintMeter(checkSegs, -1);
      return;
    }
    const analysis = analyzePassword(value);
    el.checkSummary.textContent = analysis.length + '자 · 문자 ' + analysis.classesCount + '종';
    el.checkLabel.textContent = analysis.label;
    el.checkLabel.dataset.score = String(analysis.score);
    el.checkBits.textContent = formatBits(analysis.bits);
    el.checkCrack.textContent = analysis.crackText;
    const notes = analysis.notes.slice();
    if (!notes.length) {
      notes.push({ level: 'good', text: '뚜렷한 약점 패턴이 발견되지 않았습니다.' });
    }
    el.checkNotes.innerHTML = notesHtml(notes);
    paintMeter(checkSegs, analysis.score);
  }

  /* ---------- 초기 연결 ---------- */
  const yearNode = el.year;
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  if (el.tabPassword) el.tabPassword.addEventListener('click', function () { setTab('password'); });
  if (el.tabPassphrase) el.tabPassphrase.addEventListener('click', function () { setTab('passphrase'); });
  if (el.tabPin) el.tabPin.addEventListener('click', function () { setTab('pin'); });

  bindLength(el.pwLength, el.pwLengthNum, PW_MIN, PW_MAX, function () { generate(false); });
  bindLength(el.ppWords, el.ppWordsNum, 3, 8, function () { updatePassphraseHint(); generate(false); });
  bindLength(el.pinLength, el.pinLengthNum, 4, 12, function () { generate(false); });

  ['optUpper', 'optLower', 'optDigits', 'optSymbols', 'optExclude', 'optRequire',
    'ppSeparator', 'ppCapital', 'ppNumber', 'ppLang', 'pinAvoid'].forEach(function (key) {
    const node = el[key];
    if (!node) return;
    node.addEventListener('change', function () { generate(false); });
    node.addEventListener('input', function () { generate(false); });
  });

  if (el.ppLang) {
    el.ppLang.addEventListener('change', function () {
      if (el.ppCapital) {
        const korean = el.ppLang.value === 'ko';
        el.ppCapital.disabled = korean;
        if (korean) el.ppCapital.checked = false;
      }
      updatePassphraseHint();
      generate(false);
    });
  }

  if (el.btnGenerate) el.btnGenerate.addEventListener('click', function () { generate(true); });
  if (el.btnCopy) {
    el.btnCopy.addEventListener('click', function () {
      if (!state.current) return;
      addHistory(state.current.kind, state.current.value, state.current.bits);
      copyText(state.current.value, '복사했습니다. 30초 안에 붙여넣어 사용하세요.');
    });
  }
  if (el.btnReveal) {
    el.btnReveal.addEventListener('click', function () {
      state.revealed = !state.revealed;
      el.resultValue.classList.toggle('masked', !state.revealed);
      el.btnReveal.textContent = state.revealed ? '가리기' : '보기';
      el.btnReveal.setAttribute('aria-pressed', state.revealed ? 'false' : 'true');
    });
  }
  if (el.checkInput) {
    el.checkInput.addEventListener('input', updateChecker);
    el.checkInput.addEventListener('change', updateChecker);
  }
  if (el.checkReveal) {
    el.checkReveal.addEventListener('click', function () {
      state.checkRevealed = !state.checkRevealed;
      el.checkInput.type = state.checkRevealed ? 'text' : 'password';
      el.checkReveal.textContent = state.checkRevealed ? '가리기' : '보기';
      el.checkReveal.setAttribute('aria-pressed', state.checkRevealed ? 'true' : 'false');
    });
  }

  if (el.themeToggle) {
    el.themeToggle.addEventListener('click', function () {
      const root = document.documentElement;
      const current = root.getAttribute('data-theme');
      const dark = current ? current === 'dark'
        : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.setAttribute('data-theme', dark ? 'light' : 'dark');
    });
  }

  document.addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && state.current) {
      event.preventDefault();
      copyText(state.current.value, '복사했습니다.');
    }
  });

  /* 첫 결과 */
  updatePassphraseHint();
  generate(true);

  /* 시험용 (화면에는 영향 없음) */
  window.__pgActions = {
    setTab: setTab,
    generate: generate,
    getState: function () { return state; }
  };
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

/* Node 등 DOM 없는 환경에서 계산 함수를 시험할 수 있게 내보냅니다. */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    WORDLIST_EN,
    WORDLIST_KO,
    CHAR_SETS,
    AMBIGUOUS_CHARS,
    COMMON_PASSWORDS,
    randomInt,
    setUint32Source,
    generatePassword,
    generatePassphrase,
    generatePin,
    passphraseBits,
    pinAllowedCount,
    describePool,
    analyzePassword,
    formatCrackTime,
    formatBits,
    scoreOfBits,
    countSequentialRuns,
    countRepeats,
    hasKeyboardRun,
    repeatedBlockLength,
    PW_MIN,
    PW_MAX
  };
}
