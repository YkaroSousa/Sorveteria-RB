// scripts/app.js - Modular, accessible and responsive
const defaultConfig = {
  store_name: "🍦 Sorveteria RB",
  whatsapp_number: "5571991616811",
  order_button_text: "Finalizar Pedido"
};

const flavors = [
    { id: 1,  name: "Chocolate", description: "Cremoso chocolate belga", varejo: 2.50, atacado: 1.20 },
    { id: 2,  name: "Chocolate Branco", description: "Morangos frescos selecionados", varejo: 2.50, atacado: 1.20 },
    { id: 3,  name: "Coco", description: "Baunilha natural premium", varejo: 2.50, atacado: 1.20 },
    { id: 4,  name: "Coco queimado", description: "Coco ralado na hora", varejo: 2.50, atacado: 1.20 },
    { id: 5,  name: "Coco c/ Abacaxi", description: "Refrescante e cítrico", varejo: 2.50, atacado: 1.20 },
    { id: 6,  name: "Coco c/ Goiaba", description: "Pistache italiano premium", varejo: 2.50, atacado: 1.20 },
    { id: 7,  name: "Abacaxi c/ Hortelã", description: "Feito com manga selecionada", varejo: 2.50, atacado: 1.20 },
    { id: 8,  name: "Uva", description: "Crocantes flocos de chocolate", varejo: 2.50, atacado: 1.20 },
    { id: 9,  name: "Morango", description: "Doce de leite mineiro", varejo: 2.50, atacado: 1.20 },
    { id:10, name: "Doce de Leite", description: "Clássico dos clássicos", varejo: 2.50, atacado: 1.20 },
    { id:11, name: "Creme c/ passas", description: "Uva roxa natural", varejo: 2.50, atacado: 1.20 },
    { id:12, name: "Cajá", description: "Abacaxi natural com pedaços", varejo: 2.50, atacado: 1.20 },
    { id:13, name: "Maracujá", description: "Com semente natural", varejo: 2.50, atacado: 1.20 },
    { id:14, name: "Açaí", description: "Açaí cremoso 100%", varejo: 2.50, atacado: 1.20 },
    { id:15, name: "Milho Verde", description: "Refrescante com gotas de chocolate", varejo: 2.50, atacado: 1.20 },
    { id:16, name: "Tangerina", description: "Sorvete com biscoito Oreo", varejo: 3.00, atacado: 1.50 },
    { id:17, name: "Leitinho", description: "Leite Ninho original", varejo: 2.50, atacado: 1.20 },
    { id:18, name: "Babalu", description: "Mistura perfeita", varejo: 2.50, atacado: 1.20 },
    { id:19, name: "Amendoim", description: "Com paçoca triturada", varejo: 2.50, atacado: 1.20 },
    { id:20, name: "Umbu", description: "Café premium gourmet", varejo: 2.50, atacado: 1.20 },
    { id:21, name: "Graviola", description: "Banana quente com caramelo", varejo: 2.50, atacado: 1.20 },
    { id:22, name: "Maçã Verde", description: "Tradicional e divertido", varejo: 2.50, atacado: 1.20 },
    { id:23, name: "Leite Condesado", description: "Iogurte grego cremoso", varejo: 2.50, atacado: 1.20 },
    { id:24, name: "Goiaba", description: "Chocolate branco cremoso", varejo: 2.50, atacado: 1.20 },
    { id:25, name: "limão", description: "Caramelo artesanal", varejo: 2.50, atacado: 1.20 },
    { id:26, name: "Tapioca", description: "Crocante e delicioso", varejo: 2.50, atacado: 1.20 },
    { id:27, name: "Cupuaçu", description: "Kiwi natural", varejo: 2.50, atacado: 1.20 },
    { id:28, name: "Tamarindo", description: "Mix de berries", varejo: 2.50, atacado: 1.20 },
    { id:29, name: "Nata", description: "Queijo com goiabada", varejo: 2.50, atacado: 1.20 },
    { id:30, name: "Mangaba", description: "Clássico sabor creme", varejo: 2.50, atacado: 1.20 }
];


let orderQuantities = {};
const elements = {};

function $(id){ return document.getElementById(id) }

function init() {
  elements.flavorsContainer = $('flavors-container');
  elements.orderItems = $('order-items');
  elements.whatsappBtn = $('whatsapp-btn');
  elements.year = document.getElementById('year');
  elements.search = document.getElementById('search');

  elements.year.textContent = new Date().getFullYear();

  initializeOrder();
  renderFlavors();
  bindEvents();
  updateOrderSummary();
}

