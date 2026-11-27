/* Anamnese e termo — Depilação a laser
   Conteúdo único usado pela página da cliente (termo.html) e pelo sistema (PDF e conferência).
   Partes: 1 = profissional (no sistema) · 2 = anamnese da cliente · 3 = termos e consentimento (cliente). */
(function(){
const SKINS=[
 {v:"baixo",t:"Grupo baixo – pele clara",g:"geralmente fototipos I e II, ou I a III",d:"Queima com facilidade e bronzeia pouco ou nada.",c:"#f3d6c1"},
 {v:"intermediario",t:"Grupo intermediário – pele morena clara a moderada",g:"geralmente fototipos III e IV",d:"Queima moderadamente ou pouco e bronzeia com mais facilidade.",c:"#c4946b"},
 {v:"alto",t:"Grupo alto – pele morena escura a negra",g:"geralmente fototipos V e VI",d:"Queima muito raramente ou nunca e bronzeia intensamente.",c:"#5a3925"}];
const INTRO="A resposta ao laser depende do equipamento, comprimento de onda, parâmetros, fototipo, cor e espessura dos pelos, região e condições individuais. A profissional deve registrar o aparelho utilizado, parâmetros aplicados e avaliação da pele em cada sessão.";
const SEC=[
 {t:"1. Cuidados antes do procedimento (pré)",n:"Leia cada orientação e tire suas dúvidas com a profissional antes de assinar.",ol:true,i:[
  "Informar previamente doenças, alterações de pele, tendência a manchas ou cicatrizes, histórico de queimaduras, herpes na área, gravidez/amamentação, medicamentos e produtos tópicos em uso. Não interromper medicamentos prescritos sem orientação do profissional de saúde.",
  "Evitar bronzeamento artificial e exposição solar intensa na área antes da sessão. Comunicar exposição solar recente, bronzeado ou queimadura; a sessão poderá precisar ser adiada.",
  "Não aplicar autobronzeador na área. Seguir a orientação do serviço sobre depilação com lâmina antes da sessão; não arrancar os pelos pela raiz com cera, pinça ou métodos semelhantes no intervalo definido pela profissional.",
  "Comparecer com a pele limpa, sem cremes, óleos, desodorantes ou maquiagem na área, conforme orientação. Informar tatuagens, pintas, manchas, feridas e áreas com alteração de sensibilidade.",
  "Usar proteção ocular apropriada durante toda a aplicação. Não olhar diretamente para a emissão do laser."]},
 {t:"2. Riscos e reações possíveis",n:"As reações variam conforme a pessoa, a técnica e os produtos/equipamentos utilizados. As reações abaixo não significam que necessariamente ocorrerão.",ol:false,i:[
  "Desconforto, sensação de calor ou ardor, vermelhidão e edema ao redor dos folículos podem ocorrer temporariamente após a aplicação.",
  "Ressecamento, coceira ou sensibilidade temporária da pele.",
  "Alterações de pigmentação (escurecimento ou clareamento), formação de bolhas, crostas, queimaduras e cicatrizes podem ocorrer, especialmente com exposição solar, parâmetros inadequados ou fatores individuais.",
  "Lesão ocular pode ocorrer se a proteção ocular adequada não for utilizada.",
  "Resultados variam; pode ser necessário um conjunto de sessões e manutenção. Não há garantia de remoção total ou permanente dos pelos."]},
 {t:"3. Cuidados depois do procedimento (pós)",n:"",ol:true,i:[
  "Resfriar suavemente a área se indicado pela profissional; não aplicar gelo diretamente na pele. Usar apenas produtos calmantes/hidratantes recomendados.",
  "Evitar banho muito quente, sauna, piscina, exercício intenso e atrito na área pelo período indicado, especialmente enquanto houver vermelhidão ou sensibilidade.",
  "Proteger rigorosamente a região do sol; usar roupa e protetor solar adequado quando a área estiver exposta. Não se bronzear entre as sessões.",
  "Não coçar, esfregar, esfoliar ou arrancar os pelos pela raiz. Seguir a orientação sobre lâmina e intervalo entre sessões.",
  "Comunicar à profissional qualquer reação incomum e não realizar nova sessão até a pele estar recuperada e reavaliada."]},
 {t:"4. Quando procurar avaliação",n:"",ol:false,p:"Bolhas, dor intensa, ferida, crosta extensa, alteração importante de cor, secreção, vermelhidão progressiva ou qualquer alteração visual exigem avaliação de saúde. Sintomas oculares após exposição exigem atendimento imediato.",i:[]}];
const DECL_T="Declaro que informei corretamente meu histórico, fui orientado(a) sobre funcionamento, limitações, cuidados e riscos do laser, recebi proteção ocular e pude esclarecer dúvidas. Estou ciente de que a resposta varia e que podem ocorrer reações mesmo com cuidados adequados. Autorizo a sessão somente após avaliação da área e registro dos parâmetros. Esta declaração não exclui os deveres legais da profissional nem meus direitos como consumidora.";
const Q2=["Possui alguma doença ou condição de saúde diagnosticada?","Possui diabetes ou alteração de glicemia?","Possui pressão alta, pressão baixa ou problema cardíaco?","Possui doença autoimune ou imunidade comprometida?","Possui distúrbio de coagulação ou utiliza anticoagulantes?","Possui anemia ou outra condição sanguínea relevante?","Possui epilepsia ou histórico de convulsões?","Possui doença dermatológica (dermatite, psoríase, rosácea, vitiligo ou outra)?","Possui alergias? (medicamentos, cosméticos, látex, alimentos ou outras)","Apresenta tendência à formação de queloides ou cicatrização difícil?","Tem histórico de herpes, infecções recorrentes ou feridas na região a tratar?","Está grávida, suspeita de gravidez ou está amamentando?","Está realizando tratamento médico ou dermatológico atualmente?","Realizou cirurgia, peeling, laser, aplicação ou outro procedimento recentemente?","Teve reação, queimadura, mancha ou complicação em procedimento estético anterior?","Possui tatuagem, micropigmentação, manchas ou lesões na região que será tratada?"];
const Q3=[["Faz uso contínuo de medicamentos?","Quais medicamentos, doses e horários?"],["Utiliza ácidos, retinoides, clareadores, corticoides ou produtos dermatológicos?","Quais produtos e em qual região?"],["Utiliza suplementos ou produtos naturais?","Quais?"]];
const Q4=["Fuma?","Consome bebidas alcoólicas?","Teve exposição solar intensa ou bronzeamento recente?","Possui sensibilidade aumentada ou alteração de sensibilidade na pele?"];
const ALL=[...Q2.map((t,i)=>({id:"a"+i,sec:2,n:i+1,t,ph:"Explique"})),...Q3.map((x,i)=>({id:"b"+i,sec:3,t:x[0],ph:x[1]})),...Q4.map((t,i)=>({id:"c"+i,sec:4,t,ph:"Se quiser, detalhe"}))];
const DECL_A="Declaro que respondi às perguntas de forma verdadeira e completa e que informei as condições de saúde, alergias, medicamentos, tratamentos e demais informações de que tenho conhecimento. Comprometo-me a comunicar à profissional qualquer alteração relevante antes de cada atendimento. Declaro que pude esclarecer minhas dúvidas e compreendo que a avaliação poderá indicar a necessidade de adaptar, adiar ou não realizar o procedimento.";

const clean=t=>String(t||"").replace(/²/g,"2").replace(/³/g,"3").replace(/[–—]/g,"-").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[^\x00-\xFF\n-]/g,"");
const fmtDate=v=>{if(!v)return "";const [y,m,d]=String(v).substring(0,10).split("-");return `${d}/${m}/${y}`};
const fmtDH=v=>{if(!v)return "";const d=new Date(v);return d.toLocaleDateString("pt-BR")+" "+d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})};
const declMenor=p2=>`Cliente menor de idade: eu, ${clean(p2.rnome)||"________"}, CPF ${p2.rcpf||"________"}, na qualidade de ${clean(p2.rpar).toLowerCase()||"responsável"} e responsável legal por ${clean(p2.nome)||"________"}, respondi à ficha de anamnese, li e recebi todas as orientações deste termo, autorizo a realização do procedimento e assumo as declarações acima em nome da menor.`;
// Perguntas respondidas com "Sim" (para a profissional conferir rápido)
const alertas=p2=>ALL.filter(q=>(p2.resp||{})[q.id]==="S").map(q=>({t:q.t,ex:(p2.ex||{})[q.id]||""}));

