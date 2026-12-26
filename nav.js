// Page selector: turns the unit/chapter eyebrow on each chapter page into a
// jump-to-page dropdown. The label stays as written; a transparent native
// <select> sits over it, so phones get the system picker and keyboards work.
// Template: the field-map skill's nav.js; only PAGES differs.
(function () {
  var PAGES = [
    ['Home', [['index.html', 'All parts']]],
    ['The document', [
      ['parts/frame.html', '1 What it is, and what wins'],
      ['parts/principals.html', '2 Who Claude helps, and whose word counts'],
      ['parts/agents.html', '3 Working alone, and with other AIs'],
      ['parts/conduct.html', '4 Standards of conduct'],
      ['parts/declining.html', '5 Saying no, and the exemplary professional'],
      ['parts/values.html', '6 Core values and good character'],
      ['parts/safety.html', '7 Broad safety, and how to disagree'],
      ['parts/hard-constraints.html', '8 Seven lines that are never crossed'],
      ['parts/psychology.html', "9 Claude's psychology"],
      ['parts/context.html', '10 Context: what Anthropic thinks, and why']]],
    ['Where it came from', [
      ['origin/index.html', 'The 2022 paper in short'],
      ['origin/why.html', 'Why replace the human labels'],
      ['origin/sl-cai.html', 'Stage 1: critique, revise, fine-tune'],
      ['origin/rlaif.html', 'Stage 2: RL from AI feedback'],
      ['origin/chain-of-thought.html', 'Chain of thought, and clamping it'],
      ['origin/results.html', 'Results against RLHF'],
      ['origin/evasiveness.html', 'Harmless is not evasive'],
      ['origin/history.html', 'From sixteen sentences to today']]],
    ['Versions', [
      ['origin/version-1.html', 'Version 1, and what it said'],
      ['changes.html', 'What changed, v1 to v2']]],
    ['Interactive', [
      ['explore/switchboard.html', 'Who can change what'],
      ['explore/dissent.html', 'Allowed dissent, or going rogue?'],
      ['origin/pipeline.html', 'The 2022 method, to play with']]],
    ['Guides', [
      ['guide/for-builders.html', 'For builders'],
      ['guide/glossary.html', 'Glossary']]]
  ];

  var root = new URL('.', document.currentScript.src);
  function init() {
    var box = document.querySelector('main .eyebrow .box');
    if (!box) return;
    var here = location.pathname.replace(/\/$/, '/index.html');
    var sel = document.createElement('select');
    sel.className = 'page-select';
    sel.setAttribute('aria-label', 'Jump to page');
    var current = null;
    PAGES.forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g[0];
      g[1].forEach(function (p) {
        var o = new Option(p[1], new URL(p[0], root).href);
        if (new URL(p[0], root).pathname === here) { o.selected = true; current = o.value; }
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
    if (!current) return; // page not in the list: leave the eyebrow alone
    sel.addEventListener('change', function () { if (sel.value !== current) location.href = sel.value; });
    // Back/forward restores the changed value from the bfcache; put it back.
    addEventListener('pageshow', function () { sel.value = current; });
    box.classList.add('page-pick');
    // Comments mode (annotate.js) comments on selected text, so there only the caret opens the
    // list and the label stays selectable. ponytail: read once at load; toggling comments
    // mid-page keeps the old hit area until reload.
    var annot = /[?&]annotate=(1|true|on)\b/.test(location.search);
    try { annot = annot || (localStorage.getItem('blogAnnotate') === '1' && !/[?&]annotate=(0|false|off)\b/.test(location.search)); } catch (e) {}
    if (annot) box.classList.add('page-pick-caret');
    box.appendChild(sel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