function initializeOrder() {
  flavors.forEach(f => orderQuantities[f.id] = 0);
}

function bindEvents(){
  elements.whatsappBtn.addEventListener('click', sendToWhatsApp);
  if(elements.search){
    elements.search.addEventListener('input', onSearch);
  }
  // keyboard accessibility for dynamic buttons is provided via native button elements
}

function renderFlavors(list = flavors) {
  elements.flavorsContainer.innerHTML = '';
  if(list.length === 0){
    elements.flavorsContainer.innerHTML = '<div class="empty-order">Nenhum sabor encontrado</div>';
    return;
  }

  const frag = document.createDocumentFragment();

  list.forEach(flavor => {
    const card = document.createElement('article');
    card.className = 'flavor-item';
    card.setAttribute('aria-labelledby', `name-${flavor.id}`);

    card.innerHTML = `
      <div class="flavor-top">
        <div>
          <p class="flavor-name" id="name-${flavor.id}">${flavor.name}</p>
          <p class="flavor-description">${flavor.description}</p>
        </div>
        <div class="quantity-control" role="group" aria-label="Controle de quantidade para ${flavor.name}">
          <button class="quantity-btn" data-action="decrease" aria-label="Diminuir ${flavor.name}" data-id="${flavor.id}">−</button>
          <div class="quantity-display" id="quantity-${flavor.id}">0</div>
          <button class="quantity-btn" data-action="increase" aria-label="Aumentar ${flavor.name}" data-id="${flavor.id}">+</button>
        </div>
      </div>
    `;

    frag.appendChild(card);
  });

  elements.flavorsContainer.appendChild(frag);

  // delegate events for increase/decrease
  elements.flavorsContainer.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(btn.dataset.id);
      const action = btn.dataset.action;
      if(action === 'increase') increaseQuantity(id);
      else decreaseQuantity(id);
    });
  });
}

function increaseQuantity(id){
  orderQuantities[id]++;
  updateQuantityDisplay(id);
  updateOrderSummary();
}

function decreaseQuantity(id){
  if(orderQuantities[id] > 0) orderQuantities[id]--;
  updateQuantityDisplay(id);
  updateOrderSummary();
}

function updateQuantityDisplay(id){
  const el = document.getElementById(`quantity-${id}`);
  if(el) el.textContent = orderQuantities[id];
}

function updateOrderSummary(){
  const ordered = flavors.filter(f => orderQuantities[f.id] > 0);
  const container = elements.orderItems;
  const whatsappBtn = elements.whatsappBtn;

  if(ordered.length === 0){
    container.innerHTML = '<div class="empty-order">Nenhum item adicionado ainda</div>';
    whatsappBtn.setAttribute('disabled','');
    whatsappBtn.setAttribute('aria-disabled','true');
    return;
  }

  let total = 0;
  let html = '';
  ordered.forEach(f => {
    const qty = orderQuantities[f.id];
    total += qty;
    html += `<div class="summary-item"><span>${f.name}</span><span>${qty} ${qty>1?'picolé':'picolé'}</span></div>`;
  });

  html += `<div class="summary-item total"><span>Total</span><span>${total} ${total>1?'picolé':'picolé'}</span></div>`;
  container.innerHTML = html;
  whatsappBtn.removeAttribute('disabled');
  whatsappBtn.removeAttribute('aria-disabled');
}

function sendToWhatsApp(){
  const ordered = flavors.filter(f => orderQuantities[f.id] > 0);
  if(ordered.length === 0) return;

  const config = defaultConfig;
  let message = `*Novo Pedido - ${config.store_name}*%0A%0A`;

  ordered.forEach(f => {
    message += `🍨 ${f.name}: ${orderQuantities[f.id]} ${orderQuantities[f.id]>1?'picolé':'picolé'}%0A`;
  });

  const total = ordered.reduce((s,f)=>s+orderQuantities[f.id],0);
  message += `%0A*Total: ${total} ${total>1?'picolés':'picolés'}*`;

  const whatsappNumber = config.whatsapp_number.replace(/\D/g,'');
  const url = `https://wa.me/${+5571991616811}?text=${message}`;

  window.open(url, '_blank', 'noopener');
}

/* Search filter */
function onSearch(e){
  const q = e.target.value.trim().toLowerCase();
  if(!q) return renderFlavors();
  const filtered = flavors.filter(f => f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q));
  renderFlavors(filtered);
}

/* Initialize when DOM ready */
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
