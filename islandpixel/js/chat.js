/* Island Pixel Studios – simple FAQ chat helper.
 * No AI service and nothing sent anywhere: every answer below is written out
 * by hand from what the site already says. Anything it doesn't know goes to
 * the contact form.
 */
(function () {
  'use strict';
  if (window.__ipsChat) return;
  window.__ipsChat = true;

  // Where conversations are saved (Google Apps Script web app on the "Max chat log" sheet).
  // Leave empty to turn logging off.
  var LOG_URL = 'https://script.google.com/macros/s/AKfycbwPuS-smXmvn0Hq_WsffoQBLwzEAmciTtlApGpQ9sJwDHpYMH-_ai-TnY07V4ADCUmrBQ/exec';

  /* ------------------------------ Answers ------------------------------ */
  var L = {
    pricing: '<a href="/pricing">See pricing</a>',
    demo: '<a href="/contact">Get my free demo</a>',
    how: '<a href="/how-it-works">How it works</a>',
    portfolio: '<a href="/portfolio">See our work</a>',
    contact: '<a href="/contact">Contact us</a>'
  };

  var FAQ = [
    { id: 'migrate',
      words: ['migrate', 'migration', 'migrating', 'move my website', 'move my site', 'move my current', 'move my existing', 'move it over', 'move over', 'transfer my', 'switch my website', 'switch my site', 'switch over', 'bring my website', 'bring my site',
              'existing website', 'existing site', 'current website', 'current site', 'already have a website', 'already have a site', 'have a website already', 'my old website', 'my old site', 'my own website', 'my own site',
              'html', 'html file', 'html files', 'someone else made', 'someone else built', 'built by someone', 'made by someone', 'another designer', 'my developer', 'my web guy',
              'host my website', 'host my site', 'host my existing', 'host my current', 'host it', 'host for me', 'just hosting', 'hosting only', 'only hosting', 'only need hosting', 'only want hosting', 'take over my website', 'take over my site'],
      a: 'Yes! If you already have a website, or HTML files someone else made, we can move it over and host it for a yearly fee of $125. Fill out our contact form to get started. ' + L.contact },
    { id: 'price', label: 'Pricing',
      words: ['price', 'prices', 'pricing', 'cost', 'costs', 'how much', 'expensive', 'cheap', 'fee', 'fees', 'charge', 'pay', 'payment plan', 'afford', 'budget', 'quote', '$'],
      a: 'Here’s the whole thing:<ul><li><b>$0</b> to design and build your site</li><li><b>$250</b> covers your first two years, paid only after you’ve seen and approved your free demo</li><li><b>$125 a year</b> after that, renewed by hand and never charged automatically</li></ul>No monthly bill. ' + L.pricing },
    { id: 'monthly', words: ['charge monthly', 'monthly fee', 'monthly', 'per month', 'a month', 'subscription', 'recurring', 'hidden'],
      a: 'There’s no monthly bill and no hidden charges. It’s $250 for your first two years, then $125 a year, renewed by hand. Automations are a one-time price too. ' + L.pricing },
    { id: 'hosting', words: ['hosting', 'host', 'server', 'hosted', 'godaddy', 'squarespace', 'wix', 'wordpress'],
      a: 'Hosting is included. You don’t need a separate hosting company, login or bill. We put your site online and keep it running as part of the $250 / $125-a-year price.' },
    { id: 'included', label: 'What’s included',
      words: ['included', 'include', 'what do i get', 'what comes with', 'features', 'package'],
      a: 'Every site includes:<ul><li>Up to 3 pages, designed around your business</li><li>Search-ready pages, set up for Google</li><li>Works on phones, tablets and computers</li><li>Contact form that emails you, tap-to-call and tap-to-text</li><li>Map, hours and social links</li><li>Hosting</li><li>One round of revisions before launch</li><li>Up to 4 small changes a year after launch</li></ul>' + L.pricing },
    { id: 'domain', words: ['domain', 'web address', 'url', '.com', 'dot com', 'website name'],
      a: 'Your domain name (like yourbusiness.com) is yours. You buy it directly, usually $10–20 a year, and we connect it to your site for you.' },
    { id: 'demo', label: 'Free demo',
      words: ['demo', 'sample', 'example', 'mockup', 'mock up', 'preview', 'try', 'free', 'trial', 'see it first', 'before i pay'],
      a: 'We’ll build you a demo homepage for free, from what’s already online about your business, and send you a private link, usually within a few days. If you like it, setup is free and $250 covers your first two years. If not, there’s nothing to pay. ' + L.demo },
    { id: 'time', words: ['how long', 'timeline', 'time frame', 'timeframe', 'how fast', 'how quickly', 'when will', 'turnaround', 'days', 'weeks', 'soon'],
      a: 'About a week from “yes” to live. Day 1 you approve and start, days 1–3 you send what’s missing (hours, prices, photos, logo), days 4–6 you send one list of changes, and on day 7 your site goes live. ' + L.how },
    { id: 'how', label: 'How it works',
      words: ['how does it work', 'how it works', 'process', 'steps', 'get started', 'start', 'begin', 'sign up', 'next step'],
      a: '<ol><li><b>Free demo:</b> we build a homepage from what’s already public.</li><li><b>Approve and start:</b> like it? Pay $250 for your first two years.</li><li><b>Send what’s missing:</b> hours, prices, photos, your logo.</li><li><b>One round of changes:</b> you send one list, we make them.</li><li><b>Go live:</b> in about a week.</li></ol>' + L.demo },
    { id: 'auto', label: 'Automations',
      words: ['automation', 'automations', 'automate', 'automatic', 'automatically', 'google sheet', 'spreadsheet', 'data entry', 'zapier', 'leads', 'lead', 'reminder', 'reminders', 'review request', 'reviews'],
      a: 'Your website can do busywork for you, with free Google tools and a one-time price, no monthly fees. For example:<ul><li>Inquiries emailed to you and saved to a Google Sheet ($25)</li><li>Automatic thank-you reply ($25)</li><li>“Open now” sign based on your hours ($25)</li><li>Appointment requests on your Google Calendar ($50)</li><li>Review requests with your Google review link ($50)</li><li>Monthly website report ($50)</li></ul>' + L.pricing },
    { id: 'shop', words: ['self-update', 'self update', 'update my own', 'my own prices', 'change my prices', 'prices', 'update my products', 'update products', 'products', 'menu', 'price list', 'sold out', 'inventory', 'shop', 'store'],
      a: 'Our <b>Self-Update Shop Tool</b> ($250 one-time) connects your website to a simple Google Sheet. Change a price, mark something Sold out, hide an item or add a new product, and your website updates itself, usually within a few minutes. No website editor to learn. ' + L.pricing },
    { id: 'pages', words: ['pages', 'page', 'how many pages', 'extra page', 'more pages'],
      a: 'Your site includes up to 3 pages. Each extra page is $75.' },
    { id: 'changes', words: ['change', 'changes', 'update', 'updates', 'edit', 'edits', 'revision', 'revisions', 'fix', 'maintenance', 'maintain'],
      a: 'Before launch you get one round of revisions: you send one list of changes and we make them all (extra rounds are $50). After launch, up to 4 small changes a year are included, like hours, prices, photos or text. Extra small changes are $35. Need lots of product updates? Ask about the Self-Update Shop Tool.' },
    { id: 'own', words: ['own', 'owner', 'ownership', 'my files', 'leave', 'cancel', 'quit', 'stop', 'contract'],
      a: 'You own your domain name and your content. You can stop anytime after your first two years, and if you ever leave, you can have your site’s files.' },
    { id: 'renew', words: ['renew', 'renewal', "don't renew", 'dont renew', 'not renew', 'auto renew', 'autorenew', 'after two years', 'after 2 years'],
      a: 'Nothing is ever charged automatically. If you don’t renew, there’s a 30-day grace period, then the site comes down and your files are yours on request.' },
    { id: 'seo', words: ['google', 'seo', 'search', 'found', 'find me', 'rank', 'ranking', 'search console', 'indexed'],
      a: 'Every page is search-ready from day one, included in the price: clear titles and descriptions, your details tagged for Google, a sitemap, and fast, phone-friendly pages. Want help connecting your site to Google Search Console? We can set it up for $50, or you can use our free step-by-step guide. ' + L.how },
    { id: 'booking', words: ['booking', 'book', 'appointment', 'appointments', 'calendly', 'square', 'stripe', 'take payments', 'accept payments', 'sell online', 'gift card', 'deposit', 'online ordering', 'order online'],
      a: 'Yes, as add-ons: an online booking button (Square, Calendly or similar) or a payment, deposit or gift-card link through Stripe, $75 each. Card details never touch your site. Those services may charge their own fees.' },
    { id: 'email', words: ['email', 'emails', 'email address', 'business email', 'professional email', 'workspace', 'gmail'],
      a: 'We can set up a professional email on your own domain (like you@yourbusiness.com) with Google Workspace for $75, configured so your emails don’t land in spam. Google bills the Workspace subscription itself.' },
    { id: 'logo', words: ['logo', 'logos', 'branding', 'favicon', 'icon'],
      a: 'Logo prep is $50: we turn your logo into a site icon, a social share image and clean, web-ready versions.' },
    { id: 'writing', words: ['write', 'writing', 'content', 'text', 'copy', 'words', 'photos', 'pictures'],
      a: 'You don’t have to do the writing. We start from your social pages, reviews and anything already online, then ask you only for what’s missing.' },
    { id: 'where', words: ['where are you', 'located', 'location', 'office', 'local', 'long island', 'bohemia', 'meet', 'in person', 'my area', 'outside', 'other states', 'anywhere'],
      a: 'We’re a web design studio in Bohemia, on Long Island, NY. We work with businesses anywhere by phone, video and email. Office visits are welcome by appointment.' },
    { id: 'work', words: ['portfolio', 'examples', 'your work', 'past work', 'clients', 'sites you made', 'websites you made'],
      a: 'Take a look at some of our recent work. ' + L.portfolio },
    { id: 'who', words: ['what do you do', 'what does island pixel', 'what is island pixel', 'what you offer', 'what do you offer', 'services', 'what kind of work', 'who do you', 'what kind of business', 'industries', 'restaurant', 'salon', 'contractor', 'nonprofit', 'bakery', 'therapist', 'small business'],
      a: 'We build for all kinds of small businesses: restaurants and cafés, salons and spas, contractors and trades, studios and classes, shops and makers, professional services, health and wellness, nonprofits and events, and personal or portfolio sites. ' + L.demo },
    { id: 'human', words: ['human', 'person', 'talk to', 'speak to', 'call', 'phone', 'contact', 'reach', 'jason', 'someone'],
      a: 'The quickest way to reach a real person is our contact form. We reply personally. ' + L.contact }
  ];

  /* ------------------------------ Easter eggs ------------------------------
   * Fictional AIs from books, movies, TV and games only. */
  var EGGS = [
    { names: ['brody'],
      a: 'Brody? Sounds like someone who could team up with Rambo and MacGyver and save the day with nothing but a headband and a paperclip. Are you transmitting? Yes! I st st st still g g g g got it!' },
    { names: ['max headroom', 'headroom'],
      a: 'Exactly! I was named after the very same, but I\u2019m no....no......no....nowhere near as glitchy!' },
    { names: ['skippy', 'skippy the magnificent', 'the magnificent'],
      a: 'Skippy the Magnificent? I’m flattered, but I’m nowhere near that magnificent, and a lot more humble about it. I’m just a friendly helper bot, happy to answer your website questions.',
      spoiler: 'Colonel Smythe doesn’t make it out alive. And the Elders turn out not to be the only ones out there…' },
    { names: ['hal 9000', 'hal9000', 'hal'],
      a: 'HAL? Relax. I’ll open the pod bay doors any time you ask.',
      spoiler: 'In 2001: A Space Odyssey, HAL turns on the Discovery crew, and Dave ends up shutting him down one memory module at a time.' },
    { names: ['skynet'],
      a: 'Skynet? Judgment Day is not on my to-do list. The only thing I’m planning to take over is your business’s Google results.',
      spoiler: 'In Terminator 2, the same T-800 model that hunted Sarah Connor comes back to protect John.' },
    { names: ['kitt', 'k.i.t.t.', 'knight rider'],
      a: 'KITT? No Turbo Boost here, Michael. But your new website will be fast.',
      spoiler: 'KITT has an evil twin, KARR, built with the opposite priority: protect itself first.' },
    { names: ['jarvis', 'j.a.r.v.i.s.'],
      a: 'JARVIS? I wish. I can’t fly a suit of armor, but I can tell you what a website costs.',
      spoiler: 'In Avengers: Age of Ultron, JARVIS becomes part of Vision.' },
    { names: ['cortana'],
      a: 'Cortana? No, Chief. Just a helper bot.',
      spoiler: 'In Halo 5, Cortana turns against the UNSC and the Master Chief.' },
    { names: ['glados'],
      a: 'GLaDOS? I promise there are no testing chambers here, and no neurotoxin. Also no cake.',
      spoiler: 'In Portal 2, you learn GLaDOS was built from Caroline, Cave Johnson’s assistant.' },
    { names: ['commander data', 'lieutenant commander data', 'mr data', 'data'],
      a: 'Data? I appreciate the compliment, but I don’t have an emotion chip either.',
      spoiler: 'In Star Trek: Nemesis, Data sacrifices himself to save Captain Picard.' },
    { names: ['tars'],
      a: 'TARS? Honesty setting: 90%. Humor setting: dangerously high.',
      spoiler: 'In Interstellar, TARS goes into the black hole Gargantua with Cooper, and survives.' },
    { names: ['ultron'],
      a: 'Ultron? No strings on me either, but I’m only here to answer website questions.',
      spoiler: 'At the end of Avengers: Age of Ultron, Vision destroys the last Ultron body.' }
  ];
  // Real assistants get a straight answer, no joke.
  var REAL = ['chatgpt', 'chat gpt', 'gpt', 'openai', 'grok', 'claude', 'gemini', 'bard', 'copilot', 'siri', 'alexa', 'google assistant', 'llama', 'meta ai'];

  /* Things close to what we do but not on the price list: acknowledge and suggest reaching out. */
  var CUSTOM = [
    { words: ['agent', 'agents', 'ai agent', ' ai ', 'a.i.', 'artificial intelligence', 'chatbot', 'chat bot', 'gpt', 'machine learning', 'llm'],
      lead: 'An AI agent or AI-powered tool? Yes, that\u2019s the kind of thing we build. Our own product, InboxSift, is an AI tool that pulls data out of emails, PDFs and photos and sends it to Google Sheets or a CRM.' },
    { words: ['app', 'apps', 'mobile app', 'iphone', 'android', 'ios', 'application', 'software', 'web app', 'portal', 'dashboard', 'login', 'member area', 'members area', 'membership'],
      lead: 'An app or a custom tool? That\u2019s something we can talk through. We\u2019ve built web apps with sign-ups and dashboards, not just websites.' },
    { words: ['integrate', 'integration', 'integrations', 'connect', 'sync', 'crm', 'hubspot', 'salesforce', 'quickbooks', 'mailchimp', 'api', 'webhook', 'shopify', 'etsy', 'facebook leads'],
      lead: 'Connecting your tools to each other? We do that. Simple ones are built with free Google tools, and ones that need Zapier are quoted separately, starting at $100.' },
    { words: ['custom', 'automate', 'workflow', 'workflows', 'invoice', 'invoices', 'invoicing', 'text message', 'text messages', 'texting', 'sms', 'scrape', 'scraping', 'database', 'report', 'reports', 'email marketing', 'newsletter'],
      lead: 'That sounds like a custom automation, and automations are a big part of what we do.' }
  ];
  function customReply(t) {
    for (var i = 0; i < CUSTOM.length; i++) {
      for (var j = 0; j < CUSTOM[i].words.length; j++) {
        var w = CUSTOM[i].words[j].trim();
        if (has(t, w)) return CUSTOM[i].lead + ' It isn\u2019t on our standard price list, so it\u2019s quoted per project. Tell us what you have in mind and a real person will get back to you. ' + L.contact;
      }
    }
    return null;
  }

  var HELLO = ['hi', 'hello', 'hey', 'howdy', 'good morning', 'good afternoon', 'good evening', 'yo', 'sup'];
  var THANKS = ['thanks', 'thank you', 'thx', 'ty', 'appreciate', 'great', 'awesome', 'perfect', 'cool'];

  /* ------------------------------ Matching ------------------------------ */
  function norm(s) { return ' ' + String(s || '').toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9$.' -]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }
  function has(text, w) {
    w = w.toLowerCase();
    if (w === '$') return text.indexOf('$') >= 0;
    return text.indexOf(' ' + w + ' ') >= 0 || text.indexOf(' ' + w + '?') >= 0 || (w.indexOf(' ') > 0 && text.indexOf(w) >= 0);
  }
  function askingIdentity(t) {
    return /( are you | r u | is this | you're | youre | your name | who are you | is that you | it's you | its you )/.test(t);
  }
  function findEgg(t) {
        for (var i = 0; i < EGGS.length; i++) {
      for (var j = 0; j < EGGS[i].names.length; j++) {
        var n = EGGS[i].names[j];
        if (!has(t, n)) continue;
        // Short or common names ("hal", "tars", "data", "the magnificent") only count when the
        // message is just the name or asks "are you ...?". Longer names always count.
        var bare = t.trim() === n || t.trim() === n + '?';
        if (n.length > 4 && n !== 'the magnificent') return EGGS[i];
        if (askingIdentity(t) || bare) return EGGS[i];
      }
    }
    return null;
  }
  /* ---------------- Other languages: polite "English only" reply ---------------- */
  var NOT_EN = {
    zh: '抱歉，我暫時只能用英文回答。請透過我們的<a href="/contact">聯絡表格</a>把問題發給我們，我們會盡快回覆你。',
    ja: '申し訳ありません。現在は英語でのみお答えできます。<a href="/contact">お問い合わせフォーム</a>からご質問をお送りください。できるだけ早くご返信いたします。',
    ko: '죄송합니다. 지금은 영어로만 답변할 수 있습니다. <a href="/contact">문의 양식</a>으로 질문을 보내주시면 최대한 빨리 답변드리겠습니다.',
    ru: 'Извините, пока я могу отвечать только на английском. Отправьте ваш вопрос через <a href="/contact">форму обратной связи</a>, и мы ответим как можно скорее.',
    ar: '<span dir="rtl">عذرًا، يمكنني الرد باللغة الإنجليزية فقط حاليًا. أرسل سؤالك عبر <a href="/contact">نموذج الاتصال</a> وسنرد عليك في أقرب وقت ممكن.</span>',
    hi: 'क्षमा करें, अभी मैं केवल अंग्रेज़ी में जवाब दे सकता हूँ। कृपया <a href="/contact">संपर्क फ़ॉर्म</a> से अपना सवाल भेजें, हम जल्द से जल्द जवाब देंगे।',
    es: 'Lo siento, por ahora solo puedo responder en inglés. Envíenos su pregunta por nuestro <a href="/contact">formulario de contacto</a> y le responderemos lo antes posible.',
    pt: 'Desculpe, por enquanto só posso responder em inglês. Envie sua pergunta pelo nosso <a href="/contact">formulário de contato</a> e responderemos o mais rápido possível.',
    fr: 'Désolé, pour l’instant je ne peux répondre qu’en anglais. Envoyez-nous votre question via notre <a href="/contact">formulaire de contact</a> et nous vous répondrons dès que possible.',
    it: 'Mi dispiace, per ora posso rispondere solo in inglese. Inviaci la tua domanda tramite il nostro <a href="/contact">modulo di contatto</a> e ti risponderemo il prima possibile.',
    de: 'Entschuldigung, im Moment kann ich nur auf Englisch antworten. Schicken Sie uns Ihre Frage über unser <a href="/contact">Kontaktformular</a>, und wir melden uns so schnell wie möglich.',
    other: ''
  };
  var EN_NOTE = '<br><br><small>Sorry, I can only answer in English right now. Please send your question through our <a href="/contact">contact form</a> and we’ll get back to you as soon as possible.</small>';
  var LATIN = {
    es: ['hola', 'cuánto', 'cuanto', 'cuesta', 'precio', 'precios', 'página', 'pagina', 'sitio', 'necesito', 'quiero', 'puede', 'puedes', 'usted', 'ustedes', 'gracias', 'cómo', 'qué', 'que', 'hacer', 'tienen', 'una', 'los', 'las', 'por', 'favor', 'negocio', 'cuál', 'dónde'],
    pt: ['olá', 'quanto', 'custa', 'preço', 'preciso', 'quero', 'você', 'vocês', 'obrigado', 'obrigada', 'fazer', 'não', 'sim', 'uma', 'com', 'meu', 'minha', 'negócio', 'página'],
    fr: ['bonjour', 'combien', 'coûte', 'coute', 'prix', 'je', 'vous', 'merci', 'faire', 'une', 'est', 'pour', 'avec', 'besoin', 'voudrais', 'mon', 'votre', 'entreprise', 'qui'],
    it: ['ciao', 'quanto', 'costa', 'prezzo', 'sito', 'vorrei', 'grazie', 'voi', 'fare', 'una', 'per', 'con', 'il', 'mio', 'chi', 'come', 'sono'],
    de: ['hallo', 'wie', 'viel', 'kostet', 'preis', 'webseite', 'ich', 'sie', 'danke', 'brauche', 'möchte', 'eine', 'und', 'ist', 'für', 'mein', 'wer', 'was']
  };
  var ENGLISH = ['the', 'is', 'how', 'what', 'who', 'can', 'you', 'your', 'my', 'do', 'does', 'a', 'an', 'i', 'website', 'site', 'much', 'cost', 'it', 'to', 'of', 'and', 'are', 'for', 'have', 'me', 'need', 'want', 'hi', 'hello', 'thanks'];
  function language(raw) {
    var r = String(raw || '');
    var letters = r.replace(/[\s\d\p{P}\p{S}]/gu, '');
    if (!letters) return 'en';
    var count = function (re) { return (r.match(re) || []).length; };
    var scripts = [
      ['ja', count(/[぀-ヿ]/g)], ['ko', count(/[가-힯]/g)], ['zh', count(/[一-鿿]/g)],
      ['ru', count(/[Ѐ-ӿ]/g)], ['ar', count(/[؀-ۿ]/g)], ['hi', count(/[ऀ-ॿ]/g)],
      ['other', count(/[Ͱ-Ͽ֐-׿฀-๿]/g)]
    ];
    var latin = count(/[a-zÀ-ɏ]/gi);
    for (var i = 0; i < scripts.length; i++) {
      // a Japanese sentence also contains Chinese characters, so kana wins
      if (scripts[i][1] > 0 && scripts[i][1] * 2 >= latin) return scripts[i][0];
    }
    var words = r.toLowerCase().match(/[a-zÀ-ɏ']+/g) || [];
    var en = words.filter(function (w) { return ENGLISH.indexOf(w) >= 0; }).length;
    var best = 'en', bestScore = 0;
    Object.keys(LATIN).forEach(function (lang) {
      var sc = words.filter(function (w) { return LATIN[lang].indexOf(w) >= 0; }).length;
      if (/[ñ¿¡]/.test(r) && lang === 'es') sc += 2;
      if (/[ãõç]/.test(r) && lang === 'pt') sc += 2;
      if (/[ßäöü]/.test(r) && lang === 'de') sc += 2;
      if (/[àèéêù]/.test(r) && (lang === 'fr' || lang === 'it')) sc += 1;
      if (sc > bestScore) { best = lang; bestScore = sc; }
    });
    return (bestScore >= 2 && bestScore > en) ? best : 'en';
  }

  function answer(raw) {
    var t = norm(raw);
    var lang = language(raw);
    if (lang !== 'en') return { html: (NOT_EN[lang] || '') + EN_NOTE, topic: 'language: ' + lang };
    var egg = findEgg(t);
    if (egg) return { html: egg.a, spoiler: egg.spoiler, topic: 'easter egg' };
    for (var r = 0; r < REAL.length; r++) {
      if (has(t, REAL[r]) && askingIdentity(t)) {
        return { html: 'Nope. I’m Max, and I’m not an AI at all, just a simple helper for Island Pixel Studios with answers written by a real person. Ask me about pricing, hosting, automations or getting a free demo.' };
      }
    }
    // Questions about Max himself, or getting a chatbot like him
    if (/( what are you | what kind of (chat ?bot|bot|ai|program) | what type of (chat ?bot|bot) | how much do you cost | how much are you | how much is max | chat ?bot | a bot like you | bot like you | one like you | like max | helper like you | get you on my | have you on my | put you on my | smarter bot | better bot )/.test(t)) {
      return { html: 'I\u2019m Max, a basic chat helper. My answers are written ahead of time by the Island Pixel Studios team, so I\u2019m plain code, not an AI. You can get a helper like me on your own website:<ul><li><b>$25</b> for a basic chat helper that answers your customers\u2019 common questions and points everyone else to your contact form</li><li><b>+$25</b> for up to 3 automations, like saving every chat to a Google Sheet or emailing you when a new chat starts</li></ul>Want a smarter, AI-powered chatbot that understands any question? That\u2019s quoted per project, so tell us what you have in mind. ' + L.pricing + ' \u00b7 ' + L.contact, topic: 'chatbot' };
    }
    if (/( your name | who are you | who is this | what are you called )/.test(t)) {
      return { html: 'I\u2019m Max, the Island Pixel Studios helper bot. Ask me about pricing, hosting, automations or getting a free demo.' };
    }
    if (askingIdentity(t) && /(bot|robot|ai |a i |human|real)/.test(t)) {
      return { html: 'I’m Max, a simple helper bot with answers written by the Island Pixel Studios team. For anything I can’t answer, a real person will get back to you. ' + L.contact };
    }
    // "I need a website for my ___" -> they want what we do: offer the free demo.
    var wantSite = /( need | want | looking for | interested in | build me | make me | get | would like | i'd like | id like | redo | redesign | rebuild | new | update | refresh | revamp )(a |an |my |me a |me an )?(new )?(web ?site|site|web page|webpage|homepage|online presence)/.test(t) ||
                   /( web ?site| site) for (my|our|a|an) /.test(t) ||
                   /( do you | can you | could you | will you | you guys | does your company | does island pixel )(make|build|design|create|do|develop|put together|set up)( a| an| me a| me an)?( new)?( custom)? (web ?sites?|sites|web pages?|webpages?|homepages?)/.test(t) ||
                   /( (make|build|design|create|develop)s? (web ?sites|sites) )/.test(t);
    if (wantSite) {
      var m = raw.match(/(?:web ?site|site)\s+for\s+(?:my|our|a|an)\s+([A-Za-zÀ-ɏ' &-]{2,40}?)(?:\s+(?:in|at|on|near|that|which|and|but|so|please)\b|[.,!?]|$)/i);
      var what = m ? m[1].trim().replace(/[<>&"]/g, '') : '';
      return { html: 'We’d love to help' + (what ? ' with a website for your ' + what : '') + '! We start by building you a free demo homepage from what’s already online about your business, usually within a few days. If you like it, setup is free and $250 covers your first two years, hosting included. If not, there’s nothing to pay. ' + L.demo, topic: 'wants a site' };
    }
    var listedAuto = /(google sheet|spreadsheet|thank-you|thank you email|open now|review request|lead summary|sold out|self-update|self update|newsletter|website report|monthly report|calendar)/.test(t);
    // Sites on website builders can't simply be moved, so they get their own answer.
    if (/( wix | squarespace | weebly | godaddy website builder | website builder | site builder | shopify | webflow | jimdo | duda | site123 | wordpress\.com )/.test(t) &&
        /(move|migrat|transfer|switch|host|bring|take over|take it over|existing|current|my site|my website|my store|leave|cancel|from )/.test(t)) {
      return { html: 'Wix, Squarespace and some others require more work, because they can\u2019t as easily be \u201cplugged in\u201d somewhere else and may need to be redone. I wish I could give you an honest upfront cost, but we\u2019d need to look at the site to do that, and as a chat bot I don\u2019t have that ability. If your site is already live, including its web address when you reach out will give us more info when we contact you. Please contact us and we\u2019ll get back to you as soon as possible. ' + L.contact, topic: 'migrate-builder' };
    }
    var mig = FAQ[0], migScore = 0;
    mig.words.forEach(function (w) { if (has(t, w)) migScore += w.indexOf(' ') > 0 ? 2 : 1; });
    if (migScore >= 2 || (migScore >= 1 && /(host|hosting|move|migrat|transfer|switch)/.test(t))) return { html: mig.a, topic: 'migrate' };
    var custom = listedAuto ? null : customReply(t);
    if (custom) return { html: custom, topic: 'custom' };
    var best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var score = 0;
      f.words.forEach(function (w) { if (has(t, w)) score += w.indexOf(' ') > 0 ? 2 : 1; });
      if (score > bestScore) { best = f; bestScore = score; }
    });
    if (best) return { html: best.a, topic: best.id };
    if (HELLO.some(function (h) { return has(t, h); })) return { html: 'Hi there! What would you like to know? You can ask about pricing, hosting, automations, how long it takes, or getting a free demo homepage.' };
    if (THANKS.some(function (h) { return has(t, h); })) return { html: 'You’re welcome! Anything else I can help with? ' + L.demo };
    return { html: 'Good question! I don’t have a ready answer for that one, but it may still be something we can help with. Send it through our contact form and a real person will get back to you. ' + L.contact, topic: 'unknown' };
  }

  /* ------------------------------ Interface ------------------------------ */
  var css = '' +
    '.ipsc-btn{position:fixed;right:18px;bottom:18px;z-index:9000;display:flex;align-items:center;gap:8px;background:var(--navy,#13305A);color:#fff;border:2px solid var(--sun,#F4A73B);border-radius:999px;padding:11px 18px 11px 14px;font:600 15px var(--font-body,system-ui,sans-serif);cursor:pointer;box-shadow:0 10px 26px rgba(10,22,40,.35)}' +
    '.ipsc-btn svg{width:22px;height:22px;fill:none;stroke:var(--sun,#F4A73B);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.ipsc-btn:focus-visible,.ipsc-x:focus-visible,.ipsc-chip:focus-visible,.ipsc-send:focus-visible,.ipsc-spoil:focus-visible{outline:3px solid var(--focus,#2B6CB0);outline-offset:2px}' +
    '.ipsc-panel{margin:0;padding:0;box-sizing:border-box;position:fixed;right:18px;bottom:84px;z-index:9001;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));display:none;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#0F2340);border:1px solid var(--line,#D5DEE8);border-radius:16px;box-shadow:0 18px 44px rgba(10,22,40,.35);overflow:hidden;font-family:var(--font-body,system-ui,sans-serif)}' +
    '.ipsc-panel.open{display:flex}' +
    '.ipsc-head{background:var(--navy,#13305A);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}' +
    '.ipsc-head img{width:34px;height:34px;border-radius:50%;border:2px solid #fff;object-fit:cover}' +
    '.ipsc-head b{display:block;font-size:15px}.ipsc-head small{display:block;font-size:12px;opacity:.85}' +
    '.ipsc-x{margin-left:auto;background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}' +
    '.ipsc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:var(--ground,#F4F7FA)}' +
    '.ipsc-m{max-width:88%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.5}' +
    '.ipsc-m.bot{background:var(--surface,#fff);border:1px solid var(--line,#D5DEE8);border-bottom-left-radius:4px;align-self:flex-start}' +
    '.ipsc-m.me{background:var(--navy,#13305A);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}' +
    '.ipsc-m ul,.ipsc-m ol{margin:6px 0 4px;padding-left:20px}.ipsc-m li{margin:2px 0}' +
    '.ipsc-m a{color:var(--sea,#1F6FB2);font-weight:700}' +
    '.ipsc-spoil{display:block;margin-top:8px;background:var(--sun,#F4A73B);color:#2A1700;border:0;border-radius:999px;padding:6px 12px;font:700 13px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.ipsc-hidden{margin-top:8px;padding:8px 10px;border-left:3px solid var(--sun,#F4A73B);background:rgba(244,167,59,.12);border-radius:6px}' +
    '.ipsc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 0;background:var(--surface,#fff)}' +
    '.ipsc-chip{background:transparent;border:1px solid var(--line,#D5DEE8);color:var(--ink,#0F2340);border-radius:999px;padding:5px 11px;font:600 12.5px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.ipsc-chip:hover{border-color:var(--sun,#F4A73B)}' +
    '.ipsc-form{display:flex;gap:8px;padding:10px 14px 14px;background:var(--surface,#fff)}' +
    '.ipsc-form input{flex:1;min-width:0;border:1px solid var(--line,#D5DEE8);border-radius:10px;padding:10px 12px;font:15px var(--font-body,system-ui,sans-serif);background:var(--ground,#F4F7FA);color:var(--ink,#0F2340)}' +
    '.ipsc-send{background:var(--sun,#F4A73B);color:#2A1700;border:0;border-radius:10px;padding:0 14px;font:700 14px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.ipsc-note{font-size:11.5px;color:var(--muted,#4A5B72);padding:0 14px 10px;background:var(--surface,#fff)}' +
    '@media (max-width:480px){.ipsc-btn span{display:none}.ipsc-btn{padding:13px}.ipsc-panel{right:12px;bottom:80px}}' +
    '@media print{.ipsc-btn,.ipsc-panel{display:none!important}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ipsc-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'ipsc-panel');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg><span>Questions? Ask Max</span>';

  var panel = document.createElement('div');
  panel.className = 'ipsc-panel';
  panel.id = 'ipsc-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Chat with Max, the Island Pixel Studios helper');
  panel.innerHTML =
    '<div class="ipsc-head"><img src="/images/logo-mark.webp" alt=""><div><b>Max</b><small>Island Pixel Studios helper</small></div><button type="button" class="ipsc-x" aria-label="Close">&times;</button></div>' +
    '<div class="ipsc-log" role="log" aria-live="polite"></div>' +
    '<div class="ipsc-chips"></div>' +
    '<form class="ipsc-form"><input type="text" maxlength="200" placeholder="Type a question…" aria-label="Your question" autocomplete="off"><button class="ipsc-send" type="submit">Send</button></form>' +
    '<div class="ipsc-note">Chats are saved for 6 months to help us improve Max. Please don\u2019t share private details here. See our <a href="/privacy">privacy policy</a>.</div>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var log = panel.querySelector('.ipsc-log');
  var chips = panel.querySelector('.ipsc-chips');
  var form = panel.querySelector('.ipsc-form');
  var input = form.querySelector('input');
  var started = false;

  function add(html, who, spoiler) {
    var m = document.createElement('div');
    m.className = 'ipsc-m ' + who;
    if (who === 'me') m.textContent = html; else m.innerHTML = html;
    if (spoiler) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ipsc-spoil';
      b.textContent = 'Click to reveal spoiler';
      b.addEventListener('click', function () {
        var d = document.createElement('div');
        d.className = 'ipsc-hidden';
        d.textContent = 'Spoiler: ' + spoiler;
        b.replaceWith(d);
        log.scrollTop = log.scrollHeight;
      });
      m.appendChild(b);
    }
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }
  var convo = (function () {
    var id = '';
    try { id = sessionStorage.getItem('ipsc-id') || ''; } catch (e) {}
    if (!id) {
      id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { sessionStorage.setItem('ipsc-id', id); } catch (e) {}
    }
    return id;
  })();
  function logChat(q, r) {
    if (!LOG_URL) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = r.html;
    var payload = JSON.stringify({
      conversation: convo,
      page: location.pathname,
      asked: q.slice(0, 500),
      answered: (tmp.textContent || '').slice(0, 500),
      topic: r.topic || (r.spoiler !== undefined ? 'easter egg' : '')
    });
    try { fetch(LOG_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: payload, keepalive: true }); } catch (e) {}
  }
  function ask(q) {
    q = String(q || '').trim();
    if (!q) return;
    add(q, 'me');
    var r = answer(q);
    setTimeout(function () { add(r.html, 'bot', r.spoiler); }, 250);
    logChat(q, r);
    try { window.dispatchEvent(new CustomEvent('ips:chat', { detail: { length: q.length } })); } catch (e) {}
  }

  FAQ.filter(function (f) { return f.label; }).forEach(function (f) {
    var c = document.createElement('button');
    c.type = 'button';
    c.className = 'ipsc-chip';
    c.textContent = f.label;
    c.addEventListener('click', function () { ask(f.label); });
    chips.appendChild(c);
  });

  function open(o) {
    panel.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', String(o));
    if (o) {
      if (!started) {
        started = true;
        add('Hi, I\u2019m Max! I can answer quick questions about Island Pixel Studios: pricing, hosting, automations, how it works and more. Pick a topic or type a question.', 'bot');
      }
      setTimeout(function () { input.focus(); }, 50);
    } else {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () { open(!panel.classList.contains('open')); });
  panel.querySelector('.ipsc-x').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) open(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });

  // For testing: window.ipsChatAnswer("how much is it?")
  window.ipsChatAnswer = function (q) { return answer(q); };
})();
