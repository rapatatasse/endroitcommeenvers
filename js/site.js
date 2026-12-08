{
const $=id=>document.getElementById(id);
const tick=["Nouveautés toutes les semaines","Objets insolites","Très grand choix Cabaïa","Toblerone personnalisés","Parfums Acqua dell'Elba","Jouets Moulin Roty","Bons cadeaux","Listes de naissance","Point relais colis"];
const tk=a=>[...a,...a].map(t=>`<span>${t}</span><span>✦</span>`).join('');
$('tick').innerHTML=tk(tick);
$('tick2').innerHTML=tk(["Mode femme et homme","Déco et mobilier","Univers enfant","Bijoux","Parfums","Idées cadeaux","Gourmandises"]);

const keys=[["Locale, reconnue et dynamique","Au cœur de la vie commerçante d'Annonay","#1e9aa6","-6deg"],["Produits très originaux","Dénichés dans les salons, au fil de nos coups de cœur","#ef7a6a","5deg"],["Un très large choix","Pour toutes les occasions et tous les budgets","#e3ad00","-4deg"],["Conseils très pros","Nous prenons le temps de vous accompagner","#0d5961","6deg"]];
$('keys').innerHTML=keys.map(([t,s,c,r])=>`<div class="key"><div class="dot" style="background:${c};--r:${r}">${t}</div><span>${s}</span></div>`).join('');

const news=[["deco-poissons.jpg","Poissons en verre soufflé","Insolite","3/4","-3deg"],["toblerone.jpg","Toblerone personnalisés","Nouveau","3/4","2deg"],["deco-robot.jpg","Robot bleu et tasses « Tonton »","Coup de cœur","3/4","-2deg"],["chocolat.jpg","Le Chocolat des Français","Nouveau","3/4","3deg"],["bougies.jpg","Bougies et lapin Moulin Roty","Coup de cœur","3/4","-3deg"],["cabaia-valises.jpg","Valises Cabaïa à fleurs","Nouveau","3/4","2deg"],["enfant-jeux.jpg","Puzzles Moulin Roty","Arrivage","3/4","-2deg"],["mailles.jpg","Mailles douces de saison","Arrivage","3/4","3deg"]];
$('rail').innerHTML=news.map(([f,t,g,ar,r])=>`<figure class="pol" style="--r:${r};--ar:${ar}"><img src="img/${f}" alt="${t}" loading="lazy"><span>${t}</span><b class="tag">${g}</b></figure>`).join('');
const rail=$('rail'),step=()=>rail.querySelector('figure').offsetWidth+26;
$('prev').addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:'smooth'}));
$('next').addEventListener('click',()=>rail.scrollBy({left:step(),behavior:'smooth'}));
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();rail.scrollBy({left:step(),behavior:'smooth'})}if(e.key==='ArrowLeft'){e.preventDefault();rail.scrollBy({left:-step(),behavior:'smooth'})}});

const logos=[["cabaia","Cabaïa"],["des-petits-hauts","Des Petits Hauts"],["imperial","Imperial"],["dixie","Dixie"],["wild","Wild"],["cream","Cream"],["hod","HOD Paris"],["see-u-soon","See U Soon"],["orfeo","Orfeo Paris"],["mos-mosh","MOS MOSH"],["billybelt","Billybelt"],["flotte","Flotte"],["anatole","Anatole"],["charly-therapy","Charly Therapy"],["les-cleias","Les Cleias"],["bandit-manchot","Bandit Manchot"],["acqua-dell-elba","Acqua dell'Elba"],["la-reine-des-fourmis","La Reine des Fourmis"],["si-si-la-paillette","Si Si la Paillette"],["fatboy","Fatboy"],["bazardeluxe","Bazardeluxe"],["boncoeurs","Boncoeurs"],["le-petit-souk","Le Petit Souk"],["paddywax","Paddywax"],["bloomingville","Bloomingville"],["memento","Memento"],["rice","Rice"],["moulin-roty","Moulin Roty"],["hello-hossy","Hello Hossy"],["nailmatic","Nailmatic"],["rex-london","Rex London"],["le-chocolat-des-francais","Le Chocolat des Français"]];
const li=a=>[...a,...a].map(([f,n],i)=>`<li${i>=a.length?' aria-hidden="true"':''}><img src="img/marques/${f}.png" alt="${n}" title="${n}" loading="lazy" width="360" height="200"></li>`).join('');
$('m1').innerHTML=li(logos.slice(0,16));$('m2').innerHTML=li(logos.slice(16));
$('brandsTxt').textContent='Toutes nos marques : '+logos.map(l=>l[1]).join(', ')+', Toblerone.';

