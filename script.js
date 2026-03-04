

var qwertyToUkrainian = {
 
  'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г',
  'i': 'ш', 'o': 'щ', 'p': 'з', '[': 'х', ']': 'ї', 'a': 'ф', 's': 'і',
  'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о', 'k': 'л', 'l': 'д',
  ';': 'ж', "'": 'є', 'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и',
  'n': 'т', 'm': 'ь', ',': 'б', '.': 'ю', '/': '.', '`': 'ґ', '\\': 'ї',

  'Q': 'Й', 'W': 'Ц', 'E': 'У', 'R': 'К', 'T': 'Е', 'Y': 'Н', 'U': 'Г',
  'I': 'Ш', 'O': 'Щ', 'P': 'З', '{': 'Х', '}': 'Ї', 'A': 'Ф', 'S': 'І',
  'D': 'В', 'F': 'А', 'G': 'П', 'H': 'Р', 'J': 'О', 'K': 'Л', 'L': 'Д',
  ':': 'Ж', '"': 'Є', 'Z': 'Я', 'X': 'Ч', 'C': 'С', 'V': 'М', 'B': 'И',
  'N': 'Т', 'M': 'Ь', '<': 'Б', '>': 'Ю', '?': ',', '~': 'Ґ', '|': 'Ї'
};

var ukrainianToQwerty = {};
var qKeys = Object.keys(qwertyToUkrainian);
for (var i = 0; i < qKeys.length; i++) {
  ukrainianToQwerty[qwertyToUkrainian[qKeys[i]]] = qKeys[i];
}




var latinToPolishMap = {
  'a[': 'ą', 'A[': 'Ą',
  'c[': 'ć', 'C[': 'Ć',
  'e[': 'ę', 'E[': 'Ę',
  'l[': 'ł', 'L[': 'Ł',
  'n[': 'ń', 'N[': 'Ń',
  'o[': 'ó', 'O[': 'Ó',
  's[': 'ś', 'S[': 'Ś',
  'x[': 'ź', 'X[': 'Ź',
  'z[': 'ż', 'Z[': 'Ż'
};


var polishDiacriticsFromAscii = {
  'a\\': 'ą', 'A\\': 'Ą',
  'c\\': 'ć', 'C\\': 'Ć',
  'e\\': 'ę', 'E\\': 'Ę',
  'l\\': 'ł', 'L\\': 'Ł',
  'n\\': 'ń', 'N\\': 'Ń',
  'o\\': 'ó', 'O\\': 'Ó',
  's\\': 'ś', 'S\\': 'Ś',
  'x\\': 'ź', 'X\\': 'Ź',
  'z\\': 'ż', 'Z\\': 'Ż'
};


var polishSingleSubstitutions = {
  '|': 'ł',
  '\\': 'ł'
};


var polishToLatinMap = {
  'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n',
  'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z',
  'Ą': 'A', 'Ć': 'C', 'Ę': 'E', 'Ł': 'L', 'Ń': 'N',
  'Ó': 'O', 'Ś': 'S', 'Ź': 'Z', 'Ż': 'Z'
};


var polishChars = 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ';





function validateInput(text) {

  var allowedPattern = /^[A-Za-z\u0400-\u04FF\u0104\u0105\u0106\u0107\u0118\u0119\u0141\u0142\u0143\u0144\u00D3\u00F3\u015A\u015B\u0179\u017A\u017B\u017C0-9\s\.,;:!?\-\u2014\u2013'\""`'\u00AB\u00BB\(\)\[\]\{\}\/\\@#\$%\^&\*\+_=~\|<>\n\r\t]*$/;
  return allowedPattern.test(text);
}


function detectForbiddenScripts(text) {
  var forbidden = [];

  if (/[\u0600-\u06FF]/.test(text)) forbidden.push('арабські');
  if (/[\u4E00-\u9FFF]/.test(text)) forbidden.push('китайські');
  if (/[\u0370-\u03FF]/.test(text)) forbidden.push('грецькі');
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(text)) forbidden.push('японські');
  if (/[\uAC00-\uD7AF]/.test(text)) forbidden.push('корейські');
  if (/[\u0900-\u097F]/.test(text)) forbidden.push('деванагарі');
  if (/[\u0E00-\u0E7F]/.test(text)) forbidden.push('тайські');
  if (/[\u10A0-\u10FF]/.test(text)) forbidden.push('грузинські');
  if (/[\u0530-\u058F]/.test(text)) forbidden.push('вірменські');
  if (/[\u0590-\u05FF]/.test(text)) forbidden.push('івритські');

  return forbidden;
}





function decodeLatinToUkrainian(text) {
  var result = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (qwertyToUkrainian[ch] !== undefined) {
      result += qwertyToUkrainian[ch];
    } else {
      result += ch;
    }
  }
  return result;
}


function decodeUkrainianToLatin(text) {
  var result = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ukrainianToQwerty[ch] !== undefined) {
      result += ukrainianToQwerty[ch];
    } else {
      result += ch;
    }
  }
  return result;
}


