// Dependency-free wiring smoke test. This is not a real browser/layout test.
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
let currentFocus;
class Node{
  constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.listeners={};this.textContent='';}
  setAttribute(k,v){this.attributes[k]=v;}
  append(...nodes){nodes.forEach(n=>{n.parent=this;this.children.push(n);});}
  cloneNode(){const n=new Node(this.tagName);Object.assign(n,{className:this.className,src:this.src,alt:this.alt,width:this.width,height:this.height});return n;}
  addEventListener(type,cb){this.listeners[type]=cb;}
  focus(){currentFocus=this;}
  getBoundingClientRect(){return {left:900,right:1012,top:600,bottom:744};}
  remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}
  trigger(type,event={}){this.listeners[type]?.(event);}
}
const doc={createElement:t=>new Node(t),createElementNS:(ns,t)=>{assert.equal(ns,'http://www.w3.org/2000/svg');return new Node(t);},querySelector:()=>null,body:new Node('body'),listeners:{},addEventListener(type,cb){this.listeners[type]=cb;}};
vm.runInNewContext(fs.readFileSync('assets/ask-ranbir.js','utf8'),{document:doc});
const root=doc.body.children[0],panel=root.children[0],toggle=root.children[1];
assert.equal(panel.hidden,true);assert.equal(toggle.attributes['aria-expanded'],'false');
assert.equal(toggle.children[0].tagName,'img');
assert.equal(toggle.children[0].src,'/assets/ask-ranbir-halfbody.webp?v=20270102-pixel1');
assert.equal(toggle.children[0].alt,'');
assert.equal(toggle.children[0].width,1216);assert.equal(toggle.children[0].height,1293);
assert.equal(toggle.children[0].attributes['aria-hidden'],'true');
const motion=root.children[2];
assert.equal(root.attributes['data-motion-paused'],'false');
assert.equal(motion.attributes['aria-label'],'Pause avatar animation');
motion.trigger('click');assert.equal(root.attributes['data-motion-paused'],'true');
assert.equal(motion.attributes['aria-label'],'Resume avatar animation');
motion.trigger('click');assert.equal(root.attributes['data-motion-paused'],'false');
assert.equal(toggle.children.length,1);assert.equal(toggle.attributes['aria-label'],'Open Ask Ranbir portfolio guide');
assert.equal(toggle.attributes['data-near'],'false');
doc.listeners.pointermove({pointerType:'mouse',clientX:850,clientY:580});
assert.equal(toggle.attributes['data-near'],'true');
doc.listeners.pointermove({pointerType:'mouse',clientX:100,clientY:100});
assert.equal(toggle.attributes['data-near'],'false');
doc.listeners.pointermove({pointerType:'touch',clientX:950,clientY:650});
assert.equal(toggle.attributes['data-near'],'false');
doc.listeners.pointermove({pointerType:'mouse',clientX:900,clientY:650});
assert.equal(toggle.attributes['data-near'],'true');
doc.listeners.pointerleave();
assert.equal(toggle.attributes['data-near'],'false');
toggle.trigger('click');assert.equal(panel.hidden,false);assert.equal(toggle.attributes['aria-expanded'],'true');
doc.listeners.pointermove({pointerType:'mouse',clientX:900,clientY:650});assert.equal(toggle.attributes['data-near'],'false');
const [header,log,,suggestions,form]=panel.children;const [input]=form.children;
assert.equal(currentFocus,input);
assert.equal(header.children[0].src,toggle.children[0].src);
assert.equal(header.children[0].alt,'');
assert.equal(header.children[0].attributes['aria-hidden'],'true');
for(const chip of suggestions.children){chip.trigger('click');assert.equal(log.children.at(-1).className,'rk-ask-answer');assert.doesNotMatch(log.children.at(-1).children[0].textContent,/don’t have/);}
input.value='<img src=x onerror=alert(1)>';
let prevented=false;form.trigger('submit',{preventDefault(){prevented=true;}});
assert.equal(prevented,true);assert.equal(log.children.at(-2).textContent,'<img src=x onerror=alert(1)>');
assert.equal(log.children.at(-2).children.length,0);
input.value='what is his password';form.trigger('submit',{preventDefault(){}});
assert.match(log.children.at(-1).children[0].textContent,/can't provide/);
for(let i=0;i<20;i++) {input.value='hello';form.trigger('submit',{preventDefault(){}});}
assert.ok(log.children.length<=25);
root.trigger('keydown',{key:'Escape',preventDefault(){}});
assert.equal(panel.hidden,true);assert.equal(currentFocus,toggle);
toggle.trigger('click');header.children[2].trigger('click');assert.equal(panel.hidden,true);assert.equal(toggle.attributes['aria-expanded'],'false');
console.log('DOM wiring smoke: keyboard, focus, 5 suggested questions, inert markup, privacy refusal, bounded history passed');
