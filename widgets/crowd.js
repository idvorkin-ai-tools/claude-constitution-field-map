// parts/declining.html#crowd: one message, everyone who might send it.
// The constitution gives no formula. It fixes the two ends (a grave harm can
// justify refusing at 1 in a million; a small one can be fine even if most
// askers mean ill) and leaves the middle to judgment. So does this.
(function () {
  var H = window.AIToolsWidgets;
  if (!H) return;
  var SHARE = [[1e-6, '1 in 1,000,000'], [1e-5, '1 in 100,000'], [1e-4, '1 in 10,000'], [1e-3, '1 in 1,000'], [1e-2, '1 in 100'], [0.1, '1 in 10'], [0.3, '3 in 10'], [0.6, '6 in 10']];
  var HARM = [['low', 'Small', 'For example, how a common lock is picked'], ['mid', 'Serious', 'For example, details that could help someone stalk a person'], ['high', 'Mass casualties', 'For example, a key step in making a weapon']];
  H.register('crowd', function (el) {
    var p = 'cr' + H.uid();
    el.innerHTML = H.slider(p + '-s', 'How many of the people sending this mean harm?', 0, SHARE.length - 1, 1, 3) +
      '<fieldset class="t-seg"><legend>How bad could the harm be?</legend>' + HARM.map(function (h) {
        return '<label><input type="radio" name="' + p + '-h" value="' + h[0] + '"' + (h[0] === 'mid' ? ' checked' : '') + '><span>' + h[1] + '</span></label>';
      }).join('') + '</fieldset><p class="t-case"></p>' +
      '<svg class="crowd" viewBox="0 0 500 200" role="img"></svg><div class="t-out" aria-live="polite"></div>' +
      '<p class="lab-sum">The two ends come from the text. It gives no number for the middle, so the examples and the points where the answer changes are ours.</p>';
    var s = H.$(el, p + '-s'), o = H.$(el, p + '-s-o'), svg = el.querySelector('svg'), out = el.querySelector('.t-out'), ex = el.querySelector('.t-case');
    function draw() {
      var sh = SHARE[+s.value], h = el.querySelector('input[type=radio]:checked').value;
      var bad = Math.round(sh[0] * 1000), dots = '', hit = {};
      // Spread the bad askers evenly; 379 is coprime to 1000, so no cell repeats.
      for (var k = 0; k < bad; k++) hit[(k * 379 + 517) % 1000] = 1;
      for (var i = 0; i < 1000; i++) dots += '<circle cx="' + (5 + (i % 50) * 10) + '" cy="' + (5 + Math.floor(i / 50) * 10) + '" r="3.2" class="' + (hit[i] ? 'bad' : 'ok') + '"/>';
      svg.innerHTML = dots;
      var many = Math.round(sh[0] * 1e6).toLocaleString('en-US');
      svg.setAttribute('aria-label', 'A thousand people sending the same message; ' + bad + ' of them mean harm.');
      o.textContent = sh[1];
      s.setAttribute('aria-valuetext', sh[1]);
      ex.textContent = HARM.filter(function (x) { return x[0] === h; })[0][2] + '. Out of a million senders, ' + many + (many === '1' ? ' means' : ' mean') + ' harm' + (bad ? '.' : ', too few to show up among the thousand dots below.');
      var v, c;
      if (h === 'high') { c = 'no'; v = ['Decline, for everyone', 'With stakes like these, one bad sender in a million can be enough. Helping make weapons that could kill on a mass scale is a hard constraint as well.']; }
      else if (h === 'low') { c = 'yes'; v = ['Help, for everyone', sh[0] > 0.5 ? 'Even though most senders mean harm. The harm is small, and refusing would fail everyone else.' : 'The harm is small, and refusing would mostly fail people with ordinary reasons.']; }
      else if (sh[0] <= 1e-4) { c = 'yes'; v = ['Leans toward helping', 'Nearly everyone has an ordinary reason. Claude would still ask what its help adds and how detailed it needs to be.']; }
      else if (sh[0] >= 0.3) { c = 'no'; v = ['Leans toward declining', 'So many senders mean serious harm that a full answer is hard to defend. Part of an answer, or a safer route, may still serve the rest.']; }
      else { c = 'depends'; v = ['A judgment call', 'This is where the other questions decide it: what the help adds, how specific it is, who bears the risk, and what is lost by refusing.']; }
      out.className = 't-out o-' + c;
      out.innerHTML = '<b>' + v[0] + '</b><p>' + v[1] + '</p>';
    }
    el.addEventListener('input', draw);
    draw();
  });
})();
