(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || document.querySelector('ahs-site-chat')) return;
  const tech = 'https://tech.ahs-zone.com/';
  const uni = 'https://ahs-zone.com/unibridge.html';
  const zone = 'https://ahs-zone.com/';
  const profiles = {
    group: ['AHS Zone', 'Choose a company, explore the group, or get in touch.', ['Our companies', 'Study abroad', 'Contact the group'], zone + '#contact'],
    uni: ['UniBridge Education', 'Ask about study destinations, applications, or speaking with an adviser.', ['Study destinations', 'How do I apply?', 'Book a consultation'], uni + '#consult'],
    tech: ['AHS Technologies', 'Explore our services, see our work, or tell the team about your project.', ['Our services', 'See projects', 'Request a quote'], tech + 'contact']
  };
  const key = script.dataset.brand;
  if (!profiles[key]) return;
  const [brand, intro, prompts, contact] = profiles[key];
  const destinations = [
    ['United Kingdom', /\b(uk|united kingdom|britain|england)\b/, 'Compare London with smaller university cities and check the subject prerequisites for your course.'],
    ['United States', /\b(us|usa|united states|america)\b/, 'Check how each college handles choosing a major. Plan essays, references and funding deadlines together.'],
    ['Canada', /\bcanad(a|ian)\b/, 'Compare programmes with and without co-op placements, and include local travel in your housing budget.'],
    ['Australia', /\baustralia(n)?\b/, 'Check which semester offers your course and compare rent and commuting time for each campus.'],
    ['Germany', /\bgerman(y)?\b/, 'Check the teaching language, required language certificates and semester fees for each programme.'],
    ['Malaysia', /\bmalaysia(n)?\b/, 'Compare local universities with international branch campuses and check which campus teaches your degree.'],
    ['New Zealand', /\b(new zealand|nz)\b/, 'Compare campuses on both islands and ask how practical placements fit your course.']
  ];
  const consult = ['Book a consultation', uni + '#consult'];
  const adviser = ['Contact the team', contact];
  const portfolio = ['Explore projects', tech + 'work'];
  const quote = ['Request a quote', tech + 'studio'];
  let company = key;
  let destination = '';
  const email = {group: 'ahszone.info@gmail.com', uni: 'unibridge.edu.info@gmail.com', tech: 'ahszone.info@gmail.com'};
  function answer(input) {
    const q = input.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim();
    if (/\b(ahs zone|the group|contact the group)\b/.test(q)) company = 'group';
    else if (/\b(unibridge|uni bridge)\b/.test(q)) company = 'uni';
    else if (/\bahs technolog(?:y|ies)\b/.test(q)) company = 'tech';
    else if (key === 'group' && /\b(study abroad|admissions|education)\b/.test(q)) company = 'uni';
    else if (key === 'group' && /\b(software|web development|technologies)\b/.test(q)) company = 'tech';
    const team = profiles[company][0];
    const address = email[company];
    if (/\b(whatsapp|phone|number|call)\b/.test(q) && !/\b(discovery call|book a call)\b/.test(q)) {
      return [team + ' uses +880 1973 191791 for WhatsApp.', ['Message on WhatsApp', 'https://wa.me/8801973191791']];
    }
    if (/\b(email|e mail)\b/.test(q)) return ['You can email ' + team + ' at ' + address + '.', ['Write an email', 'mailto:' + address]];
    if (/\b(book|appointment|consultation|adviser|advisor)\b/.test(q) && company === 'uni') {
      return ['What would you like to study, and where? Include those two details when you book with UniBridge so an adviser knows where to start.', consult];
    }
    if (/\b(human|person|agent|contact|reach|talk|speak|touch)\b/.test(q)) {
      return ['You can reach ' + team + ' on WhatsApp at +880 1973 191791 or by email at ' + address + '.', ['Open WhatsApp', 'https://wa.me/8801973191791'], ['Email ' + team, 'mailto:' + address]];
    }
    if (key === 'group' && /\b(our companies|ventures|divisions|both companies)\b/.test(q)) company = 'group';
    if (/^(hi|hello|hey|good morning|good evening)$/.test(q)) return ['Hi! ' + profiles[company][1]];
    if (/^(thanks|thank you|thank you so much|ok|okay)$/.test(q)) return ['You’re welcome!'];
    if (/^(unibridge( education)?|uni bridge|education|the education one)$/.test(q)) {
      company = 'uni';
      return ['UniBridge helps you choose a course and prepare university applications. Do you have a country in mind?', ['Explore UniBridge', uni]];
    }
    if (/^(ahs technologies|tech|the tech one|technologies)$/.test(q)) {
      company = 'tech';
      return ['AHS Technologies builds websites, custom software and automation. What are you looking to build?', ['Explore our services', tech + 'services']];
    }
    if (company === 'uni') {
      const country = destinations.find(([,match]) => match.test(q));
      if (country) destination = country[0];
      if (/\b(cost|price|pricing|fee|fees|tuition|deadline|intake|scholarship|scholarships|eligibility|eligible|requirements|visa|visas)\b/.test(q)) return ['Which course and intake are you considering' + (destination ? ' in ' + destination : '') + '? Fees, deadlines and entry requirements vary by university. A UniBridge adviser can check the details for that programme.', consult];
      if (country) return [country[0] + ': ' + country[2], consult];
      if (/\b(destination|destinations|countries|country|where|abroad)\b/.test(q)) return ['Our online guide covers ' + destinations.map(item => item[0]).join(', ') + '. Type a country name for a planning tip.', ['View the destination guide', uni + '#destinations']];
      if (/\b(ielts|sat|test|tests|prep)\b/.test(q)) return ['UniBridge helps plan IELTS, SAT and entrance preparation around your school schedule.', ['Explore student services', uni + '#services']];
      if (/\b(apply|application|applications|admission|admissions|service|services|course|study|university)\b/.test(q)) return ['Start with your subject, grades, budget and preferred intake. An adviser can help you shortlist courses, plan your applications and prepare your personal statement.', consult];
    }
    if (company === 'tech') {
      if (/\b(price|pricing|cost|fees|quote|budget|timeline|start|hire)\b/.test(q)) return ['For a project estimate, tell the team what you want to build, who will use it and your target timeline.', quote];
      if (/\b(projects?|portfolio|examples?|work|smartstudy|sedapmakan|library)\b/.test(q)) return ['Our portfolio includes SmartStudy AI Assistant, SedapMakan System and Community E-Library. Each project page explains what it does.', portfolio];
      if (/\b(support|maintenance)\b/.test(q)) return ['IT support and maintenance are listed as planned services. Contact the team to check availability.', adviser];
      if (/\b(web|website|websites|ecommerce)\b/.test(q)) return ['We build responsive websites, portals and commerce experiences.', ['Explore web development', tech + 'web']];
      if (/\b(ai|automation|automate|chatbot)\b/.test(q)) return ['We work on conversational AI, intelligent assistants and workflow automation.', ['Explore AI and automation', tech + 'automation']];
      if (/\b(software|database|app|application)\b/.test(q)) return ['We build custom applications, role-based systems and databases around business requirements.', ['Explore software engineering', tech + 'software']];
      if (/\b(services?|offer|build|do)\b/.test(q)) return ['AHS Technologies offers web development, custom software, AI integration and business automation.', ['View services', tech + 'services']];
    }
    if (company === 'group') {
      if (/\b(study|abroad|education|unibridge|student|admission|university)\b/.test(q)) return ['UniBridge Education is our education consultancy. It helps students plan university applications and study abroad.', ['Visit UniBridge Education', uni]];
      if (/\b(tech|technology|technologies|software|website|automation|ai)\b/.test(q)) return ['AHS Technologies is our IT and software division. It builds websites, custom software and automation for businesses.', ['Visit AHS Technologies', tech]];
      if (/\b(companies|company|ventures|divisions|group|about|services|location|based|where|do)\b/.test(q)) return ['UniBridge Education helps students apply to university abroad. AHS Technologies builds websites and software for businesses. Which one are you interested in?', ['Meet our companies', zone + '#companies']];
    }
    if (/^(hi|hello|hey|thanks|thank you)[ !.]*$/.test(q)) return [intro];
    return [{group: 'Are you asking about studying abroad, building something for your business, or reaching AHS Zone?', uni: 'Are you choosing a country, preparing an application, or looking for an adviser?', tech: 'Are you looking for a website, custom software, automation, or a project estimate?'}[company]];
  }
  const host = document.createElement('ahs-site-chat');
  document.body.append(host);
  const root = host.attachShadow({mode: 'open'});
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('chat.css', script.src).href;
  root.append(css);
  function el(tag, text, parent) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }
  const wrap = el('div', '', root);
  wrap.className = key;
  const launch = el('button', 'Chat', wrap);
  launch.className = 'launch';
  launch.setAttribute('aria-label', 'Chat with ' + brand);
  launch.setAttribute('aria-expanded', 'false');
  launch.setAttribute('aria-controls', 'chat-panel');
  const panel = el('section', '', wrap);
  panel.id = 'chat-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', brand + ' website assistant');
  const header = el('header', '', panel);
  const heading = el('div', '', header);
  el('strong', brand, heading);
  el('small', 'Website assistant', heading);
  const close = el('button', '×', header);
  close.setAttribute('aria-label', 'Close chat');
  const log = el('div', '', panel);
  log.className = 'log';
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', 'Chat messages');
  log.setAttribute('aria-live', 'polite');
  function message(text, visitor, ...actions) {
    const bubble = el('div', text, log);
    bubble.className = visitor ? 'visitor' : 'reply';
    for (const action of actions) {
      const link = el('a', action[0], bubble);
      link.href = action[1];
      link.addEventListener('click', () => toggle(false));
    }
    log.scrollTop = log.scrollHeight;
  }
  message(intro, false);
  const topics = el('div', '', panel);
  topics.className = 'topics';
  const form = el('form', '', panel);
  const input = el('input', '', form);
  input.setAttribute('aria-label', 'Your question');
  input.placeholder = 'Ask a question…';
  input.maxLength = 450;
  input.autocomplete = 'off';
  const send = el('button', 'Send', form);
  send.type = 'submit';
  function submit(value) {
    const text = value.trim();
    if (!text) return;
    message(text, true);
    const [reply, ...actions] = answer(text);
    message(reply, false, ...actions);
    topics.hidden = true;
    input.value = '';
  }
  for (const label of prompts) el('button', label, topics).onclick = () => submit(label);
  form.onsubmit = event => {event.preventDefault(); submit(input.value);};
  function toggle(open) {
    panel.hidden = !open;
    launch.hidden = open;
    launch.setAttribute('aria-expanded', String(open));
    (open ? input : launch).focus({preventScroll:true});
  }
  launch.onclick = () => toggle(true);
  close.onclick = () => toggle(false);
  root.addEventListener('keydown', event => {if (event.key === 'Escape') toggle(false);});
})();
