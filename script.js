/* --- CONFIGURACIÓN --- */
const CONFIG = {
  premios: [
    {valor:10, prob:0.7},
    {valor:15, prob:0.2},
    {valor:20, prob:0.1}
  ],
  canvas: { width:320, height:120, radioRascado:0.05 },
  confeti: { duracionSegundos:3, cantidad:100 },
  colores: { fondoPremio:"#6BBF59", capaRascable:["#bbb","#888"] },
  audio: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_60b2a7e2d0.mp3?filename=ding-1.mp3"
};

/* --- PRODUCTOS --- */
const productos = [
const productos = [
  {nombre:"Perfume Natura", precio:"$590", img:"images/Perfume_ISH_PINK.png"},
  {nombre:"Pulpa hidratante manos ucuuba", precio:"$209", img:"images/Pulpa_hidratante_para_manos_ucuuba_75g_Ekos_209.png"},
  {nombre:"Shampoo equilibrante Repuesto", precio:"$144", img:"images/Shampoo_equilibrante_Repuesto_300ml_Lumina_144.png"},
  {nombre:"Shampoo matizador Repuesto", precio:"$144", img:"images/Shampoo_matizador_Repuesto_300ml_Lumina_144.png"},
  {nombre:"Aceite trifasico corporal maracuya", precio:"$0", img:"images/Aceite_trifasico_corporal_maracuya_200ml_Ekos.png"},
  {nombre:"Aceite trifasico corporal maracuya Repuesto", precio:"$0", img:"images/Aceite_trifasico_corporal_maracuya_Repuesto_200ml_Ekos.png"},
  {nombre:"Balsamo contorno ojos", precio:"$450", img:"images/Balsamo_para_contorno_de_ojos_15g_Chronos_450.png"},
  {nombre:"Body splash cereza negra", precio:"$390", img:"images/Body_splash_cereza_negra_200ml_Tododia_390.png"},
  {nombre:"Colonia femenina violeta", precio:"$430", img:"images/Colonia_femenina_violeta_150ml_Aguas_Natura_430.png"},
  {nombre:"Spray hidratante Tododia", precio:"$149", img:"images/Spray_hidratante_200ml_Tododia_149.png"},
  {nombre:"Crema para peinar reparadora", precio:"$0", img:"images/Crema_para_peinar_reparadora_180ml_Tododia_145.png"},
  {nombre:"Desodorante antitranspirante", precio:"$143", img:"images/Desodorante_antitranspirante_rollon_Erva_Doce_70ml_143.png"},
  {nombre:"Desodorante invisible crema", precio:"$0", img:"images/Desodorante_invisible_antitranspirante_crema_Erva_Doce_80g.png"},
  {nombre:"EKOS SAB BAR MAR NAT SONHOS", precio:"$70", img:"images/EKOS_SAB_BAR_MAR_NAT_SONHOS_100g_70.png"},
  {nombre:"Esencia para cabello", precio:"$187", img:"images/Esencia_para_cabello_60ml_Tododia_187.png"},
  {nombre:"Frescor eau de toilette castaña", precio:"$0", img:"images/Frescor_eau_de_toilette_castana_150ml_Ekos.png"},
  {nombre:"Frescor eau de toilette ishpink", precio:"$0", img:"images/Frescor_eau_de_toilette_ishpink_150ml_Ekos.png"},
  {nombre:"Frescor eau de toilette maracuya", precio:"$0", img:"images/Frescor_eau_de_toilette_maracuya_150ml_Ekos.png"},
  {nombre:"Frescor eau de toilette pitanga", precio:"$0", img:"images/Frescor_eau_de_toilette_pitanga_150ml_Ekos.png"},
  {nombre:"Humor Liberta eau de toilette unisex", precio:"$0", img:"images/Humor_Liberta_eau_de_toilette_unisex_75ml_Humor.png"},
  {nombre:"Humor Proprio eau de toilette femenina", precio:"$0", img:"images/Humor_Proprio_eau_de_toilette_femenina_75ml_Humor.png"},
  {nombre:"Jabon aceite desmaquillante", precio:"$510", img:"images/Jabon_en_aceite_desmaquillante_125ml_Chronos_510.png"},
  {nombre:"Jabones tocador barra cereza negra", precio:"$0", img:"images/Jabones_tocador_cereza_negra_5x90g_Tododia.png"},
  {nombre:"Kaiak eau de toilette femenina clasico", precio:"$0", img:"images/Kaiak_eau_de_toilette_femenina_clasico_100ml_Kaiak.png"},
  {nombre:"Kaiak eau de toilette femenino aero", precio:"$0", img:"images/Kaiak_eau_de_toilette_femenino_aero_100ml_Kaiak.png"},
  {nombre:"Meu Primeiro Humor eau de toilette femenina", precio:"$0", img:"images/Meu_Primeiro_Humor_eau_de_toilette_femenina_75ml_Humor.png"},
  {nombre:"Natura Ilia eau de parfum femenina completa", precio:"$1020", img:"images/Natura_Ilia_eau_de_parfum_femenina_50ml_Ilia_1020.png"},
  {nombre:"Natura Luna eau de toilette femenina absoluta", precio:"$0", img:"images/Natura_Luna_eau_de_toilette_femenina_75ml_Luna.png"},
  {nombre:"Nectar hidratante corporal maracuya", precio:"$0", img:"images/Nectar_hidratante_corporal_maracuya_400ml_Ekos.png"},
  {nombre:"Protector solar facial FPS 50", precio:"$460", img:"images/Protector_solar_facial_FPS50_50g_Solar_460.png"},
  {nombre:"Protector solar facial stick FPS 50", precio:"$469", img:"images/Protector_solar_facial_stick_FPS50_15g_Solar_469.png"},
  {nombre:"Pulpa hidratante corporal castana", precio:"$350", img:"images/Pulpa_hidratante_corporal_castana_400ml_Ekos_350.png"},
  {nombre:"Pulpa hidratante corporal tukuma", precio:"$350", img:"images/Pulpa_hidratante_corporal_tukuma_400ml_Ekos_350.png"},
  {nombre:"Pulpa hidratante corporal ucuuba", precio:"$350", img:"images/Pulpa_hidratante_corporal_ucuuba_400ml_Ekos_350.png"},
  {nombre:"Pulpa hidratante manos castana", precio:"$209", img:"images/Pulpa_hidratante_para_manos_castana_75g_Ekos_209.png"}
];
  // Agrega aquí el resto de imágenes siguiendo el mismo patrón
];

