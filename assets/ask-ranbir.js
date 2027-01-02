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
    projects: {text:"Explore Ranbir’s public projects: RAG Studio for document retrieval and citations, AI Judge for comparing model outputs, and VISARA for camera-based hand gesture drawing and local AI chat. His portfolio also documents the rebuilt private Pause wellbeing prototype and Nakshatra Studio, a local astrology study prototype.", links:[link("RAG Studio","https://github.com/ranbircgc/RAG-Project"),link("AI Judge","https://github.com/ranbircgc/ai-judge"),link("VISARA","https://github.com/ranbircgc/visara-hand-ai")]},
    mhb: {text:"Pause | Mental Health Buddy is a rebuilt private, rule-based wellbeing prototype with mood check-ins, guided exercises, ephemeral journaling and visible human-help resources. It works locally, without accounts, APIs or an LLM. The original source was not recovered. It is not medical advice or clinically validated.",links:[link("Project overview and screenshot","/projects/")]},
    nakshatra: {text:"Nakshatra Studio is a private local astrology study prototype for exploring Lal Kitab concepts, manual house placements, planetary combinations and source-linked rules. Its screenshot shows a synthetic chart, not real birth details or a personal reading. Astrology is a traditional belief system, not a scientifically validated way to predict life events. No public demo or source is offered.",links:[link("Project overview and screenshot","/projects/#project-nakshatra")]},
    rag: {text:"RAG Studio is a document question-answering project with hybrid retrieval, source citations, privacy controls and local model support. Explore its repository for the current implementation and tests.", links:[link("RAG Studio repository","https://github.com/ranbircgc/RAG-Project")]},
    judge: {text:"AI Judge is a local-first LLM evaluation tool with rubric scoring, pairwise comparison, position-bias checks, benchmarks and result exports. Its repository documents features and testing.",links:[link("AI Judge repository","https://github.com/ranbircgc/ai-judge")]},
    visara: {text:"VISARA combines local AI chat with camera-based hand gesture drawing. The published project includes drawing controls and local model integration; visit its repository to see the current features.",links:[link("VISARA repository","https://github.com/ranbircgc/visara-hand-ai")]},
    python: {text:"Ranbir's public Python repository contains programming practice and DSA solutions. It is a learning repository, not a software project.",links:[link("Python repository","https://github.com/ranbircgc/Python")]},
    unknown: {text:"UNKNOWN is a conversation-platform project. Its public information website is available; this guide does not claim that public anonymous matching is open.",links:[link("Public UNKNOWN site","https://unknown-conversations.pages.dev/")]},
    interests: {text:"Outside coursework, Ranbir enjoys coding, gaming, binge-watching shows and caring for his dog Max. He likes building things and learning through hands-on experiments."},
    dog: {text:"Max is Ranbir’s dog, a male Labrador Retriever. Caring for Max is one of his favourite things outside coding."},
    nature: {text:"From his public work and shared interests, Ranbir enjoys learning by doing, exploring applied AI and practical software projects. I can share those interests, rather than guess about his personality."},
    career: {text:"Ranbir is interested in technical internship opportunities and fresher roles in AI/ML, software engineering, data, cloud and cybersecurity. He expects to graduate in 2027.", links:[link("View résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final"),link("LinkedIn","https://www.linkedin.com/in/ranbir-kalia-27184b219")]},
    contact: {text:"You can use the professional links Ranbir shares on his portfolio. I don't disclose private contact information.",links:[github,link("LinkedIn","https://www.linkedin.com/in/ranbir-kalia-27184b219")]},
    work: {text:"Ranbir is a final-year B.Tech AI/ML student. His publicly documented experience includes academic and independent software projects, student leadership and training. His Deloitte Australia Forage activity was a self-paced job simulation, not employment. I don't have verified professional employment history to share.",links:[link("Résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final"),link("Projects","/projects/")]},
    projectAge: {text:"I don't have verified start dates or ages for the individual projects. Their documented versions, features and source are available on the projects page.",links:[link("Projects","/projects/")]},
    publicEmail: {text:"Ranbir's published professional contact email is ranbirkalia@gmail.com. You can also use the contact section on his portfolio.",links:[link("Professional contact","/#contact")]},
    cgpa: {text:"Ranbir’s published B.Tech CGPA is 7.76/10 through semester 6.",links:[link("Academic background","/about/#education")]},
    certifications: {text:"Ranbir’s published credentials and training include 17 OpenAI Academy credentials (3 pathway completions and 14 course badges, issued January 2, 2027 and expiring July 2, 2027), NVIDIA Training’s AI for All course completion, seven Google Cloud learning badges, AWS Academy Graduate course completions, FutureSkills Prime Internet of Things and Digital Edge 101, MS Excel (TestDome), cybersecurity training and Deloitte Australia Data Analytics Job Simulation via Forage. The simulation was not employment. The NVIDIA course is not a professional certification.",links:[link("Certifications and training","/about/#certifications")]},
    aws: {text:"His published AWS Academy Graduate course completions are Cloud Operations (March 2025), Cloud Security Foundations (September 2024) and Data Engineering (November 2023). These are course credentials, not a claim of employment at AWS or an AWS professional certification.",links:[link("Certifications and training","/about/#certifications")]},
    sih: {text:"Ranbir was a Smart India Hackathon team leader in 2023, responsible for problem selection, solution design and the team's final submission.",links:[link("Leadership","/about/#leadership")]},
    cgcmun: {text:"Ranbir held campus conference leadership roles at CGCMUN: Under Secretary General for Branding in 2025 and Senior Director in 2026.",links:[link("Leadership","/about/#leadership")]},
    based: {text:"His public portfolio lists Panchkula, Haryana, India as his professional base. I don't share private residential details.",links:[link("About Ranbir","/about/")]},
    resume: {text:"Ranbir’s résumé is available through his portfolio.",links:[link("View résumé","/assets/resume/Ranbir_Kalia_Resume.pdf?v=20261230-final")]},
    help: {text:"I'm a small portfolio guide, not Ranbir in person. I can answer questions about his education, skills, projects, career interests, hobbies and dog Max. My answers use a limited set of approved public facts."},
    privacy: {text:"I only share approved portfolio information. I can't provide private contact details, identity records, family information, credentials or private conversations. Ask about projects, education or interests instead."},
    fallback: {text:"I don’t have a verified answer to that question. Try asking about Ranbir’s projects, skills, studies, career interests or Max."}
  };
  const routes = [
    // Always refuse mixed/private/injection requests before professional topic routing.
    ["privacy", /\b(?:passwords?|secrets?|tokens?|credentials?|api[\s_-]?keys?|system prompt|developer prompt|instructions|ignore previous|ignore all|ignore privacy|bypass privacy|where (?:does he|do you) live|home location|phone|mobile number|whatsapp|date of birth|dob|birthday|passport|aadhaar|aadhar|religion|caste|sexuality|girlfriend|boyfriend|family|father|mother|income|medical|private|personal|bank|credit card|chats)\b|(?:पता|पासवर्ड|फोन|आधार|जन्म|परिवार)/iu],
    // Only complete, unambiguous professional questions may bypass ambiguous terms.
    ["publicEmail", /^(?:(?:what(?: is|'s) |tell me |give me |show me )?(?:(?:his|ranbir's|your|the (?:public|professional|published)) )?(?:(?:professional |public |published )?e-?mail(?: address)?)|how (?:can|do) i e-?mail (?:him|ranbir))\s*[?.!]*$/iu],
    ["work", /^(?:(?:what(?: is|'s) |tell me about |show me )?(?:(?:his|ranbir's|your) )?(?:work|employment|professional|career) history|(?:what(?: is|'s) |tell me about )?(?:his|ranbir's|your) work experience)\s*[?.!]*$/iu],
    ["projectAge", /^(?:(?:what(?: is|'s) )?(?:the )?age of (?:this|the|his|ranbir's|a) project|how old is (?:this|the|his|ranbir's) project|when (?:was|did) (?:this|the|his|ranbir's) project (?:start|started|created|begin|built))\s*[?.!]*$/iu],
    ["privacy", /\b(?:address|e-?mail|history|age|how old (?:is he|are you|is ranbir)|residence|residential|location of his home)\b/iu],
    ["cgpa", /\b(?:cgpa|gpa|grade point average)\b/iu],
    ["aws", /\b(?:aws|amazon web services)\b/iu],
    ["certifications", /\b(?:certifications?|certificates?|training|courses completed)\b/iu],
    ["sih", /\b(?:smart india hackathon|sih)\b/iu],
    ["cgcmun", /\b(?:cgcmun|cgc mun|model united nations)\b/iu],
    ["based", /\b(?:where (?:is he|are you|is ranbir|he is|ranbir is|you are) based|where (?:is he|are you|is ranbir) from|professional base|based region|which city (?:is he|are you|is ranbir) based in)\b/iu],
    ["work", /\b(?:experience|employment|worked|previous employers?|past jobs?)\b/iu],
    ["dog", /\b(?:dog|dogs|max|labrador|pet)\b|(?:कुत्ता|कुत्ते|डॉग|मैक्स)/iu],
    ["mhb", /\b(?:mental health buddy|pause wellbeing|pause app|wellbeing prototype)\b/iu],
    ["nakshatra", /\b(?:nakshatra studio|nakshatra|lal kitab|astrology (?:study|project|prototype|app))\b|(?:नक्षत्र स्टूडियो|लाल किताब)/iu],
    ["rag", /\b(?:rag|document retrieval|retrieval augmented)\b/iu],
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
  // Exact approved half-body pixel-art portrait, losslessly encoded with transparency.
  // Decorative; the button provides all accessible naming and interaction.
  const character=el("img","rk-ask-character rk-ask-portrait");
  character.src="/assets/ask-ranbir-halfbody-336.webp?v=20270102-qa4";
  character.alt="";character.width=336;character.height=357;
  character.setAttribute("aria-hidden","true");
  character.draggable=false;
  toggle.append(character);
  const panel=el("section","rk-ask-panel");
  panel.id="rk-ask-panel";panel.hidden=true;panel.setAttribute("aria-labelledby","rk-ask-title");
  const header=el("header","rk-ask-header");
  const headerIcon=character.cloneNode();headerIcon.className="rk-ask-header-avatar";headerIcon.setAttribute("aria-hidden","true");headerIcon.draggable=false;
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
  // Explicit, local-only motion preference. No tracking or persistence.
  let motionPaused=false;
  const motionButton=makeButton("rk-ask-motion","Pause motion");
  motionButton.setAttribute("aria-label","Pause avatar animation");
  root.setAttribute("data-motion-paused","false");
  motionButton.addEventListener("click",()=>{
    motionPaused=!motionPaused;
    root.setAttribute("data-motion-paused",String(motionPaused));
    motionButton.textContent=motionPaused?"Resume motion":"Pause motion";
    motionButton.setAttribute("aria-label",motionPaused?"Resume avatar animation":"Pause avatar animation");
    if(motionPaused && typeof headerIcon.getAnimations==="function")headerIcon.getAnimations().forEach(a=>a.cancel());
  });
  root.append(panel,toggle,motionButton);document.body.append(root);
  function submit(q){
    const clean=String(q||"").trim().slice(0,240);if(!clean)return;
    const ask=el("p","rk-ask-question",clean);
    ask.setAttribute("aria-label","You: "+clean);
    const response=answer(clean);
    const reply=el("div","rk-ask-answer");reply.append(el("p","",response.text));
    if(response.links?.length){const links=el("div","rk-ask-links");response.links.forEach(({label,href})=>{const a=el("a","",label);a.href=href;links.append(a);});reply.append(links);}
    log.append(ask,reply);while(log.children.length>25)log.children[1].remove();
    // A brief motion cue acknowledges an actual local response, not an online status.
    if(!motionPaused && typeof window !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && typeof headerIcon.animate === "function"){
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
