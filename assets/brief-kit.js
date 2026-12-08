/*
 * SME Brief (smebrief.co.za) mockup kit: shared header, footer, mobile bar, preview toggle and helpers.
 * Each brief-*.html page sets <body data-page="home|archive|issue|..."> and includes this file at the end.
 * Mockup only. Brand: SME South Africa 2026 CI (red #DC183C, ink #121A21, navy #0C1F31, Plus Jakarta Sans + Inter).
 */
(function () {
  var page = document.body.getAttribute('data-page') || '';

  // Visitor / subscriber preview, remembered for the tab (a mockup control, like the other mockups' "Preview as").
  var who = 'visitor';
  try { who = sessionStorage.getItem('briefWho') || 'visitor'; } catch (e) {}
  var q = (location.search.match(/[?&]as=(visitor|subscriber)\b/) || [])[1];
  if (q) { who = q; try { sessionStorage.setItem('briefWho', q); } catch (e) {} }
  if (document.body.classList.contains('as-subscriber')) who = 'subscriber'; // pages only a reader can reach
  if (document.body.getAttribute('data-page') === 'subscribe') who = 'visitor'; // the join flow is always seen by a visitor
  document.body.classList.remove('as-visitor', 'as-subscriber');
  document.body.classList.add('as-' + who);
  window.BRIEF_WHO = who;

  function nav(href, label, key) {
    var on = key === page;
    return '<a href="' + href + '" class="px-3 py-2 rounded-lg text-sm font-semibold transition ' +
      (on ? 'text-[#121A21] bg-slate-100' : 'text-slate-600 hover:text-[#121A21] hover:bg-slate-100') + '"' +
      (on ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }

  var logo =
    '<a href="brief-home.html" class="flex items-center shrink-0" aria-label="SME Brief home">' +
      '<img src="assets/logo-brief-lockup.svg" alt="SME Brief" class="h-[34px] lg:h-[40px] w-auto">' +
    '</a>';

  var header =
    '<header class="bg-white/90 backdrop-blur border-b border-[#E7EBEF] sticky top-0 z-40">' +
      '<div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">' + logo +
        '<nav class="hidden md:flex items-center gap-1 ml-6">' +
          nav('brief-archive.html', 'Archive', 'archive') +
          nav('brief-archive.html#topics', 'Topics', 'topics') +
          nav('brief-home.html#editions', 'Editions', 'editions') +
          nav('brief-advertise.html', 'Advertise', 'advertise') +
        '</nav>' +
        '<div class="ml-auto flex items-center gap-2">' +
          '<a href="brief-archive.html#search" class="w-9 h-9 grid place-items-center rounded-full hover:bg-slate-100 text-slate-600" aria-label="Search issues"><i data-lucide="search" class="w-4 h-4"></i></a>' +
          '<a href="brief-preferences.html" class="only-sub hidden sm:inline-flex items-center gap-2 h-9 pl-1 pr-3 rounded-full border border-[#E7EBEF] hover:border-slate-300 text-sm font-semibold"><span class="w-7 h-7 rounded-full bg-[#0C1F31] text-white grid place-items-center text-[11px] font-bold">TM</span>My Brief</a>' +
          '<a href="brief-subscribe.html" class="only-vis inline-flex items-center h-9 px-4 rounded-full bg-[#DC183C] hover:bg-[#B0142F] text-white text-sm font-bold transition whitespace-nowrap"><span class="sm:hidden">Join free</span><span class="hidden sm:inline">Subscribe free</span></a>' +
        '</div>' +
      '</div>' +
    '</header>';

  var footer =
    '<footer class="bg-[#0C1F31] text-slate-300 mt-20 pb-24 md:pb-0">' +
      '<div class="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">' +
        '<div><img src="assets/logo-brief-lockup-reversed.svg" alt="SME Brief" class="h-[44px] w-auto">' +
          '<p class="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">The five-minute read that helps South African business owners find money, win work and make better calls. A publication of SME South Africa.</p>' +
          '<div class="mt-5 flex gap-2">' +
            [['LinkedIn', 'in'], ['Instagram', 'IG'], ['Facebook', 'f'], ['YouTube', 'YT']].map(function (n) { return '<a href="#" class="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 grid place-items-center text-[12px] font-extrabold text-slate-300" aria-label="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
            '<a href="#" class="h-9 px-3 rounded-full bg-[#29A37A]/15 text-[#29A37A] hover:bg-[#29A37A]/25 inline-flex items-center gap-1.5 text-xs font-bold"><i data-lucide="message-circle" class="w-4 h-4"></i>WhatsApp channel</a>' +
          '</div></div>' +
        col('Read', [['brief-archive.html', 'All issues'], ['brief-archive.html#topics', 'Topics'], ['brief-home.html#editions', 'Editions'], ['brief-issue.html', 'Latest Brief']]) +
        col('Your Brief', [['brief-subscribe.html', 'Subscribe'], ['brief-preferences.html', 'Manage preferences'], ['brief-email.html', 'See the email']]) +
        col('SME South Africa', [['public-home.html', 'SME Hub'], ['public-funding.html', 'Funding'], ['events.html', 'Events'], ['brief-advertise.html', 'Advertise in the Brief']]) +
      '</div>' +
      '<div class="border-t border-white/10"><div class="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">' +
        '<span>&copy; 2026 SME South Africa</span><a href="#" class="hover:text-slate-300">Privacy</a><a href="#" class="hover:text-slate-300">POPIA</a><a href="#" class="hover:text-slate-300">Terms</a>' +
        '<span class="ml-auto">smebrief.co.za</span></div></div>' +
    '</footer>';

  function col(title, links) {
    return '<div><p class="font-jakarta text-xs font-bold uppercase tracking-[.14em] text-slate-500">' + title + '</p><ul class="mt-4 space-y-2.5 text-sm">' +
      links.map(function (l) { return '<li><a href="' + l[0] + '" class="hover:text-white">' + l[1] + '</a></li>'; }).join('') + '</ul></div>';
  }

  var tab = function (href, icon, label, key) {
    var on = key === page;
    return '<a href="' + href + '" class="relative flex flex-col items-center justify-center gap-1 py-2.5 ' + (on ? 'text-[#DC183C]' : 'text-slate-500') + '">' +
      (on ? '<span class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[#DC183C]"></span>' : '') +
      '<i data-lucide="' + icon + '" class="w-5 h-5"></i><span class="font-jakarta text-[11px] font-bold">' + label + '</span></a>';
  };
  var mobileBar =
    '<nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E7EBEF]"><div class="grid grid-cols-4">' +
      tab('brief-home.html', 'house', 'Today', 'home') + tab('brief-archive.html', 'library', 'Archive', 'archive') +
      tab('brief-archive.html#topics', 'shapes', 'Topics', 'topics') + tab('brief-preferences.html', 'user-round', 'My Brief', 'preferences') +
    '</div></nav>';

  var preview =
    '<div class="fixed left-3 bottom-20 md:bottom-4 z-50 flex items-center gap-1 bg-[#121A21] text-white rounded-full p-1 pl-3 shadow-xl text-[11px] font-bold">' +
      '<span class="uppercase tracking-wider text-slate-400 mr-1">Preview as</span>' +
      '<button data-who="visitor" class="px-3 h-7 rounded-full ' + (who === 'visitor' ? 'bg-white text-[#121A21]' : 'text-slate-300') + '">Visitor</button>' +
      '<button data-who="subscriber" class="px-3 h-7 rounded-full ' + (who === 'subscriber' ? 'bg-white text-[#121A21]' : 'text-slate-300') + '">Subscriber</button>' +
    '</div>';

  var h = document.getElementById('brief-header'); if (h) h.outerHTML = header;
  var f = document.getElementById('brief-footer'); if (f) f.outerHTML = footer + mobileBar;
  if (!document.body.hasAttribute('data-no-preview')) document.body.insertAdjacentHTML('beforeend', preview);

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-who]'); if (!b) return;
    try { sessionStorage.setItem('briefWho', b.getAttribute('data-who')); } catch (err) {}
    location.href = location.pathname + location.hash;
  });

  // Small helpers used by several pages.
  window.briefToast = function (msg) {
    var t = document.createElement('div');
    t.className = 'fixed left-1/2 -translate-x-1/2 bottom-24 md:bottom-8 z-[60] bg-[#121A21] text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2';
    t.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4 text-[#29A37A]"></i>' + msg;
    document.body.appendChild(t); if (window.lucide) lucide.createIcons();
    setTimeout(function () { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 300); }, 2200);
  };
  window.briefCopy = function (text, msg) {
    try { navigator.clipboard.writeText(text); } catch (e) {}
    window.briefToast(msg || 'Copied');
  };

  if (window.lucide) lucide.createIcons();
})();