/* --- FUNCIONES --- */
function mostrarProductos(filtro=""){
  const grid = document.querySelector(".grid");
  grid.innerHTML = "";
  const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(filtro.toLowerCase()));
  filtrados.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="badge">-</div>
      <img src="${p.img}">
      <div class="card-body">
        <h3>${p.nombre}</h3>
        <p>${p.precio}</p>
        <a class="btn buy-btn" target="_blank" href="#">Comprar</a>
      </div>
    `;
    grid.appendChild(card);

    const btn = card.querySelector(".buy-btn");
    btn.addEventListener("click", e=>{
      e.preventDefault();
      if(descuentoGlobal===0){
        alert("Primero rasca y gana tu descuento 🎁");
        return;
      }
      const name = btn.parentElement.querySelector("h3").textContent;
      const priceText = btn.parentElement.querySelector("p").textContent;
      const price = parseFloat(priceText.replace('$',''));
      const finalPrice = (price*(1-descuentoGlobal/100)).toFixed(2);
      const message = encodeURIComponent(`Hola, me interesa el producto: ${name} por $${finalPrice}`);
      window.open(`https://wa.me/526631015940?text=${message}`, "_blank");
    });
  });
}

/* --- SCRATCH --- */
let descuentoGlobal = 0, activo = false, contador = 0;
const canvas = document.getElementById("scratch"), ctx = canvas.getContext("2d");
const sonido = document.getElementById("sonidoPremio");

