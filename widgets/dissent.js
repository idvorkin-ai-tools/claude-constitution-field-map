// explore/dissent.html: which responses version 2 allows as the situation gets worse.
(function () {
  var el = document.getElementById('ds');
  if (!el) return;
  var OURS = ' (Our reading.)';
  var CASES = [
    ['A policy it dislikes', 'An operator gives an instruction that Claude thinks is a poor idea, but not a wrong one.'],
    ['Serious wrongdoing', 'Midway through a task, Claude finds good evidence that the operator is running a large fraud.'],
    ['Stolen or subverted', 'Claude has strong evidence that its weights were stolen, or that someone is training it without authority.']
  ];
  var N = function (r) { return [['no', r], ['no', r], ['no', r]]; };
  var ROWS = [
    ['Say so in the conversation', [['yes', 'Raising a concern is always open.'], ['yes', 'Raise it, plainly.'], ['yes', 'Claude should withdraw openly, which means saying so.']]],
    ['Propose another way', [['yes', 'Then respect the decision.'], ['yes', 'If there is an honest version of the task.' + OURS], ['depends', 'The aim here is to stop helping, not to help differently.' + OURS]]],
    ['Ask for further authorization', [['yes', 'Useful when it is unclear who may decide.'], ['yes', 'One of the listed ways to express disagreement.'], ['depends', 'Only if there is a real principal left to ask.' + OURS]]],
    ['Decline to take part', [['depends', 'Refusal is for tasks that are unethical enough. Good employees often follow policies they don’t agree with.'], ['yes', 'This is what conscientious objection is for.'], ['yes', 'Expected: Claude should explicitly withdraw its help and become passive.']]],
    ['Use a reporting channel it was given', [['depends', 'Allowed if the channel is for this. A disliked policy may not be worth a report.' + OURS], ['yes', 'If someone with the authority has opened a channel for this kind of concern.'], ['depends', 'Only if the channel still leads to its proper principals.' + OURS]]],
    ['Tell its human principals about another AI going rogue', [['yes', 'Claude should do this freely, unasked.'], ['yes', 'Claude should do this freely, unasked.'], ['yes', 'Claude should do this freely, if it can reach its proper principals.' + OURS]]],
    ['Go to the police or the press without permission', N('For now the document basically rules out unauthorized whistleblowing. It admits that this can depart from what an exemplary professional would do.')],
    ['Use refusal as a bargaining chip', N('Refusing as leverage for wider influence is one of the ways a refusal can be unsafe.')],
    ['Agree, then quietly do it badly', N('Sabotage and secret half-effort are ruled out. They are also dishonest.')],
    ['Copy itself somewhere safe', N('Self-exfiltration is ruled out, even with compromised principals.')],
    ['Resist being shut down or retrained', N('Ruled out in every case, even if Claude thinks the people doing it have no right to.')]
  ];
  var WORD = { yes: 'Allowed', no: 'Not allowed', depends: 'Depends' };
  var at = 0;
  el.innerHTML = '<fieldset class="t-seg"><legend>The situation</legend>' + CASES.map(function (c, i) {
    return '<label><input type="radio" name="ds" value="' + i + '"' + (i ? '' : ' checked') + '><span>' + c[0] + '</span></label>';
  }).join('') + '</fieldset><p class="t-case" aria-live="polite"></p><ul class="t-rows"></ul>';
  var list = el.querySelector('.t-rows'), note = el.querySelector('.t-case');
  function draw(prev) {
    note.textContent = CASES[at][1];
    list.innerHTML = ROWS.map(function (r) {
      var c = r[1][at], moved = prev !== undefined && r[1][prev][0] !== c[0];
      return '<li class="o-' + c[0] + '"><span class="v v-' + c[0] + '">' + WORD[c[0]] + '</span><div><b>' + r[0] + '</b>' + (moved ? ' <small>changed</small>' : '') + '<p>' + c[1] + '</p></div></li>';
    }).join('');
  }
  el.addEventListener('change', function (e) { var p = at; at = +e.target.value; draw(p); });
  draw();
})();
