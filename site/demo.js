'use strict';
// Only fixed strings are displayed. No target code, imports, evaluation or scanning.
const cases = {
  shell: {title:'Een kandidaat vraagt om verificatie',text:'Een parameter komt terecht in een opdracht met shell=True. Beide eenvoudige detectors markeren dit patroon. Toestemming, invoercontrole en bereikbaarheid moeten apart worden onderzocht.',code:'import subprocess\n\ndef tool(command):\n    subprocess.run(command, shell=True)'},
  shadow: {title:'Waarom is dit een foutpositief?',text:'Een lokale functie overschrijft de import. De code start hier geen subprocess.',code:'def invoke(args, shell):\n    return args\n\ninvoke(command, shell=True)'},
  safe: {title:'Geen match is geen veiligheidsgarantie',text:'Deze argumentlijst gebruikt shell=False en matcht de getoonde shell-regel niet. Dit voorbeeld bewijst niet dat alle andere beveiligingsrisico’s zijn onderzocht.',code:'import subprocess\n\nsubprocess.run(["echo", command], shell=False)'}
};
const order=Object.keys(cases);let selected='shadow';
function showCase(key){
  if(!Object.hasOwn(cases,key))return;
  selected=key;const item=cases[key];
  document.querySelector('#analysis-title').textContent=item.title;
  document.querySelector('#explanation').textContent=item.text;
  document.querySelector('#source').textContent=item.code;
  document.querySelectorAll('button[data-case]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.case===key)));
  document.querySelectorAll('tr[data-case]').forEach(row=>row.classList.toggle('selected',row.dataset.case===key));
}
document.querySelectorAll('button[data-case]').forEach(button=>button.addEventListener('click',()=>showCase(button.dataset.case)));
document.querySelector('#next-case')?.addEventListener('click',()=>showCase(order[(order.indexOf(selected)+1)%order.length]));

document.querySelectorAll('button[data-case], #next-case').forEach(button=>button.disabled=false);

document.querySelectorAll('.table-wrap').forEach(region=>region.addEventListener('keydown',event=>{
 if(event.target!==region||region.scrollWidth<=region.clientWidth||!['ArrowLeft','ArrowRight'].includes(event.key))return;
 event.preventDefault();region.scrollBy({left:event.key==='ArrowRight'?64:-64});
}));