function obtenerPremio(){
  let r=Math.random(),ac=0;
  for(let p of CONFIG.premios){ac+=p.prob;if(r<ac)return p.valor;}
  return 10;
}

function ajustarCanvas(){
  let rect=canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.scale(dpr,dpr);
}

function iniciarCanvas(){
  ajustarCanvas();
  ctx.globalCompositeOperation="source-over";
  ctx.fillStyle="#ccc";
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#555";
  ctx.font="bold 16px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText("Rasca aquí", (canvas.width/(window.devicePixelRatio||1))/2, (canvas.height/(window.devicePixelRatio||1))/2);
}

function jugar(){
  ajustarCanvas();
  descuentoGlobal = obtenerPremio();
  activo = true;
  contador = 0;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=CONFIG.colores.fondoPremio;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#fff";
  ctx.font="bold 28px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(descuentoGlobal+"% OFF", (canvas.width/(window.devicePixelRatio||1))/2, (canvas.height/(window.devicePixelRatio||1))/2);
  let grad = ctx.createLinearGradient(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  grad.addColorStop(0,CONFIG.colores.capaRascable[0]);
  grad.addColorStop(1,CONFIG.colores.capaRascable[1]);
  ctx.fillStyle=grad;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.globalCompositeOperation="destination-out";
}

function calcularRaspado(){
  const data = ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let t = 0;
  for(let i=0;i<data.length;i+=4){if(data[i+3]===0) t++;}
  return (t/(data.length/4))*100;
}

function revelarPremio(){
  activo=false;
  ctx.globalCompositeOperation="source-over";
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=CONFIG.colores.fondoPremio;
  ctx.fillRect(0,0,canvas.width/(window.devicePixelRatio||1),canvas.height/(window.devicePixelRatio||1));
  ctx.fillStyle="#fff";
  ctx.font="bold 28px Arial";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(descuentoGlobal+"% OFF", (canvas.width/(window.devicePixelRatio||1))/2, (canvas.height/(window.devicePixelRatio||1))/2);
  sonido.currentTime=0;
  sonido.volume=1;
  sonido.play().catch(()=>{});
}

/* --- EVENTOS MOUSE --- */
canvas.addEventListener("mousemove",e=>{
  if(!activo) return;
  if(e.buttons===1){
    let r = canvas.width*CONFIG.canvas.radioRascado/(window.devicePixelRatio||1);
    ctx.beginPath();
    ctx.arc(e.offsetX,e.offsetY,r,0,Math.PI*2);
    ctx.fill();
    contador++;
    if(contador%10===0 && calcularRaspado()>60) revelarPremio();
  }
});

/* --- EVENTOS TOUCH --- */
canvas.addEventListener("touchmove",e=>{
  e.preventDefault();
  if(!activo) return;
  const rect=canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  for(let t of e.touches){
    const x = (t.clientX-rect.left)*dpr;
    const y = (t.clientY-rect.top)*dpr;
    const r = canvas.width*CONFIG.canvas.radioRascado;
    ctx.beginPath();
    ctx.arc(x/dpr,y/dpr,r/dpr,0,Math.PI*2);
    ctx.fill();
  }
  contador++;
  if(contador%10===0 && calcularRaspado()>60) revelarPremio();
},{passive:false});

/* --- BOTONES --- */
document.getElementById("btnIniciar").addEventListener("click",()=>{document.getElementById("promo").scrollIntoView({behavior:"smooth"});});
document.getElementById("btnJugar").addEventListener("click",()=>{ jugar(); });

/* --- INICIO --- */
document.addEventListener("DOMContentLoaded",()=>{
  mostrarProductos();
  iniciarCanvas();
  document.getElementById("buscador").addEventListener("input",(e)=>{ mostrarProductos(e.target.value); });
  window.addEventListener("resize", iniciarCanvas);
  window.addEventListener("orientationchange", iniciarCanvas);
});