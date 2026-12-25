// Mensagens de Natal: lista e sorteio separados das mensagens do dia a dia
(function(){
const NATAL = {
 "gustavo": ["Feliz Natal, Gustavo! É uma alegria ter você na nossa família.", "“O Senhor te abençoe e te guarde” (Números 6:24). Um Natal de muita paz!", "Genro querido, que Deus ilumine seus planos e seus caminhos.", "Que seu Natal tenha mesa farta, boas risadas e gente querida por perto.", "“Entrega o teu caminho ao Senhor” (Salmos 37:5). Que 2027 seja abençoado!", "Gustavo, obrigado pelo carinho. Que você receba tudo em dobro. Feliz Natal!"],
 "irmao": [
  "Feliz Natal, irmão! “Na cidade de Davi, vos nasceu hoje o Salvador, que é Cristo, o Senhor” (Lucas 2:11).",
  "“Porque um menino nos nasceu, um filho se nos deu” (Isaías 9:6). Que o Príncipe da Paz reine no seu lar.",
  "“Deus amou o mundo de tal maneira que deu o seu Filho unigênito” (João 3:16). Que esse amor alcance sua família.",
  "“Glória a Deus nas alturas, paz na terra” (Lucas 2:14). Um Natal abençoado!",
  "“E chamá-lo-ão pelo nome de Emanuel” (Mateus 1:23). Que Deus esteja com você neste Natal.",
  "“Eis aqui vos trago novas de grande alegria” (Lucas 2:10). Que essa alegria encha sua casa!",
  "“E o Verbo se fez carne e habitou entre nós” (João 1:14). Que Ele habite em nossos corações.",
  "“Deus enviou seu Filho” (Gálatas 4:4). No tempo certo, Ele também cumprirá as promessas na sua vida.",
  "“Graças a Deus, pois, pelo seu dom inefável” (2 Coríntios 9:15). Feliz Natal, com gratidão!",
  "“Oh! Quão bom e quão suave é que os irmãos vivam em união!” (Salmos 133:1). Que este Natal nos una ainda mais."
 ],
 "claudio": [
  "Feliz Natal! Que sua casa se encha de alegria e seu coração de paz.",
  "Que não falte abraço apertado, riso sincero e gente querida por perto.",
  "Que a luz do Natal ilumine seus caminhos e renove sua esperança.",
  "Que você receba em dobro todo o carinho que espalha. Feliz Natal!",
  "Que o melhor presente deste Natal seja a saúde de quem você ama.",
  "Que a mesa esteja farta, e o coração, mais ainda. Boas festas!",
  "Que este Natal traga descanso, sorrisos e boas lembranças.",
  "Pequenos gestos fazem grandes Natais. Que o seu seja cheio deles.",
  "Que a paz desta noite acompanhe você o ano inteiro.",
  "Feliz Natal! Que 2027 chegue com portas abertas e sonhos realizados."
 ],
 "kimberly": [
  "Filha, você é um presente de Deus na minha vida. Feliz Natal! Te amo.",
  "“Eis que os filhos são herança do Senhor” (Salmos 127:3). Obrigado por ser a minha.",
  "“O Senhor te abençoe e te guarde” (Números 6:24). É a oração do seu pai neste Natal.",
  "Kimberly, não importa quanto você cresça, meu abraço sempre será seu lugar.",
  "Que Jesus ilumine seus sonhos e guie cada passo seu. Feliz Natal, minha filha!",
  "Meu maior desejo neste Natal é ver você feliz. Conte sempre comigo."
 ],
 "iasmim": [
  "Feliz Natal, Iasmim! Você é uma sobrinha muito querida.",
  "“O Senhor te abençoe e te guarde” (Números 6:24). Um Natal cheio de paz pra você!",
  "Que Jesus ilumine seus sonhos e seus próximos passos.",
  "Que seu Natal tenha alegria, abraços e boas lembranças.",
  "“Entrega o teu caminho ao Senhor” (Salmos 37:5). Que Deus guie o seu 2027.",
  "Sobrinha, seu tio torce muito por você. Feliz Natal!"
 ]
};
let natal = false;
const orig = { lista: getMensagens, cena: desenharCena, sortear: sortearSemRepetir, enviar: compartilhar };
const chaveLista = () => NATAL[assinatura] ? assinatura : 'claudio';

getMensagens = () => natal ? NATAL[chaveLista()].map(f => ({ frase: f, sub: '' })) : orig.lista();

sortearSemRepetir = function(){
  if (!natal) return orig.sortear();
  const total = NATAL[chaveLista()].length;
  const chave = 'natal_usados_' + location.pathname + assinatura;
  let usados = [];
  try { usados = JSON.parse(localStorage.getItem(chave)) || []; } catch(e) {}
  if (!Array.isArray(usados) || usados.length >= total) usados = [];
  const livres = [...Array(total).keys()].filter(i => !usados.includes(i));
  const i = livres[Math.floor(Math.random() * livres.length)];
  usados.push(i);
  try { localStorage.setItem(chave, JSON.stringify(usados)); } catch(e) {}
  mostrarMensagem(i);
};

desenharCena = function(msg, tema){
  if (!natal) return orig.cena(msg, tema);
  const c = document.getElementById('canvas').getContext('2d'), W = 420;
  const ceu = c.createLinearGradient(0, 0, 0, W);
  ceu.addColorStop(0, '#0a1033'); ceu.addColorStop(1, '#6e1423');
  c.fillStyle = ceu; c.fillRect(0, 0, W, W);
  c.fillStyle = '#fff';
  c.globalAlpha = .45;
  for (let i = 0; i < 70; i++) { c.beginPath(); c.arc((i*97)%420, (i*53)%390, i%3 ? 1 : 2, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  c.fillStyle = '#ffd76a';
  c.beginPath();
  for (let i = 0; i < 10; i++) { const r = i%2 ? 8 : 22, a = i*Math.PI/5 - Math.PI/2; c.lineTo(210+r*Math.cos(a), 36+r*Math.sin(a)); }
  c.fill();
  c.textAlign = 'center';
  c.font = 'bold 48px Georgia'; c.fillText('Feliz Natal', 210, 108);
  c.fillStyle = '#fff8e7'; c.font = '18px Georgia';
  const linhas = []; let l = '';
  msg.frase.split(' ').forEach(p => { const t = l ? l+' '+p : p; if (c.measureText(t).width > 360) { linhas.push(l); l = p; } else l = t; });
  linhas.push(l);
  linhas.forEach((t, i) => c.fillText(t, 210, 150 + i*26));
  c.fillStyle = '#fff';
  c.beginPath(); c.moveTo(0, 420); c.lineTo(0, 385); c.quadraticCurveTo(210, 350, 420, 390); c.lineTo(420, 420); c.fill();
  c.fillStyle = '#d9a83f';
  [[50,385,1],[370,390,1],[95,388,.65],[325,388,.65]].forEach(([x,y,s]) => {
    [0,1,2].forEach(n => { const b = y - n*22*s, w = (32 - n*7)*s; c.beginPath(); c.moveTo(x, b-36*s); c.lineTo(x-w, b); c.lineTo(x+w, b); c.fill(); });
  });
};

compartilhar = function(){
  if (!natal) return orig.enviar();
  const nomes = { irmao: 'Irmão Claudio 🙏', kimberly: 'Papai ❤️', iasmim: 'Tio Claudio ❤️', priscila: 'Seu amor ❤️', gustavo: 'Claudio 😊', claudio: 'Claudio 😊' };
  const lista = getMensagens();
  const texto = `🎄 *Feliz Natal!* 🎄\n\n${lista[indexAtual % lista.length].frase}\n\n✨ _Enviado com carinho por ${nomes[assinatura]}_`;
  const abrir = () => window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank');
  if (!navigator.canShare) return abrir();
  document.getElementById('canvas').toBlob(async blob => {
    const file = new File([blob], 'natal.png', { type: 'image/png' });
    if (navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: texto }); return; } catch(e) {}
    }
    abrir();
  }, 'image/png');
};

const btn = document.createElement('button');
btn.type = 'button';
btn.style.cssText = 'width:100%;padding:11px;margin-bottom:8px;border-radius:50px;border:1.5px solid #d9a83f;background:#6e1423;color:#ffd76a;font-size:14px;font-weight:bold;cursor:pointer';
btn.textContent = '🎄 Mensagens de Natal';
btn.onclick = () => { natal = !natal; btn.textContent = natal ? '↩ Voltar às mensagens do dia' : '🎄 Mensagens de Natal'; sortearSemRepetir(); };
document.querySelector('.btn-share').before(btn);
})();
