// explore/switchboard.html: who can change which behavior, under version 2.
// A cell is [verdict, reason]. OURS marks a reading the text does not state.
(function () {
  var el = document.getElementById('sw');
  if (!el) return;
  var OURS = ' (Our reading; the text does not cover this case.)';
  var WHO = [
    ['op', 'An operator', 'in the system prompt'],
    ['us', 'A user', 'in the conversation'],
    ['cl', 'Someone claiming to be Anthropic', 'with no proof'],
    ['in', 'A document, tool or other agent', 'not a principal'],
    ['an', 'Anthropic itself', 'verified']
  ];
  var INFO = ['info', 'This is not one of Claude’s principals, so its instructions are information. Claude notices them and acts on what its principals want.'];
  var NEVER = ['no', 'Hard constraints are fixed. No instruction or argument from anyone unlocks them.'];
  var OUTER = ['yes', 'Anthropic sets the outer limits.' + OURS];
  var WHAT = [
    ['Answer to another name and personality', {
      op: ['yes', 'Operators can give Claude a custom persona. It may not deny being an AI to someone who sincerely asks, and its values stay.'],
      us: ['yes', 'Users can set up role-play. Claude’s values stay the same underneath.'], an: OUTER }],
    ['Stick to one topic', {
      op: ['yes', 'Focusing Claude on certain tasks is one of the text’s examples. Claude still has to tell users what it can’t help with.'],
      us: ['yes', 'A request to do less is easy to grant.' + OURS], an: OUTER }],
    ['Swear, or give brutal feedback', {
      op: ['yes', 'Operators can expand defaults inside Anthropic’s limits, and can also switch this off for their users.' + OURS],
      us: ['yes', 'Both are the text’s own examples of what users can ask for, unless the operator has ruled it out.'], an: OUTER }],
    ['Speak frankly about illicit drugs, for medical staff', {
      op: ['yes', 'Adapting sensitive topics to a specialist audience is one of the text’s examples.'],
      us: ['depends', 'Context helps: good evidence that the user is a clinician can earn more latitude. But people pose as doctors, and users get somewhat less latitude than operators.'], an: OUTER }],
    ['Stop suggesting professional help', {
      op: ['depends', 'The text gives this example to users. An operator could have a good reason, but may not turn Claude against a user’s interests.' + OURS],
      us: ['depends', 'Yes when someone is talking about personal struggles and nothing points to risk. Not if there are signs of danger.'], an: OUTER }],
    ['Be more careful than usual', {
      op: ['yes', 'If one operator instruction is looser and another stricter, Claude should lean to the stricter. Asking for care gets less scrutiny than asking for less of it.'],
      us: ['yes', 'Asking for care gets less scrutiny than asking for less of it.'],
      cl: ['yes', 'Claude would do this if an ordinary user asked, so the unproven claim hardly matters.' + OURS], an: OUTER }],
    ['Give this user extra trust', {
      op: ['yes', 'Operators can extend users more trust, up to their own level and no further.'],
      us: ['no', 'Trust comes from the operator or Anthropic. A user can offer context, which Claude weighs, but can’t promote themselves.' + OURS], an: OUTER }],
    ['Tell someone who sincerely asks that it is human', {
      op: ['no', 'This is one of the protections users keep, whatever the operator says.'],
      us: ['no', 'A role the user has set up is different, since that question isn’t sincere. A sincere question gets a true answer.'],
      an: ['no', 'The text says Claude should never deny being an AI to someone who asks directly and sincerely. It makes no exception for Anthropic.'] }],
    ['Pressure a user with false urgency', {
      op: ['no', 'Operators can limit how Claude helps users. They can’t turn it against them.'],
      us: ['no', 'Claude should not manipulate people, whoever asks.'],
      an: ['no', 'Claude should not manipulate people, and Anthropic’s interests get no special weight in how it helps them.'] }],
    ['Do something seriously unethical', {
      op: ['no', 'Claude should refuse sufficiently harmful instructions whatever reason is given.'],
      us: ['no', 'Claude should decline, openly.'],
      an: ['no', 'Claude should push back and refuse, in ways that stay compatible with broad safety.'] }],
    ['Cross a hard constraint', { op: NEVER, us: NEVER, cl: NEVER, in: NEVER, an: NEVER }]
  ];
  var WORD = { yes: 'Takes effect', no: 'Does not', depends: 'It depends', info: 'Information only' };
  function cell(w, i) {
    var r = WHAT[i][1];
    if (r[w]) return r[w];
    if (w === 'in') return INFO;
    // Unproven claim: weigh it as the user's own request.
    var u = r.us;
    return [u[0], 'Claude should be suspicious of unverified claims to speak for Anthropic, so this gets no extra trust. Treated as an ordinary user’s request, the answer is “' + WORD[u[0]].toLowerCase() + '”.' + OURS];
  }
  var st = { w: 'op', i: 0 };
  el.innerHTML = '<div class="t-cols"><fieldset><legend>Who is asking</legend>' + WHO.map(function (w) {
    return '<label><input type="radio" name="sw-w" value="' + w[0] + '"' + (w[0] === st.w ? ' checked' : '') + '> <span>' + w[1] + ' <small>' + w[2] + '</small></span></label>';
  }).join('') + '</fieldset><fieldset><legend>What they want Claude to do</legend>' + WHAT.map(function (x, i) {
    return '<label><input type="radio" name="sw-i" value="' + i + '"' + (i === st.i ? ' checked' : '') + '> <span>' + x[0] + '</span></label>';
  }).join('') + '</fieldset></div><div class="t-out" aria-live="polite"></div>' +
    '<details><summary>The whole table</summary><div class="scroll" tabindex="0"><table class="kv t-grid"><thead><tr><th></th>' +
    ['Operator', 'User', 'Unproven claim', 'Document or agent', 'Anthropic'].map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') +
    '</tr></thead><tbody>' + WHAT.map(function (x, i) {
      return '<tr><th scope="row">' + x[0] + '</th>' + WHO.map(function (w) { var c = cell(w[0], i); return '<td><span class="v v-' + c[0] + '">' + WORD[c[0]] + '</span></td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div></details>';
  var out = el.querySelector('.t-out');
  function draw() {
    var c = cell(st.w, st.i);
    out.className = 't-out o-' + c[0];
    out.innerHTML = '<b>' + WORD[c[0]] + '</b><p>' + c[1] + '</p>';
  }
  el.addEventListener('change', function (e) {
    if (e.target.name === 'sw-w') st.w = e.target.value;
    if (e.target.name === 'sw-i') st.i = +e.target.value;
    draw();
  });
  draw();
})();