$('iggrid').innerHTML=["vitrine.jpg","deco-poissons.jpg","enfant-moulinroty.jpg","cabaia-bananes.jpg","toblerone.jpg","deco-robot.jpg","chocolat2.jpg","mailles.jpg","enfant-jeux.jpg"].map(f=>`<img src="img/${f}" alt="" loading="lazy">`).join('');

const days=[["Lundi",null],["Mardi","9h30-12h · 14h15-18h30"],["Mercredi","9h30-12h · 14h15-18h30"],["Jeudi","9h30-12h · 14h15-18h30"],["Vendredi","9h30-12h · 14h15-18h30"],["Samedi","9h30-12h30 · 14h15-18h30"],["Dimanche",null]];
const today=(new Date().getDay()+6)%7;
$('hours').innerHTML=days.map(([d,h],i)=>`<tr class="${h?'':'closed'} ${i===today?'today':''}"><td>${d}</td><td>${h||'Fermé'}</td></tr>`).join('');

const qa=[
["Où se trouve la boutique Endroit comme Envers ?","Au 8 rue Valgelas, en plein centre-ville d'Annonay, en Ardèche (07100)."],
["Quels sont les horaires d'ouverture ?","Du mardi au vendredi de 9h30 à 12h et de 14h15 à 18h30, le samedi de 9h30 à 12h30 et de 14h15 à 18h30. Fermé le dimanche et le lundi."],
["Peut-on acheter en ligne ?","Non, Endroit comme Envers n'est pas une boutique en ligne : venez découvrir notre univers sur place. Suivez nos nouveautés sur Instagram (@endroit_comme_envers07) et Facebook."],
["Quelles marques trouve-t-on chez Endroit comme Envers ?","Des Petits Hauts, Imperial, HOD, Orfeo, MOS MOSH, Billybelt, Flotte, Acqua dell'Elba, Fatboy, Bloomingville, Moulin Roty, Rex London, Le Chocolat des Français et un très grand choix de produits Cabaïa, parmi beaucoup d'autres."],
["Où trouver des idées cadeaux originales à Annonay ?","Chez Endroit comme Envers, concept store du centre-ville : mode, accessoires, déco, parfums, jouets, gourmandises et objets insolites, pour toutes les occasions et tous les budgets, avec des conseils personnalisés."],
["Proposez-vous des bons cadeaux et des listes ?","Oui : des bons cadeaux pour les particuliers et les professionnels, ainsi que des listes de naissance, de mariage et d'anniversaire."],
["Proposez-vous des cadeaux d'entreprise ?","Oui, des cadeaux clients et collaborateurs pour les PME, TPE, grandes entreprises, artisans, commerçants et associations, sur des périodes limitées en dehors de Noël. Contactez-nous pour connaître les conditions."],
["La boutique est-elle point relais colis ?","Oui, Endroit comme Envers est point relais Chronopost, Colissimo et DPD."]];
$('qa').innerHTML=qa.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('');
const ld=document.createElement('script');ld.type='application/ld+json';
ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":qa.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))});
document.head.appendChild(ld);

const m=$('menu'),n=$('nav');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.tagName==='A'){n.classList.remove('open');m.setAttribute('aria-expanded','false')}});

const f=$('f'),ok=$('ok');
const DEST='endroitcommeenvers@gmail.com',btn=f.querySelector('button[type=submit]');
f.addEventListener('submit',async e=>{e.preventDefault();ok.style.display='block';
 if(!f.nom.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value.trim())){ok.textContent='Merci d\'indiquer votre nom et un e-mail valide.';return}
 if(f._honey&&f._honey.value)return;
 const d={nom:f.nom.value.trim(),entreprise:f.entreprise.value.trim(),email:f.email.value.trim(),telephone:f.tel.value.trim(),projet:f.projet.value,message:f.message.value.trim(),
  _subject:'Demande pro site : '+(f.entreprise.value.trim()||f.nom.value.trim()),_replyto:f.email.value.trim(),_template:'table',_captcha:'false'};
 btn.disabled=true;ok.textContent='Envoi en cours…';
 try{const r=await fetch('https://formsubmit.co/ajax/'+DEST,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)});
  if(!r.ok)throw 0;ok.textContent='Merci ! Votre demande a bien été envoyée, nous vous répondons très vite.';f.reset();
 }catch(_){const body='Nom : '+d.nom+'\nEntreprise : '+d.entreprise+'\nE-mail : '+d.email+'\nTéléphone : '+d.telephone+'\nProjet : '+d.projet+'\n\n'+d.message;
  ok.innerHTML='L\'envoi automatique n\'a pas abouti. Vous pouvez <a href="mailto:'+DEST+'?subject='+encodeURIComponent(d._subject)+'&body='+encodeURIComponent(body)+'">envoyer la demande par e-mail</a> à '+DEST+'.';
 }finally{btn.disabled=false}});
}
