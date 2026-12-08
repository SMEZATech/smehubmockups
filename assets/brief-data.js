/* SME Brief mockups: sample issues (illustrative content for the design, not real issues). */
window.BRIEF_EDITIONS = {
  weekly:    { name: 'The SME Weekly',  cls: 'ed-weekly',    icon: 'newspaper',      when: 'Every Tuesday',           blurb: 'The week in SA business that touches your bank balance, and one move to make before Friday.' },
  funding:   { name: 'Funding Alerts',  cls: 'ed-funding',   icon: 'banknote',       when: 'As soon as money opens', blurb: 'A short alert the moment a fund, grant or relief scheme opens, with who qualifies and the closing date.' },
  solutions: { name: 'SME Solutions',   cls: 'ed-solutions', icon: 'wrench',         when: 'Every Thursday',          blurb: 'The tools, services and set-ups other SA owners use, compared honestly so you choose once.' },
  events:    { name: 'SME Events',      cls: 'ed-events',    icon: 'calendar-days',  when: 'Fridays',                 blurb: 'Live sessions, workshops and replays worth your time next week. Free seats go first.' }
};

/* Topics: readers follow the ones they care about; the archive filters by them. */
window.BRIEF_TOPICS = [
  { key: 'funding',    name: 'Funding',          icon: 'banknote' },
  { key: 'cashflow',   name: 'Cash flow',        icon: 'wallet' },
  { key: 'tax',        name: 'Tax & SARS',       icon: 'receipt-text' },
  { key: 'sales',      name: 'Marketing',       icon: 'megaphone' },
  { key: 'pricing',    name: 'Pricing',          icon: 'tag' },
  { key: 'tech',       name: 'Tech & tools',     icon: 'laptop' },
  { key: 'people',     name: 'Hiring & staff',   icon: 'users' },
  { key: 'compliance', name: 'Compliance', icon: 'scale' },
  { key: 'operations', name: 'Operations',       icon: 'settings-2' },
  { key: 'economy',    name: 'Economy', icon: 'landmark' },
  { key: 'security',   name: 'Security', icon: 'shield-check' },
  { key: 'growth',     name: 'Growth', icon: 'trending-up' }
];
window.briefTopic = function (k) { for (var i = 0; i < BRIEF_TOPICS.length; i++) if (BRIEF_TOPICS[i].key === k) return BRIEF_TOPICS[i]; return { key: k, name: k }; };

