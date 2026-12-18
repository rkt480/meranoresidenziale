const photos=[
 ['WhatsApp Image 2025-06-06 at 11.56.22.jpeg','Sala e jantar do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.55.39.jpeg','Sala de estar do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.56.27.jpeg','Ambiente integrado de estar e jantar'],
 ['WhatsApp Image 2025-06-06 at 11.55.40 (1).jpeg','Cozinha do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.55.44 (1).jpeg','Suíte do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.58.21.jpeg','Quarto do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.55.41 (2).jpeg','Banheiro do apartamento decorado'],
 ['WhatsApp Image 2025-06-06 at 11.56.30.jpeg','Vista do apartamento'],
 ['assets/galeria/piscina-01.jpg','Piscina do empreendimento'],
 ['assets/galeria/piscina-02.jpg','Área externa de lazer']
];
const galleries={
  "acabamentos": [
    [
      "WhatsApp Image 2025-06-06 at 11.55.41 (2).jpeg",
      "Banheiro e acabamentos"
    ],
    [
      "WhatsApp Image 2025-06-06 at 11.55.40 (1).jpeg",
      "Cozinha e acabamentos"
    ],
    [
      "WhatsApp Image 2025-06-06 at 11.55.44.jpeg",
      "Banheiro da suíte"
    ]
  ],
  "lazer": [
    [
      "assets/galeria/0V5A4778.jpg",
      "Áreas comuns — foto 1"
    ],
    [
      "assets/galeria/0V5A4783.jpg",
      "Áreas comuns — foto 2"
    ],
    [
      "assets/galeria/0V5A4787.jpg",
      "Áreas comuns — foto 3"
    ],
    [
      "assets/galeria/0V5A4793.jpg",
      "Áreas comuns — foto 4"
    ],
    [
      "assets/galeria/0V5A4796.jpg",
      "Áreas comuns — foto 5"
    ],
    [
      "assets/galeria/0V5A4798.jpg",
      "Áreas comuns — foto 6"
    ],
    [
      "assets/galeria/0V5A4802.jpg",
      "Áreas comuns — foto 7"
    ],
    [
      "assets/galeria/0V5A4805.jpg",
      "Áreas comuns — foto 8"
    ],
    [
      "assets/galeria/0V5A4806.jpg",
      "Áreas comuns — foto 9"
    ],
    [
      "assets/galeria/0V5A4808.jpg",
      "Áreas comuns — foto 10"
    ],
    [
      "assets/galeria/0V5A4811.jpg",
      "Áreas comuns — foto 11"
    ],
    [
      "assets/galeria/0V5A4813.jpg",
      "Áreas comuns — foto 12"
    ],
    [
      "assets/galeria/0V5A4815.jpg",
      "Áreas comuns — foto 13"
    ],
    [
      "assets/galeria/piscina-01.jpg",
      "Piscina do empreendimento"
    ],
    [
      "assets/galeria/piscina-02.jpg",
      "Área externa da piscina"
    ]
  ],
  "plantas": [
    [
      "PLANTAS/PLANTA 05.png",
      "Plantas — imagem 1"
    ],
    [
      "PLANTAS/WhatsApp Image 2026-12-08 at 09.36.20 (1)PLANTA 01.jpeg",
      "Plantas — imagem 2"
    ],
    [
      "PLANTAS/WhatsApp Image 2026-12-08 at 09.36.20 (2)PLANTA 01.jpeg",
      "Plantas — imagem 3"
    ],
    [
      "PLANTAS/WhatsApp Image 2026-12-08 at 09.36.20 (3)PLANTA 01.jpeg",
      "Plantas — imagem 4"
    ],
    [
      "PLANTAS/WhatsApp Image 2026-12-08 at 09.36.20 (4)PLANTA 01.jpeg",
      "Plantas — imagem 5"
    ],
    [
      "PLANTAS/WhatsApp Image 2026-12-08 at 09.36.20PLANTA 01.jpeg",
      "Plantas — imagem 6"
    ]
  ]
};
let current=0;const hero=document.querySelector('#heroImage'),dots=document.querySelector('#dots');function showHero(n){current=(n+photos.length)%photos.length;hero.src=photos[current][0];hero.alt=photos[current][1];[...dots.children].forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-current',i===current?'true':'false')})}photos.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Foto ${i+1}`);b.addEventListener('click',()=>showHero(i));dots.append(b)});showHero(0);document.querySelector('.prev').onclick=()=>showHero(current-1);document.querySelector('.next').onclick=()=>showHero(current+1);let startX=0;document.querySelector('.carousel-frame').addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true});document.querySelector('.carousel-frame').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>40)showHero(current+(delta<0?1:-1))},{passive:true});
const modal=document.querySelector('#lightbox'),modalImg=document.querySelector('#lightImage'),caption=document.querySelector('#lightCaption');let activeGallery=[],activeIndex=0;const galleryCache=new Map();let galleryRequest=0;
function loadGalleryImage(src){
 if(!galleryCache.has(src)){
  const promise=new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>{galleryCache.delete(src);reject(new Error('image unavailable'))};img.src=src});
  galleryCache.set(src,promise);
 }
 return galleryCache.get(src);
}
async function showModal(n){
 activeIndex=(n+activeGallery.length)%activeGallery.length;
 const index=activeIndex,entry=activeGallery[index],request=++galleryRequest;
 caption.textContent='Carregando imagem…';modal.setAttribute('aria-busy','true');
 try{
  await loadGalleryImage(entry[0]);
  if(request!==galleryRequest)return;
  modalImg.src=entry[0];modalImg.alt=entry[1];
  caption.textContent=entry[1]+` (${index+1}/${activeGallery.length})`;
  for(const offset of [-1,1])loadGalleryImage(activeGallery[(index+offset+activeGallery.length)%activeGallery.length][0]).catch(()=>{});
 }catch{
  if(request===galleryRequest)caption.textContent=`Não foi possível carregar a imagem ${index+1}. Tente novamente ou avance para a próxima.`;
 }finally{if(request===galleryRequest)modal.removeAttribute('aria-busy')}
}
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{const kind=button.dataset.gallery;activeGallery=galleries[kind];showModal(0);modal.showModal()}));document.querySelector('.close').onclick=()=>modal.close();document.querySelector('.light-prev').onclick=()=>showModal(activeIndex-1);document.querySelector('.light-next').onclick=()=>showModal(activeIndex+1);modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});document.addEventListener('keydown',e=>{if(modal.open&&e.key==='ArrowRight')showModal(activeIndex+1);if(modal.open&&e.key==='ArrowLeft')showModal(activeIndex-1)});
const form=document.querySelector('#leadForm'),phone=form.elements.whatsapp,status=document.querySelector('#formStatus'),submit=form.querySelector('button[type=submit]');phone.addEventListener('input',()=>{let d=phone.value.replace(/\D/g,'').slice(0,11);phone.value=d.length>6?`(${d.slice(0,2)}) ${d.slice(2,d.length===11?7:6)}-${d.slice(d.length===11?7:6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d});form.addEventListener('submit',async e=>{e.preventDefault();const name=form.elements.nome.value.trim(),digits=phone.value.replace(/\D/g,''),email=form.elements.email.value.trim();if(name.split(/\s+/).length<2){status.textContent='Informe seu nome completo.';form.elements.nome.focus();return}if(digits.length!==10&&digits.length!==11){status.textContent='Informe um WhatsApp válido com DDD.';phone.focus();return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent='Informe um e-mail válido.';form.elements.email.focus();return}if(!form.elements.objetivo.value||!form.elements.prazo.value){status.textContent='Selecione seu objetivo e o prazo de compra.';return}if(!form.elements.visitaDecorado.value){status.textContent='Informe se tem interesse em visitar o decorado.';form.elements.visitaDecorado.focus();return}const endpoint=window.MM_LEAD_ENDPOINT || (location.protocol.startsWith("http") ? "/api/leads" : "");if(!endpoint){status.textContent='O envio ainda não está configurado. Entre em contato com a construtora para receber as condições.';return}submit.disabled=true;submit.firstElementChild.textContent='ENVIANDO...';status.textContent='';try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nome:name,whatsapp:digits,email,visitaDecorado:form.elements.visitaDecorado.value==='sim',objetivo:form.elements.objetivo.value,prazo:form.elements.prazo.value,origem:'landing-page-mm-parana'})});const result=await response.json();if(!response.ok||result.ok!==true)throw new Error('Falha no envio');status.textContent='Solicitação enviada com sucesso. Em breve entraremos em contato.';window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'generate_lead',form_id:'leadForm',lead_source:'landing-page-mm-parana'});form.reset()}catch{status.textContent='Não foi possível enviar agora. Tente novamente em instantes.'}finally{submit.disabled=false;submit.firstElementChild.textContent='QUERO RECEBER AS CONDIÇÕES EXCLUSIVAS'}});
