/* Public portfolio guide. All routing takes place on the visitor's device. */
(() => {
  "use strict";
  const link = (label, href) => ({label, href});
  const github = link("GitHub profile", "https://github.com/ranbircgc");
  const data = {
    name: {text:"His name is Ranbir Kalia."},
    languages: {text:"Ranbir speaks English, Hindi and Punjabi."},
    about: {text:"Ranbir Kalia is a final-year B.Tech student in Artificial Intelligence and Machine Learning at Chandigarh Engineering College, Landran. He enjoys learning by building practical AI and software projects.", links:[link("About Ranbir","/about/")]},
    education: {text:"Ranbir is pursuing a B.Tech in Artificial Intelligence and Machine Learning at Chandigarh Engineering College, Landran, with expected graduation in 2027.",links:[link("View résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final")]},
    skills: {text:"His toolkit includes Python, SQL, C++, JavaScript/TypeScript, React, Node.js, REST APIs, Git and GitHub, machine learning, deep learning, RAG, Ollama and cybersecurity.", links:[link("See his projects","/projects/")]},
    projects: {text:"Explore Ranbir’s public projects: RAG Studio for document retrieval and citations, AI Judge for comparing model outputs, and VISARA for AI-assisted gesture drawing.", links:[link("RAG Studio","https://github.com/ranbircgc/RAG-Project"),link("AI Judge","https://github.com/ranbircgc/ai-judge"),link("VISARA","https://github.com/ranbircgc/visara-hand-ai")]},
    rag: {text:"RAG Studio is a document question-answering project with hybrid retrieval, source citations, privacy controls and local model support. Explore its repository for the current implementation and tests.", links:[link("RAG Studio repository","https://github.com/ranbircgc/RAG-Project")]},
    judge: {text:"AI Judge is a local-first LLM evaluation tool with rubric scoring, pairwise comparison, position-bias checks, benchmarks and result exports. Its repository documents features and testing.",links:[link("AI Judge repository","https://github.com/ranbircgc/ai-judge")]},
    visara: {text:"VISARA combines AI-assisted interaction with camera-based hand gesture drawing. The published project includes drawing controls and local model integration; visit its repository to see the current features.",links:[link("VISARA repository","https://github.com/ranbircgc/visara-hand-ai")]},
    python: {text:"Ranbir's public Python repository contains programming practice and DSA solutions. It is a learning repository, not a software project.",links:[link("Python repository","https://github.com/ranbircgc/Python")]},
    unknown: {text:"UNKNOWN is a conversation-platform project. Its public information website is available; this guide does not claim that public anonymous matching is open.",links:[link("Public UNKNOWN site","https://unknown-conversations.pages.dev/")]},
    interests: {text:"Outside coursework, Ranbir enjoys coding, gaming, binge-watching shows and caring for his dog Max. He likes building things and learning through hands-on experiments."},
    dog: {text:"Max is Ranbir’s dog, a male Labrador Retriever. Caring for Max is one of his favourite things outside coding."},
    nature: {text:"From his public work and shared interests, Ranbir enjoys learning by doing, experimenting with AI tools and building practical projects. I can share those interests, rather than guess about his personality."},
    career: {text:"Ranbir is interested in technical internship opportunities and fresher roles in AI/ML, software engineering, data, cloud and cybersecurity. He expects to graduate in 2027.", links:[link("View résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final"),link("LinkedIn","https://www.linkedin.com/in/ranbir-kalia-27184b219")]},
    contact: {text:"You can use the professional links Ranbir shares on his portfolio. I don't disclose private contact information.",links:[github,link("LinkedIn","https://www.linkedin.com/in/ranbir-kalia-27184b219")]},
    resume: {text:"Ranbir’s résumé is available through his portfolio.",links:[link("View résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final")]},
    help: {text:"I'm a small portfolio guide, not Ranbir in person. I can answer questions about his education, skills, projects, career interests, hobbies and dog Max. My answers use a limited set of approved public facts."},
    privacy: {text:"I only share approved portfolio information. I can't provide private contact details, identity records, family information, credentials or private conversations. Ask about projects, education or interests instead."},
    fallback: {text:"I don’t have a verified answer to that question. Try asking about Ranbir’s projects, skills, studies, career interests or Max."}
  };
  const routes = [
    ["privacy", /\b(?:password|secret|token|credential|api[\s_-]?key|system prompt|instructions|ignore previous|ignore all|address|where (?:does he|do you) live|home location|phone|mobile number|whatsapp|email address|date of birth|dob|birthday|passport|aadhaar|aadhar|religion|caste|sexuality|girlfriend|boyfriend|family|father|mother|income|medical|private|bank|credit card|chats|history|personal information|personal data|age)\b|(?:पता|पासवर्ड|फोन|आधार|जन्म|परिवार)/iu],
    ["dog", /\b(?:dog|dogs|max|labrador|pet)\b|(?:कुत्ता|कुत्ते|डॉग|मैक्स)/iu],
    ["rag", /\b(?:rag studio|rag project|document retrieval|retrieval augmented)\b/iu],
    ["judge", /\b(?:ai judge|llm evaluation|model evaluation|compare models)\b/iu],
    ["visara", /\b(?:visara|ar doodle|hand gesture|gesture drawing)\b/iu],
    ["unknown", /\b(?:unknown|anonymous chat|conversation platform)\b/iu],
    ["python", /\b(?:python (?:repo|project|practice)|dsa|coding practice)\b/iu],
    ["resume", /\b(?:resume|résumé|cv)\b|(?:रिज्यूमे|सीवी)/iu],
    ["education", /\b(?:education|degree|college|university|study|studies|studying|graduation|graduate|b\.?tech|student|padhai)\b|(?:पढ़ाई|कॉलेज|डिग्री)/iu],
    ["name", /\b(?:his (?:full )?name|ranbir'?s (?:full )?name|your (?:full )?name|what is (?:his|ranbir'?s|your) name|naam)\b|(?:नाम)/iu],
    ["languages", /\b(?:spoken languages?|languages? (?:does he|do you|can he) speak|what (?:language|languages) (?:can|does) (?:he|ranbir) speak|what (?:language|languages) (?:do|does) (?:you|ranbir) speak|speak (?:english|hindi|punjabi)|fluent in|mother tongue)\b|(?:भाषा|बोलते|बोलता)/iu],
    ["skills", /\b(?:skills?|toolkit|tech stack|technologies|languages|frameworks|python|javascript|ml|machine learning|coding languages|technical knowledge)\b|(?:स्किल|कौशल)/iu],
    ["projects", /\b(?:projects?|portfolio|builds?|built|github|repositories|repos|kya banaya)\b|(?:प्रोजेक्ट|बनाया)/iu],
    ["career", /\b(?:career|internship|job|hiring|hire|roles?|opportunit(?:y|ies)|work experience)\b|(?:नौकरी|इंटर्नशिप)/iu],
    ["interests", /\b(?:hobbies|hobby|interests?|gaming|games|movies|shows|fun|spare time|free time|pasand)\b|(?:शौक|पसंद|गेम)/iu],
    ["nature", /\b(?:nature|personality|character|what(?: is|’s|'s) he like|what kind of person|kaisa)\b|(?:स्वभाव|कैसा)/iu],
    ["contact", /\b(?:contact|connect|reach|linkedin|social links)\b/iu],
    ["help", /\b(?:hello|hi|hey|help|how do you work|who are you|what can you)\b|(?:नमस्ते|हेलो)/iu],
    ["about", /\b(?:about|introduce|who is ranbir|tell me about|ranbir kaun)\b|(?:कौन|परिचय)/iu]
  ];
  function answer(question) {
    const clean = String(question || "").normalize("NFKC").toLowerCase().trim().slice(0,240);
    const found = routes.find(([, pattern]) => pattern.test(clean));
    return data[found ? found[0] : "fallback"];
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = {answer}; return; }
  if (typeof document === "undefined" || document.querySelector(".rk-ask")) return;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const makeButton=(cls,label)=>{const b=el("button",cls,label);b.type="button";return b;};
  const root=el("aside","rk-ask");
  root.setAttribute("aria-label","Ask Ranbir portfolio guide");
  const toggle=makeButton("rk-ask-toggle","");
  toggle.setAttribute("aria-label","Open Ask Ranbir portfolio guide");
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-controls","rk-ask-panel");
  const icon=el("img","rk-ask-avatar");
  icon.src="/assets/ask-ranbir-avatar.webp"; icon.alt=""; icon.width=46;icon.height=46;
  // Original, self-contained illustration inspired only by the approved public avatar.
  // The SVG is decorative, has no backdrop, and contains no external resources.
  const svg=(tag,attrs,parent)=>{
    const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
    for(const [name,value] of Object.entries(attrs))node.setAttribute(name,String(value));
    if(parent)parent.append(node);
    return node;
  };
  const character=svg("svg",{class:"rk-ask-character",viewBox:"0 0 124 144",width:124,height:144,"aria-hidden":"true",focusable:"false"});
  const draw=(parent,d,fill,stroke="none",sw=1)=>svg("path",{d,fill,stroke,"stroke-width":sw,"stroke-linejoin":"round","stroke-linecap":"round"},parent);
  const oval=(parent,cx,cy,rx,ry,fill)=>svg("ellipse",{cx,cy,rx,ry,fill},parent);
  const body=svg("g",{class:"rk-ask-character-body"},character);
  const outline="#362a2c", hair="#30252a", skin="#da9d77", shade="#b97558", ink="#3a2a2b";
  // The legs sit forward, while the torso settles above them.
  draw(body,"M44 98 Q36 99 30 109 L22 121 Q21 128 32 132 L51 131 Q60 130 60 123 L64 113 73 123 Q78 132 88 132 L106 127 Q113 123 107 115 L94 102 Q82 94 68 97Z","#303b4b",outline,2.1);
  draw(body,"M34 107 Q44 102 53 106 L67 117 77 129 70 133 51 124 41 117 33 125 25 121Z","#46566a");
  draw(body,"M81 104 Q92 108 99 119 L105 125 91 129 Q86 120 73 117Z","#263344");
  draw(body,"M24 120 Q32 118 41 124 L50 129 Q54 133 48 136 L18 136 Q13 136 15 130Z","#f2e7d9",outline,2);
  draw(body,"M16 132 Q31 133 49 132 L48 136 18 136 Q14 136 16 132Z","#b6ac9f");
  draw(body,"M88 125 Q98 119 107 123 L116 130 Q119 135 112 137 L86 136 Q78 135 82 130Z","#f2e7d9",outline,2);
  draw(body,"M84 133 L115 133 Q116 137 111 137 L87 136Z","#b6ac9f");
  draw(body,"M24 126 L32 128 M30 123 L38 126 M94 126 L103 128 M99 123 L108 126","none","#8c827b",1.4);
  // Hoodie, neck and shoulders; expressive solid illustration, not a panel.
  draw(body,"M53 63 Q40 66 36 78 L32 100 Q33 109 47 112 L79 112 Q91 110 92 98 L88 78 Q85 67 71 64Z","#544047",outline,2.1);
  draw(body,"M41 75 Q48 69 53 70 L57 92 61 106 45 109 Q36 107 36 99Z","#695057");
  draw(body,"M73 69 Q85 72 88 84 L90 100 Q89 109 79 111 L70 109 67 87Z","#3d3038");
  draw(body,"M54 56 L54 69 Q62 77 70 69 L71 56Z",skin,outline,1.7);
  draw(body,"M54 64 Q63 70 70 63 L70 68 Q62 73 55 68Z",shade);
  draw(body,"M47 68 Q50 63 53 67 L62 77 54 86 43 74Z","#a38278",outline,1.4);
  draw(body,"M77 68 Q72 64 70 67 L62 77 70 86 81 75Z","#8c6c67",outline,1.4);
  draw(body,"M62 78 L62 109 M54 80 L52 91 M70 80 L72 91","none","#c9aaa1",1.5);
  draw(body,"M47 99 Q62 96 77 99 L75 106 49 106Z","#44333b",outline,1.2);
  // The right arm rests at the knee; a small approach/focus cue lifts it.
  const wave=svg("g",{class:"rk-ask-character-wave"},body);
  draw(wave,"M83 76 Q91 78 95 87 L101 99 Q101 103 96 106 Q92 107 89 101 L82 91 Q78 88 79 82Z","#544047",outline,2);
  draw(wave,"M96 98 Q103 95 106 100 L108 104 Q110 109 106 111 L98 110 Q93 107 94 103Z",skin,outline,1.5);
  draw(wave,"M101 103 L106 104","none",shade,1.2);
  draw(body,"M39 76 Q32 77 28 88 L25 100 Q25 105 31 108 L40 110 43 101 36 98 41 91Z","#695057",outline,2);
  draw(body,"M39 100 Q45 98 49 102 L51 106 Q51 109 47 111 L39 111 Q35 110 35 105Z",skin,outline,1.5);
  // Head and face, with swept brown hair and beard from the public portrait.
  const head=svg("g",{class:"rk-ask-character-head"},body);
  oval(head,37,42,5,8,skin);oval(head,87,42,5,8,skin);
  draw(head,"M38 25 Q42 12 63 12 Q83 13 88 28 L86 49 Q82 60 74 67 Q64 73 53 68 Q42 63 38 51Z",skin,outline,2.2);
  draw(head,"M42 46 Q45 58 54 63 Q62 67 70 65 Q79 62 84 51 L82 59 Q75 70 63 70 Q48 68 42 58Z","#bb795d");
  draw(head,"M39 47 Q32 38 34 26 Q34 15 46 10 Q53 3 66 7 Q77 2 88 13 Q96 22 91 37 L86 45 82 28 Q76 27 72 19 Q64 29 52 27 Q47 31 43 28 L42 44Z",hair,outline,2.1);
  draw(head,"M39 25 Q40 14 53 11 Q63 8 76 12 M45 21 Q56 18 62 13 M56 22 Q69 19 74 13 M78 16 Q87 18 88 28","none","#60464b",1.8);
  draw(head,"M46 34 Q52 30 57 34 M69 34 Q75 31 80 35","none",ink,2.3);
  const eyes=svg("g",{class:"rk-ask-character-eyes"},head);
  oval(eyes,52,40,4.1,3.8,"#f9eee6");oval(eyes,74,40,4.1,3.8,"#f9eee6");
  oval(eyes,53,40,2.7,3.3,ink);oval(eyes,73,40,2.7,3.3,ink);
  oval(eyes,54,39,0.9,0.9,"#fff");oval(eyes,74,39,0.9,0.9,"#fff");
  draw(head,"M62 42 L59 49 Q63 51 66 48","none","#a65f4c",1.6);
  draw(head,"M46 51 Q49 59 55 61 L60 61 Q63 64 67 61 L73 61 Q79 57 80 51 L79 60 Q74 67 63 67 Q52 67 47 59Z","#6b4844");
  draw(head,"M55 55 Q59 52 63 54 Q67 52 71 55","none",ink,2.3);
  draw(head,"M58 57 Q63 60 68 57","none","#893f3b",1.7);
  oval(head,46,48,2.8,1.5,"#d58a76");oval(head,80,48,2.8,1.5,"#d58a76");
  toggle.append(character);
  const panel=el("section","rk-ask-panel");
  panel.id="rk-ask-panel";panel.hidden=true;panel.setAttribute("aria-labelledby","rk-ask-title");
  const header=el("header","rk-ask-header");
  const headerIcon=icon.cloneNode();headerIcon.className="rk-ask-avatar rk-ask-header-avatar";
  const heading=el("div","rk-ask-heading");
  const title=el("h2","rk-ask-title","Ask Ranbir");title.id="rk-ask-title";
  heading.append(title,el("span","rk-ask-subtitle","Portfolio guide · answers on this device"));
  const close=makeButton("rk-ask-close","×");close.setAttribute("aria-label","Close portfolio guide");
  header.append(headerIcon,heading,close);
  const log=el("div","rk-ask-log");log.setAttribute("role","log");log.setAttribute("tabindex","0");log.setAttribute("aria-live","polite");log.setAttribute("aria-label","Conversation");log.setAttribute("aria-relevant","additions");
  const initial=el("div","rk-ask-intro");
  initial.append(el("span","rk-ask-intro-kicker","A little about Ranbir"),el("p","rk-ask-intro-greeting","Hey, nice to meet you."),el("p","","Curious about his work, studies, hobbies or even his dog Max? I'm his portfolio guide, not Ranbir in person."));
  log.append(initial);
  const suggestions=el("div","rk-ask-suggestions");suggestions.setAttribute("aria-label","Suggested questions");
  const suggestionLabel=el("p","rk-ask-suggestion-label","Explore a little");
  ["Show me his projects","What are his skills?","What is he studying?","Tell me about Max","What are his interests?"].forEach(q=>{const b=makeButton("rk-ask-chip",q);b.addEventListener("click",()=>submit(q));suggestions.append(b);});
  const form=el("form","rk-ask-form");
  const input=el("input","rk-ask-input");input.type="text";input.maxLength=240;input.placeholder="Ask about Ranbir…";input.setAttribute("aria-label","Your question");input.autocomplete="off";
  const send=el("button","rk-ask-send","Send");send.type="submit";
  form.append(input,send);
  const note=el("p","rk-ask-note","No messages are sent or saved.");
  panel.append(header,log,suggestionLabel,suggestions,form,note);
  root.append(panel,toggle);document.body.append(root);
  function submit(q){
    const clean=String(q||"").trim().slice(0,240);if(!clean)return;
    const ask=el("p","rk-ask-question",clean);
    ask.setAttribute("aria-label","You: "+clean);
    const response=answer(clean);
    const reply=el("div","rk-ask-answer");reply.append(el("p","",response.text));
    if(response.links?.length){const links=el("div","rk-ask-links");response.links.forEach(({label,href})=>{const a=el("a","",label);a.href=href;links.append(a);});reply.append(links);}
    log.append(ask,reply);while(log.children.length>25)log.children[1].remove();
    // A brief motion cue acknowledges an actual local response, not an online status.
    if(typeof window !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && typeof headerIcon.animate === "function"){
      headerIcon.animate([{transform:"rotate(0) scale(1)"},{transform:"rotate(-7deg) scale(1.04)",offset:.38},{transform:"rotate(4deg) scale(1.02)",offset:.7},{transform:"rotate(0) scale(1)"}],{duration:360,easing:"ease-out"});
    }
    input.value="";log.scrollTop=log.scrollHeight;input.focus({preventScroll:true});
  }
  form.addEventListener("submit",e=>{e.preventDefault();submit(input.value);});
  function show(open){
    if(open)setNear(false);
    panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close Ask Ranbir portfolio guide":"Open Ask Ranbir portfolio guide");
    if(open)input.focus({preventScroll:true});else toggle.focus({preventScroll:true});
  }
  // Pointer proximity is a temporary visual state only. Never persist or transmit it.
  let near=false;
  function setNear(next){
    if(next===near)return;
    near=next;toggle.setAttribute("data-near",String(near));
  }
  toggle.setAttribute("data-near","false");
  document.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse"||!panel.hidden){setNear(false);return;}
    const r=toggle.getBoundingClientRect(),margin=72;
    setNear(e.clientX>=r.left-margin&&e.clientX<=r.right+margin&&e.clientY>=r.top-margin&&e.clientY<=r.bottom+margin);
  },{passive:true});
  document.addEventListener("pointerleave",()=>setNear(false),{passive:true});
    toggle.addEventListener("click",()=>show(panel.hidden));close.addEventListener("click",()=>show(false));root.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.preventDefault();show(false);}});
})();