function decodeLatinToPolish(text) {
  var result = text;

  var twoCharKeys = Object.keys(latinToPolishMap);
  for (var i = 0; i < twoCharKeys.length; i++) {
    var seq = twoCharKeys[i];
    var replacement = latinToPolishMap[seq];
    while (result.indexOf(seq) !== -1) {
      result = result.replace(seq, replacement);
    }
  }

  var bsKeys = Object.keys(polishDiacriticsFromAscii);
  for (var j = 0; j < bsKeys.length; j++) {
    var bsSeq = bsKeys[j];
    var bsRepl = polishDiacriticsFromAscii[bsSeq];
    while (result.indexOf(bsSeq) !== -1) {
      result = result.replace(bsSeq, bsRepl);
    }
  }


  var singleKeys = Object.keys(polishSingleSubstitutions);
  for (var k = 0; k < singleKeys.length; k++) {
    var singleChar = singleKeys[k];
    var singleRepl = polishSingleSubstitutions[singleChar];
    while (result.indexOf(singleChar) !== -1) {
      result = result.replace(singleChar, singleRepl);
    }
  }

  return result;
}

function decodePolishToLatin(text) {
  var result = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (polishToLatinMap[ch] !== undefined) {
      result += polishToLatinMap[ch];
    } else {
      result += ch;
    }
  }
  return result;
}


function decodePolishToUkrainian(text) {

  var latinText = decodePolishToLatin(text);

  var ukrainianText = decodeLatinToUkrainian(latinText);
  return ukrainianText;
}


function decodeUkrainianToPolish(text) {

  var latinText = decodeUkrainianToLatin(text);

  var polishText = decodeLatinToPolish(latinText);
  return polishText;
}




var direction = 'lat-to-ukr'; 


var inputText = document.getElementById('inputText');
var outputText = document.getElementById('outputText');
var decodeBtn = document.getElementById('decodeBtn');
var clearBtn = document.getElementById('clearBtn');
var copyBtn = document.getElementById('copyBtn');
var errorMessage = document.getElementById('errorMessage');
var toast = document.getElementById('toast');


var dirButtons = {
  'lat-to-ukr': document.getElementById('dirLatToUkr'),
  'ukr-to-lat': document.getElementById('dirUkrToLat'),
  'lat-to-pol': document.getElementById('dirLatToPol'),
  'pol-to-lat': document.getElementById('dirPolToLat'),
  'pol-to-ukr': document.getElementById('dirPolToUkr'),
  'ukr-to-pol': document.getElementById('dirUkrToPol')
};



function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
}

function hideError() {
  errorMessage.classList.add('hidden');
  errorMessage.textContent = '';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('show');

  setTimeout(function () {
    toast.classList.remove('show');
    setTimeout(function () {
      toast.classList.add('hidden');
    }, 300);
  }, 2000);
}


function setOutput(text) {
  if (text) {
    outputText.textContent = text;
    outputText.classList.add('has-result');
    copyBtn.classList.remove('hidden');
  } else {
    outputText.innerHTML = '<span class="placeholder-text">Тут з\'явиться розшифрований текст...</span>';
    outputText.classList.remove('has-result');
    copyBtn.classList.add('hidden');
  }
}


function setActiveDirection(dir) {
  direction = dir;
  var keys = Object.keys(dirButtons);
  for (var i = 0; i < keys.length; i++) {
    var btn = dirButtons[keys[i]];
    if (btn) {
      if (keys[i] === dir) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  }
}




decodeBtn.addEventListener('click', function () {
  hideError();

  var text = inputText.value.trim();


  if (!text) {
    showError('Будь ласка, введіть текст для розшифровки.');
    setOutput('');
    return;
  }


  var forbidden = detectForbiddenScripts(text);
  if (forbidden.length > 0) {
    showError('Помилка: виявлено заборонені символи (' + forbidden.join(', ') + '). Дозволено лише латиницю, кирилицю, польські діакритичні знаки, цифри та розділові знаки.');
    setOutput('');
    return;
  }


  if (!validateInput(text)) {
    showError('Помилка: текст містить недопустимі символи. Дозволено лише латиницю, кирилицю, польські символи, цифри та розділові знаки.');
    setOutput('');
    return;
  }

  var decoded;
  switch (direction) {
    case 'lat-to-ukr':
      decoded = decodeLatinToUkrainian(text);
      break;
    case 'ukr-to-lat':
      decoded = decodeUkrainianToLatin(text);
      break;
    case 'lat-to-pol':
      decoded = decodeLatinToPolish(text);
      break;
    case 'pol-to-lat':
      decoded = decodePolishToLatin(text);
      break;
    case 'pol-to-ukr':
      decoded = decodePolishToUkrainian(text);
      break;
    case 'ukr-to-pol':
      decoded = decodeUkrainianToPolish(text);
      break;
    default:
      decoded = decodeLatinToUkrainian(text);
  }

  setOutput(decoded);
});


clearBtn.addEventListener('click', function () {
  inputText.value = '';
  setOutput('');
  hideError();
  inputText.focus();
});

copyBtn.addEventListener('click', function () {
  var text = outputText.textContent;
  if (!text) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast('✅ Текст скопійовано!');
    }).catch(function () {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
});


function fallbackCopy(text) {
  var temp = document.createElement('textarea');
  temp.value = text;
  temp.style.position = 'fixed';
  temp.style.left = '-9999px';
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand('copy');
    showToast('✅ Текст скопійовано!');
  } catch (e) {
    showToast('❌ Не вдалося скопіювати.');
  }
  document.body.removeChild(temp);
}

var dirKeys = Object.keys(dirButtons);
for (var d = 0; d < dirKeys.length; d++) {
  (function (key) {
    var btn = dirButtons[key];
    if (btn) {
      btn.addEventListener('click', function () {
        setActiveDirection(key);
      });
    }
  })(dirKeys[d]);
}


inputText.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    decodeBtn.click();
  }
});