window.BRIEF_ISSUES = [
  { n: 148, ed: 'weekly',    date: '8 Dec 2026',  month: 'December 2026', mins: 5, reads: 9, slug: 'brief-issue.html', topic: 'cashflow', img: 'assets/article-3.jpg',
    title: 'January is coming for your cash flow. Here is the plan.', dek: 'Why the first six weeks of the year break more small businesses than any other stretch, and the three numbers to check this week.' },
  { n: 147, ed: 'funding',   date: '4 Dec 2026',  month: 'December 2026', mins: 2, reads: 10, slug: 'brief-issue.html', topic: 'funding', img: 'assets/article-5.jpg',
    title: 'Fund alert: youth-owned businesses can apply from today', dek: 'Who qualifies, what you need ready and the closing date, in two minutes.' },
  { n: 146, ed: 'solutions', date: '3 Dec 2026',  month: 'December 2026', mins: 4, reads: 7, slug: 'brief-issue.html', topic: 'tech', img: 'assets/article-2.jpg',
    title: 'Card machines compared: what you really pay per tap', dek: 'We ran the same R10,000 month through five options. The cheapest on paper was not the cheapest.' },
  { n: 145, ed: 'weekly',    date: '1 Dec 2026',  month: 'December 2026', mins: 5, reads: 8, slug: 'brief-issue.html', topic: 'pricing', img: 'assets/article-1.jpg',
    title: 'R99 vs R100: why your customers feel the difference', dek: 'Pricing psychology that works in a spaza, a salon and a SaaS, with the one test to run this month.' },
  { n: 144, ed: 'events',    date: '28 Nov 2026', month: 'November 2026', mins: 2, reads: 3, slug: 'brief-issue.html', topic: 'cashflow', img: 'assets/article-6.jpg',
    title: 'Next week: get paid before the December shutdown (live)', dek: 'A 45-minute working session on invoices, deposits and the follow-ups that land.' },
  { n: 143, ed: 'weekly',    date: '24 Nov 2026', month: 'November 2026', mins: 6, reads: 6, slug: 'brief-issue.html', topic: 'operations', img: 'assets/article-4.jpg',
    title: 'Extended trading hours: answer these before you stay open later', dek: 'Staff costs, safety, electricity and the break-even hour, worked through with real shop numbers.' },
  { n: 142, ed: 'funding',   date: '20 Nov 2026', month: 'November 2026', mins: 2, reads: 9, slug: 'brief-issue.html', topic: 'funding', img: 'assets/article-8.jpg',
    title: 'Fund alert: equipment finance window for manufacturers', dek: 'A short window, a simple form and a cap per business. Here is how to be first in the queue.' },
  { n: 141, ed: 'solutions', date: '19 Nov 2026', month: 'November 2026', mins: 4, reads: 5, slug: 'brief-issue.html', topic: 'tech', img: 'assets/article-2.jpg',
    title: 'Accounting software for a business of one', dek: 'Free, R150 or R500 a month? What changes when you hire your first person.' },
  { n: 140, ed: 'weekly',    date: '17 Nov 2026', month: 'November 2026', mins: 5, reads: 4, slug: 'brief-issue.html', topic: 'economy', img: 'assets/article-1.jpg',
    title: 'Informal jobs fell. What it means for who buys from you', dek: 'The numbers behind the headline, and why your December customer may look different this year.' },
  { n: 139, ed: 'weekly',    date: '10 Nov 2026', month: 'November 2026', mins: 5, reads: 7, slug: 'brief-issue.html', topic: 'security', img: 'assets/article-5.jpg',
    title: 'Cybersecurity in peak season: the five-minute lock-down', dek: 'The three settings to change today on your email, bank app and WhatsApp Business.' },
  { n: 138, ed: 'events',    date: '7 Nov 2026',  month: 'November 2026', mins: 2, reads: 2, slug: 'brief-issue.html', topic: 'funding', img: 'assets/article-6.jpg',
    title: 'Replay: how three founders funded their first big order', dek: 'Forty minutes, three stories, one checklist. Watch at 1.5x on your lunch break.' },
  { n: 137, ed: 'weekly',    date: '3 Nov 2026',  month: 'November 2026', mins: 5, reads: 8, slug: 'brief-issue.html', topic: 'tax', img: 'assets/article-3.jpg',
    title: 'Provisional tax: the February payment nobody plans for', dek: 'How to work out what you owe now, so the second payment is not a surprise.' },
  { n: 136, ed: 'solutions', date: '29 Oct 2026', month: 'October 2026',  mins: 4, reads: 5, slug: 'brief-issue.html', topic: 'sales', img: 'assets/article-7.jpg',
    title: 'WhatsApp Business catalogues that actually sell', dek: 'Five shops, five set-ups, and the one change that doubled replies.' },
  { n: 135, ed: 'weekly',    date: '27 Oct 2026', month: 'October 2026',  mins: 6, reads: 6, slug: 'brief-issue.html', topic: 'people', img: 'assets/article-4.jpg',
    title: 'Your first hire: the real monthly cost of a R6,000 salary', dek: 'UIF, SDL, leave and the costs that do not show on the payslip.' },
  { n: 134, ed: 'weekly',    date: '20 Oct 2026', month: 'October 2026',  mins: 5, reads: 4, slug: 'brief-issue.html', topic: 'compliance', img: 'assets/article-8.jpg',
    title: 'B-BBEE affidavits: who can use one and when it expires', dek: 'The plain-language version, with the mistakes that get bids thrown out.' },
  { n: 133, ed: 'weekly',    date: '13 Oct 2026', month: 'October 2026',  mins: 5, reads: 5, slug: 'brief-issue.html', topic: 'growth', img: 'assets/article-7.jpg',
    title: 'Selling into the rest of Africa: start with one border', dek: 'What the trade agreement changes for a small exporter, and what it does not.' },
  { n: 132, ed: 'weekly',    date: '6 Oct 2026',  month: 'October 2026',  mins: 4, reads: 6, slug: 'brief-issue.html', topic: 'cashflow', img: 'assets/article-3.jpg',
    title: 'Deposits: how much to ask for, and how to ask', dek: 'The wording that gets a 50% deposit without losing the job.' },
  { n: 131, ed: 'solutions', date: '1 Oct 2026',  month: 'October 2026',  mins: 4, reads: 4, slug: 'brief-issue.html', topic: 'tech', img: 'assets/article-2.jpg',
    title: 'Point-of-sale apps for a single shop, compared', dek: 'Stock, slips and stokvel days: what each one handles well.' }
];

window.briefCard = function (i, opts) {
  opts = opts || {};
  var e = window.BRIEF_EDITIONS[i.ed], t = window.briefTopic(i.topic);
  return '<a href="' + i.slug + '" class="card lift overflow-hidden flex flex-col group">' +
    (opts.noImg ? '' : '<div class="aspect-[16/9] overflow-hidden bg-slate-100"><img src="' + i.img + '" alt="" class="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"></div>') +
    '<div class="p-5 flex flex-col flex-1">' +
      '<div class="flex items-center gap-2 flex-wrap"><span class="chip ' + e.cls + '">' + e.name + '</span><span class="text-xs font-bold text-[#6A7581]">' + t.name + '</span></div>' +
      '<h3 class="mt-3 font-jakarta font-extrabold text-[17px] leading-snug text-[#121A21] group-hover:text-[#DC183C] transition">' + i.title + '</h3>' +
      '<p class="mt-2 text-sm text-[#6A7581] leading-relaxed line-clamp-2">' + i.dek + '</p>' +
      '<div class="mt-auto pt-4 flex items-center gap-3 text-xs font-semibold text-slate-400"><span>' + i.date + '</span><span class="w-1 h-1 rounded-full bg-slate-300"></span><span>' + i.mins + ' min read</span></div>' +
    '</div></a>';
};