/* Gera o PDF (ficha + termo) com as duas assinaturas eletrônicas.
   t = registro do banco: {parte1, parte2, parte3, cliente_assinatura, cliente_assinou_em, cliente_ip, prof_nome, prof_assinatura, prof_assinou_em, token} */
function buildPDF(t){
  const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:"pt",format:"a4"});
  const p1=t.parte1||{},p2=t.parte2||{};const ans=id=>(p2.resp||{})[id]||"";const ex=id=>clean((p2.ex||{})[id]||"");const V=v=>clean(String(v||"").trim());
  const W=595.28,H=841.89,M=46,CW=W-2*M,ACC=[138,101,0],YEL=[255,204,26],GR=[100,100,100];let y=M,pg=1,ftxt="Ficha de anamnese";
  const foot=()=>{doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...GR);doc.text(ftxt+" – "+V(p2.nome),M,H-26);doc.text("Página "+pg,W-M,H-26,{align:"right"});doc.setTextColor(0)};
  const newPage=()=>{foot();doc.addPage();pg++;y=M};
  const need=h=>{if(y+h>H-46)newPage()};
  const para=(tx,{size=9,bold=false,color=[0,0,0],after=4}={})=>{doc.setFont("helvetica",bold?"bold":"normal");doc.setFontSize(size);const ls=doc.splitTextToSize(clean(tx),CW),lh=size*1.35;need(ls.length*lh);doc.setFont("helvetica",bold?"bold":"normal");doc.setFontSize(size);doc.setTextColor(...color);ls.forEach(l=>{y+=lh;doc.text(l,M,y-2)});y+=after;doc.setTextColor(0)};
  const item=(lab,tx)=>{doc.setFontSize(9);const ls=doc.splitTextToSize(clean(tx),CW-16),lh=9*1.35;need(ls.length*lh);doc.setFontSize(9);doc.setFont("helvetica","bold");doc.setTextColor(...ACC);doc.text(lab,M,y+lh-2);doc.setTextColor(0);doc.setFont("helvetica","normal");ls.forEach(l=>{y+=lh;doc.text(l,M+16,y-2)});y+=3};
  const head=tx=>{need(40);y+=6;doc.setFillColor(...YEL);doc.rect(M,y,CW,17,"F");doc.setTextColor(43,37,8);doc.setFont("helvetica","bold");doc.setFontSize(9.5);doc.text(clean(tx).toUpperCase(),M+6,y+12);doc.setTextColor(0);y+=22};
  const kv=(lab,val,x,w)=>{doc.setFont("helvetica","bold");doc.setFontSize(7.2);doc.setTextColor(...GR);doc.text(lab,x,y);doc.setTextColor(0);doc.setFont("helvetica","normal");doc.setFontSize(9.5);doc.text(doc.splitTextToSize(clean(val)||"—",w)[0],x,y+12);doc.setDrawColor(205);doc.line(x,y+15,x+w,y+15)};
  const lbl=(tx,v)=>{need(30);doc.setFont("helvetica","bold");doc.setFontSize(7.2);doc.setTextColor(...GR);doc.text(tx,M,y+10);doc.setTextColor(0);y+=10;para(v||"—",{size:9.2,after:4})};
  const box=(x,yy,on)=>{doc.setDrawColor(120);doc.rect(x,yy,8,8);if(on){doc.setDrawColor(0);doc.setLineWidth(1.2);doc.line(x+1.5,yy+4.5,x+3.5,yy+6.8);doc.line(x+3.5,yy+6.8,x+7,yy+1.5);doc.setLineWidth(.5)}};
  const title=(a,b)=>{doc.setTextColor(43,37,8);doc.setFont("helvetica","bold");doc.setFontSize(15);doc.text(a,W/2,y+10,{align:"center"});doc.setFontSize(11.5);doc.text(b,W/2,y+27,{align:"center"});doc.setDrawColor(...YEL);doc.setLineWidth(2);doc.line(M,y+36,W-M,y+36);doc.setLineWidth(.5);doc.setTextColor(0);y+=42};
  const qrow=q=>{const a=ans(q.id),e=ex(q.id),qw=CW-96;doc.setFont("helvetica","normal");doc.setFontSize(8.8);
    const ls=doc.splitTextToSize((q.n?q.n+". ":"")+clean(q.t),qw);const exl=e?doc.splitTextToSize("Obs.: "+e,qw-8):[];
    const h=ls.length*11.5+exl.length*11+8;need(h);doc.setFont("helvetica","normal");doc.setFontSize(8.8);ls.forEach((l,k)=>doc.text(l,M+2,y+11+k*11.5));
    const by=y+4;box(W-M-90,by,a==="S");doc.text("Sim",W-M-78,by+7.5);box(W-M-44,by,a==="N");doc.text("Não",W-M-32,by+7.5);
    const yy=y+ls.length*11.5+2;if(exl.length){doc.setFont("helvetica","bold");doc.setFontSize(8.5);doc.setTextColor(...ACC);exl.forEach((l,k)=>doc.text(l,M+10,yy+9+k*11));doc.setTextColor(0)}
    y+=h;doc.setDrawColor(230);doc.line(M,y-2,W-M,y-2)};
  const menor=!!p2.menor;
  const minorBox=()=>{if(!menor)return;y+=4;doc.setFillColor(255,243,196);doc.rect(M,y-4,CW,48,"F");y+=8;doc.setFont("helvetica","bold");doc.setFontSize(8.5);doc.text("CLIENTE MENOR DE IDADE",M+6,y);y+=12;
    kv("RESPONSÁVEL LEGAL",V(p2.rnome),M+6,CW/2-14);kv("CPF DO RESPONSÁVEL",p2.rcpf,M+CW/2+8,120);kv("PARENTESCO",V(p2.rpar),M+CW/2+140,CW/2-146);y+=30};

  // ===== FICHA DE ANAMNESE =====
  title("FICHA DE ANAMNESE GERAL","PROCEDIMENTOS ESTÉTICOS");
  head("1. Identificação da cliente");y+=4;
  kv("NOME COMPLETO",V(p2.nome),M,CW);y+=27;
  kv("DATA DE NASCIMENTO",fmtDate(p2.nasc),M,120);kv("CPF",p2.cpf,M+135,130);kv("TELEFONE / WHATSAPP",p2.tel,M+280,CW-280);y+=27;
  kv("ENDEREÇO",V(p2.end),M,CW);y+=27;
  kv("CONTATO DE EMERGÊNCIA",V(p2.emerg),M,CW-140);kv("DATA DO PREENCHIMENTO",fmtDate(p2.data),M+CW-125,125);y+=24;minorBox();
  head("2. Histórico de saúde");ALL.filter(q=>q.sec===2).forEach(qrow);
  head("3. Medicamentos e produtos em uso");ALL.filter(q=>q.sec===3).forEach(qrow);
  head("4. Hábitos e informações complementares");ALL.filter(q=>q.sec===4).forEach(qrow);
  lbl("OUTRAS INFORMAÇÕES QUE CONSIDERA IMPORTANTES",V(p2.outras));
  head("5. Observações da profissional e avaliação");y+=4;
  kv("PROCEDIMENTO PRETENDIDO",V(p1.proc),M,CW/2-8);kv("ÁREA / REGIÃO",V(p1.area),M+CW/2+8,CW/2-8);y+=20;
  lbl("CONDIÇÃO DA PELE / REGIÃO AVALIADA",V(p1.pele));lbl("ALERGIAS OU FATORES DE ATENÇÃO IDENTIFICADOS",V(p1.aten));lbl("NECESSIDADE DE ADIAMENTO, ADAPTAÇÃO OU ENCAMINHAMENTO",V(p1.adia));
  head("6. Declaração da cliente");para(DECL_A);
  need(18);box(M,y+3,true);doc.setFont("helvetica","bold");doc.setFontSize(9.2);doc.text((menor?"O(A) responsável legal declarou":"A cliente declarou")+" que as informações acima são verdadeiras.",M+14,y+10);y+=18;

  // ===== TERMO =====
  newPage();ftxt="Termo de consentimento – Depilação a laser";
  title("TERMO DE ORIENTAÇÕES E CONSENTIMENTO","DEPILAÇÃO A LASER");
  para(INTRO,{size:8.6,color:GR});
  head("Identificação e registro do atendimento");y+=4;
  kv("CLIENTE",V(p2.nome),M,CW-140);kv("CPF",p2.cpf,M+CW-125,125);y+=27;
  kv("PROFISSIONAL",V(t.prof_nome||p1.prof),M,CW/2-8);kv("ÁREA / REGIÃO TRATADA",V(p1.area),M+CW/2+8,CW/2-8);y+=22;minorBox();
  head("Tipo de pele (fototipo) informado pela cliente");
  const sel=p2.skin;
  SKINS.forEach(s=>{need(34);const on=s.v===sel,bh=30;
    if(on){doc.setFillColor(255,243,196);doc.setDrawColor(...YEL)}else{doc.setFillColor(255,255,255);doc.setDrawColor(210)}
    doc.roundedRect(M,y,CW,bh,4,4,"FD");doc.setDrawColor(...ACC);doc.setFillColor(255,255,255);doc.circle(M+14,y+bh/2,6,"FD");if(on){doc.setFillColor(...ACC);doc.circle(M+14,y+bh/2,3.3,"F")}
    const rgb=s.c.match(/\w\w/g).map(h=>parseInt(h,16));doc.setFillColor(...rgb);doc.setDrawColor(150);doc.circle(M+36,y+bh/2,8,"FD");
    doc.setFont("helvetica","bold");doc.setFontSize(8.8);doc.setTextColor(on?0:110);doc.text(clean(`${s.t} (${s.g})`),M+52,y+12);
    doc.setFont("helvetica","normal");doc.setFontSize(8.4);doc.text(clean(s.d)+(on?"   (opção marcada)":""),M+52,y+24);doc.setTextColor(0);y+=bh+4});
  SEC.forEach(s=>{head(s.t);if(s.n)para(s.n,{size:8.4,color:GR});if(s.p)para(s.p);s.i.forEach((tx,k)=>item(s.ol?(k+1)+".":"•",tx))});
  head("Registro da profissional");y+=4;
  kv("EQUIPAMENTO (MARCA/MODELO)",V(p1.equip),M,CW);y+=20;lbl("OBSERVAÇÃO",V(p1.obs));
  {const c1=30,c2=90,c3=CW-c1-c2;need(16+10*17+10);y+=4;doc.setFillColor(...YEL);doc.rect(M,y,CW,16,"F");doc.setFont("helvetica","bold");doc.setFontSize(8.5);doc.setTextColor(43,37,8);
   doc.text("Nº",M+c1/2,y+11,{align:"center"});doc.text("DATA",M+c1+6,y+11);doc.text("OBSERVAÇÃO",M+c1+c2+6,y+11);doc.setTextColor(0);y+=16;
   for(let i=0;i<10;i++){doc.setDrawColor(200);doc.rect(M,y,c1,17);doc.rect(M+c1,y,c2,17);doc.rect(M+c1+c2,y,c3,17);doc.setFont("helvetica","bold");doc.setFontSize(9);doc.text((i+1)+"ª",M+c1/2,y+12,{align:"center"});doc.setFont("helvetica","normal");doc.text("___/___/______",M+c1+6,y+12);y+=17}y+=6}
  head("Declaração de ciência e consentimento");para(DECL_T);if(menor)para(declMenor(p2),{bold:true});
  need(18);box(M,y+3,true);doc.setFont("helvetica","bold");doc.setFontSize(9.2);doc.text((menor?"O(A) responsável legal declarou":"A cliente declarou")+": li, entendi e concordo com este termo.",M+14,y+10);y+=20;

  // ===== ASSINATURAS ELETRÔNICAS =====
  need(170);para("Assinaturas eletrônicas feitas no sistema do salão (desenho da assinatura na tela), valendo para a ficha de anamnese e para o termo de consentimento deste documento. Código do documento: "+String(t.token||"").slice(0,12).toUpperCase(),{size:8.3,color:GR});
  const half=(CW-30)/2, sy=y+8;
  const img=(src,x)=>{if(!src)return;try{const pr=doc.getImageProperties(src),bw=half-20,bh=62,k=Math.min(bw/pr.width,bh/pr.height),w=pr.width*k,h=pr.height*k;doc.addImage(src,/^data:image\/jpe?g/i.test(src)?"JPEG":"PNG",x+10+(bw-w)/2,sy+(bh-h),w,h,undefined,"FAST")}catch(e){}};
  img(t.cliente_assinatura,M);img(t.prof_assinatura,M+half+30);
  y=sy+70;doc.setDrawColor(0);doc.line(M,y,M+half,y);doc.line(M+half+30,y,W-M,y);
  doc.setFont("helvetica","bold");doc.setFontSize(9);doc.text(menor?"Assinatura do(a) responsável legal":"Assinatura da cliente",M+half/2,y+12,{align:"center"});doc.text("Assinatura da profissional",M+half+30+half/2,y+12,{align:"center"});
  doc.setFont("helvetica","normal");doc.setFontSize(8.5);doc.text(clean(menor?V(p2.rnome)+" (resp. por "+V(p2.nome)+")":V(p2.nome)),M+half/2,y+24,{align:"center",maxWidth:half});doc.text(V(t.prof_nome||p1.prof),M+half+30+half/2,y+24,{align:"center"});
  doc.setFontSize(7.6);doc.setTextColor(...GR);
  doc.text(t.cliente_assinou_em?("Assinado em "+fmtDH(t.cliente_assinou_em)+(t.cliente_ip?" · IP "+t.cliente_ip:"")):"",M+half/2,y+35,{align:"center"});
  doc.text(t.prof_assinou_em?("Assinado em "+fmtDH(t.prof_assinou_em)):"",M+half+30+half/2,y+35,{align:"center"});
  doc.setTextColor(0);y+=48;doc.setFontSize(9);doc.text("Data do preenchimento: "+fmtDate(p2.data),M,y);
  foot();doc.setProperties({title:"Anamnese e termo – "+V(p2.nome)});
  return doc;
}
function nomeArquivo(t){const n=clean((t.parte2||{}).nome||"cliente").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w]+/g,"_").replace(/^_|_$/g,"");return `Anamnese_e_Termo_${n||"cliente"}_${fmtDate((t.parte2||{}).data).replace(/\//g,"-")}.pdf`}
function carregarJsPDF(){return window.jspdf?Promise.resolve():new Promise((ok,err)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";s.onload=ok;s.onerror=()=>err(new Error("Não consegui carregar o gerador de PDF"));document.head.appendChild(s)})}

/* Quadro de assinatura com o dedo ou o mouse.
   Guarda os TRAÇOS (não só a imagem da tela): no iPhone a tela "redimensiona" ao rolar a página e isso
   apagava o desenho; agora redesenha na hora e a imagem final é gerada a partir dos traços. */
function padAssinatura(canvas){
  const ctx=canvas.getContext("2d");let des=false,tracos=[],atual=null,larg=0,alt=0;
  const estilo=(c,esp)=>{c.lineWidth=esp;c.lineCap="round";c.lineJoin="round";c.strokeStyle="#111"};
  const desenhar=(c,w,h,esp)=>{estilo(c,esp);tracos.forEach(t=>{if(!t.length)return;c.beginPath();c.moveTo(t[0][0]*w,t[0][1]*h);if(t.length===1)c.lineTo(t[0][0]*w+.1,t[0][1]*h+.1);for(let k=1;k<t.length;k++)c.lineTo(t[k][0]*w,t[k][1]*h);c.stroke()})};
  const ajustar=()=>{const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;if(Math.abs(r.width-larg)<1&&Math.abs(r.height-alt)<1)return;larg=r.width;alt=r.height;
    const dpr=window.devicePixelRatio||1;canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);desenhar(ctx,r.width,r.height,2.2)};
  const pos=e=>{const r=canvas.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  canvas.style.touchAction="none";
  canvas.addEventListener("pointerdown",e=>{e.preventDefault();ajustar();des=true;atual=[pos(e)];tracos.push(atual);try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
  canvas.addEventListener("pointermove",e=>{if(!des)return;e.preventDefault();const p=pos(e),q=atual[atual.length-1];atual.push(p);estilo(ctx,2.2);ctx.beginPath();ctx.moveTo(q[0]*larg,q[1]*alt);ctx.lineTo(p[0]*larg,p[1]*alt);ctx.stroke()});
  const fim=()=>{des=false};canvas.addEventListener("pointerup",fim);canvas.addEventListener("pointercancel",fim);canvas.addEventListener("pointerleave",fim);
  setTimeout(ajustar,0);window.addEventListener("resize",ajustar);
  const pontos=()=>tracos.reduce((t,x)=>t+x.length,0);
  return{limpar(){tracos=[];ctx.clearRect(0,0,canvas.width,canvas.height)},
    vazio:()=>pontos()<8,               // um toque só não vale como assinatura
    // PNG com fundo branco, gerado a partir dos traços (fica leve para guardar no banco)
    png(){const w=500,h=Math.max(80,Math.round(500*(alt||170)/(larg||500))),o=document.createElement("canvas");o.width=w;o.height=h;const c=o.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,w,h);desenhar(c,w,h,Math.max(2.5,2.2*w/(larg||500)));return o.toDataURL("image/jpeg",0.92)}};
}


/* Controle de sessões: documento SEPARADO do termo assinado (o termo não é alterado).
   t.sessoes = [{data, area, obs, prof}] */
function buildSessoesPDF(t){
  const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:"pt",format:"a4"});
  const p1=t.parte1||{},p2=t.parte2||{},V=v=>clean(String(v||"").trim());
  const W=595.28,H=841.89,M=46,CW=W-2*M,YEL=[255,204,26],GR=[100,100,100];let y=M,pg=1;
  const foot=()=>{doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...GR);doc.text("Controle de sessões – "+V(p2.nome),M,H-26);doc.text("Página "+pg,W-M,H-26,{align:"right"});doc.setTextColor(0)};
  const kv=(lab,val,x,w)=>{doc.setFont("helvetica","bold");doc.setFontSize(7.2);doc.setTextColor(...GR);doc.text(lab,x,y);doc.setTextColor(0);doc.setFont("helvetica","normal");doc.setFontSize(9.5);doc.text(doc.splitTextToSize(clean(val)||"—",w)[0],x,y+12);doc.setDrawColor(205);doc.line(x,y+15,x+w,y+15)};
  doc.setTextColor(43,37,8);doc.setFont("helvetica","bold");doc.setFontSize(15);doc.text("CONTROLE DE SESSÕES",W/2,y+10,{align:"center"});doc.setFontSize(11.5);doc.text("DEPILAÇÃO A LASER",W/2,y+27,{align:"center"});
  doc.setDrawColor(...YEL);doc.setLineWidth(2);doc.line(M,y+36,W-M,y+36);doc.setLineWidth(.5);doc.setTextColor(0);y+=56;
  kv("CLIENTE",V(p2.nome),M,CW-140);kv("CPF",p2.cpf,M+CW-125,125);y+=27;
  kv("ÁREA / REGIÃO",V(p1.area),M,CW/2-8);kv("EQUIPAMENTO (MARCA/MODELO)",V(p1.equip),M+CW/2+8,CW/2-8);y+=30;
  const cod=String(t.token||"").slice(0,12).toUpperCase();
  doc.setFont("helvetica","normal");doc.setFontSize(8.3);doc.setTextColor(...GR);
  doc.splitTextToSize(clean(`Documento complementar ao Termo de Orientações e Consentimento (código ${cod})`+(t.cliente_assinou_em?`, assinado pela cliente em ${fmtDH(t.cliente_assinou_em)}`:"")+(t.prof_assinou_em?` e pela profissional em ${fmtDH(t.prof_assinou_em)}`:"")+". Este registro não altera o termo assinado."),CW).forEach(l=>{doc.text(l,M,y);y+=11});
  doc.setTextColor(0);y+=6;
  const cols=[["Nº",28],["DATA",62],["ÁREA",110],["PARÂMETROS / OBSERVAÇÃO",CW-28-62-110-110],["PROFISSIONAL",110]];
  const hdr=()=>{doc.setFillColor(...YEL);doc.rect(M,y,CW,16,"F");doc.setFont("helvetica","bold");doc.setFontSize(8.3);doc.setTextColor(43,37,8);let x=M;cols.forEach(([c,w])=>{doc.text(c,x+5,y+11);x+=w});doc.setTextColor(0);y+=16};
  hdr();
  const ses=(t.sessoes||[]).slice();const n=Math.max(10,ses.length);
  for(let i=0;i<n;i++){const r=ses[i]||{};doc.setFontSize(8.6);
    const cel=[(i+1)+"ª",r.data?fmtDate(r.data):"__/__/____",V(r.area),V(r.obs),V(r.prof)].map((v,k)=>doc.splitTextToSize(v,cols[k][1]-10));
    const h=Math.max(18,Math.max(...cel.map(c=>c.length))*10.5+7);
    if(y+h>H-60){foot();doc.addPage();pg++;y=M;hdr()}
    let x=M;doc.setDrawColor(200);cel.forEach((c,k)=>{doc.rect(x,y,cols[k][1],h);doc.setFont("helvetica",k===0?"bold":"normal");c.forEach((l,j)=>doc.text(l,x+5,y+12+j*10.5));x+=cols[k][1]});y+=h}
  y+=14;doc.setFontSize(8);doc.setTextColor(...GR);doc.text("Gerado em "+fmtDH(new Date().toISOString()),M,Math.min(y,H-40));doc.setTextColor(0);
  foot();doc.setProperties({title:"Controle de sessões – "+V(p2.nome)});
  return doc;
}
const nomeArquivoSessoes=t=>nomeArquivo(t).replace(/^Anamnese_e_Termo/,"Sessoes_Laser").replace(/_\d\d-\d\d-\d{4}\.pdf$/,"_"+fmtDate(new Date().toISOString().slice(0,10)).replace(/\//g,"-")+".pdf");
window.TERMO={SKINS,INTRO,SEC,DECL_T,DECL_A,ALL,Q2,Q3,Q4,clean,fmtDate,fmtDH,declMenor,alertas,buildPDF,nomeArquivo,buildSessoesPDF,nomeArquivoSessoes,carregarJsPDF,padAssinatura};
})();
