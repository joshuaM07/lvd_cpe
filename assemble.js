export function assemble(html, booth, views) {
  return html.replace('var ci={};function Sc',()=>booth+'\nvar ci={};function Sc')
    .replace(/o_\.forEach\(\(\[i,e,t\],n\)=>.*?var _o=/,'var _o=')
    .replace('Mc(i*(1.61','if(i>0||e<1||e>9||t<7)Mc(i*(1.61')
    .replace('parent.paintRoom();})();',()=>views+'\nparent.paintRoom();})();')
}
