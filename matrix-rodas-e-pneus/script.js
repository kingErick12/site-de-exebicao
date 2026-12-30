/**
 * Matrix Rodas e Pneus - Comportamentos Interativos e Modal de Fotos Reais
 * Estilo: Dark Mode Vermelho & Preto (Inspirado no Grupo Brasileiro)
 */

// Catálogo local dos serviços. Cada chave alimenta o modal e o link do WhatsApp.
const serviceCatalog = {
  suspensao: {
    quoteService: "Suspensão Automotiva (Amortecedores/Buchas)",
    title: "Suspensão Automotiva Completa",
    badge: "Segurança & Conforto",
    image: "assets/suspensao.jpg",
    desc: "A suspensão mantém o carro estável e as 4 rodas firmes no solo. Barulhos secos, batidas ao passar em lombadas ou volante instável em curvas são indícios de desgaste de amortecedores, molas ou buchas.",
    includes: [
      "Troca de amortecedores dianteiros e traseiros com garantia formal",
      "Substituição de buchas de bandeja, pivôs e terminais de direção",
      "Revisão de bieletas, coxins, molas e batentes",
      "Inspeção minuciosa na rampa contra folgas e estalos metálicos"
    ],
    whatsappText: "Olá! Vi os detalhes de SUSPENSÃO no site da Matrix e gostaria de um orçamento para o meu veículo."
  },
  freios: {
    quoteService: "Sistema de Freios (Discos/Pastilhas)",
    title: "Sistema de Freios (Discos & Pastilhas)",
    badge: "Segurança Crítica",
    image: "assets/freios.jpg",
    desc: "O freio é o sistema mais importante para a integridade da sua vida. Pastilhas gastas aumentam o espaço de frenagem e riscam os discos de freio. Fazemos a medição técnica com micrômetro e sangria completa do fluido.",
    includes: [
      "Substituição de pastilhas de alta durabilidade (cerâmica ou semi-metálicas)",
      "Medição da espessura com micrômetro e substituição de discos de freio",
      "Sangria completa e troca de fluido de freio DOT 4 ou DOT 5.1",
      "Revisão de lonas, tambores traseiros, pinças e sensores do ABS"
    ],
    whatsappText: "Olá! Vi os detalhes de FREIOS no site da Matrix e gostaria de um orçamento para o meu veículo."
  },
  alinhamento: {
    quoteService: "Alinhamento Manual Óptico",
    title: "Alinhamento Manual Óptico",
    badge: "Ajuste Manual Óptico",
    image: "assets/alinhamento.jpg",
    desc: "Realizamos o alinhamento manual com auxílio óptico, ajustando a geometria veicular conforme os dados da montadora. O carro para de puxar e os pneus duram mais.",
    includes: [
      "Verificação manual dos ângulos de convergência e divergência",
      "Aferição e correção manual de cáster e cambagem",
      "Centralização manual do volante com auxílio óptico",
      "Economia real de combustível e prevenção contra desgaste precoce de pneus"
    ],
    whatsappText: "Olá! Vi o serviço de ALINHAMENTO MANUAL ÓPTICO no site da Matrix e gostaria de agendar para meu carro."
  },
  balanceamento: {
    quoteService: "Balanceamento de Rodas",
    title: "Balanceamento Dinâmico de Rodas",
    badge: "Zero Trepidação",
    image: "assets/balanceamento.jpg",
    desc: "Vibrações no volante ou na carroceria ao passar de 60 ou 80 km/h em rodovias indicam desbalanceamento. Nossa máquina computadorizada equilibra a distribuição de massa na roda com máxima precisão.",
    includes: [
      "Balanceamento estático e dinâmico das rodas em balanceadora digital",
      "Aplicação de chumbos adesivos de perfil baixo para rodas esportivas",
      "Eliminação total de trepidações no volante e no assoalho",
      "Proteção estendida para os rolamentos e toda a suspensão"
    ],
    whatsappText: "Olá! Vi o serviço de BALANCEAMENTO no site da Matrix e gostaria de agendar para meu carro."
  },
  motor: {
    quoteService: "Motor Flex & Gasolina (Revisão/Injeção/Correia)",
    title: "Mecânica de Motor Flex e Gasolina",
    badge: "Diagnóstico & Potência",
    image: "assets/motor.jpg",
    desc: "Diagnóstico computadorizado com scanner de injeção para motores Flex (álcool e gasolina) e puramente gasolina. Identificamos falhas de combustão, perda de força, engasgos, luz de injeção acesa e consumo alto.",
    includes: [
      "Varredura eletrônica completa com scanner e leitura de parâmetros em tempo real",
      "Substituição de correia dentada, tensores e corrente de comando",
      "Limpeza e equalização de bicos injetores e corpo de borboleta (TBI)",
      "Troca de velas de ignição (Iridium / Convencionais), cabos e bobinas",
      "Revisão de bomba de combustível, filtros e sistema de arrefecimento"
    ],
    whatsappText: "Olá! Vi a revisão de MOTOR FLEX E GASOLINA no site da Matrix e gostaria de um diagnóstico."
  },
  rodas: {
    quoteService: "Reforma & Diamantação de Rodas",
    title: "Reforma & Diamantação CNC de Rodas",
    badge: "Especialidade Matrix",
    image: "assets/rodas.jpg",
    desc: "Nosso serviço de excelência! Recuperamos rodas amassadas em buracos, trincadas ou raladas em guias de calçada. Desempeno hidráulico preciso sem trincar a liga e acabamento espelhado em torno CNC.",
    includes: [
      "Desempeno hidráulico a frio sem comprometer a resistência do alumínio",
      "Solda especializada TIG em alumínio para recuperação de trincas e bordas",
      "Diamantação em torno CNC computadorizado com brilho de fábrica",
      "Pintura automotiva com verniz de alta durabilidade contra riscos e oxidação"
    ],
    whatsappText: "Olá! Vi a REFORMA E DIAMANTAÇÃO DE RODAS no site da Matrix e gostaria de um orçamento."
  }
};

// Abre o modal: busca o serviço, atualiza os elementos e impede rolagem do body.
function openPhotoModal(serviceKey) {
  const service = serviceCatalog[serviceKey];
  if (!service) return;

  const modal = document.getElementById('photoModal');
  const img = document.getElementById('pModalImg');
  const title = document.getElementById('pModalTitle');
  const badge = document.getElementById('pModalBadge');
  const desc = document.getElementById('pModalDesc');
  const list = document.getElementById('pModalList');
  const whatsBtn = document.getElementById('pModalWhatsBtn');

  img.src = service.image;
  img.alt = service.title;
  title.textContent = service.title;
  badge.textContent = service.badge;
  desc.textContent = service.desc;

  list.innerHTML = '';
  service.includes.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });

  whatsBtn.href = '#orcamento';
  whatsBtn.dataset.quoteService = service.quoteService;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Fecha o modal e devolve a rolagem normal ao body.
function closePhotoModal() {
  const modal = document.getElementById('photoModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Inicialização geral: eventos só são ligados depois que o HTML existe.
  // Fechar ao clicar fora do modal
  const modal = document.getElementById('photoModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closePhotoModal();
      }
    });
  }

  document.querySelectorAll('[data-service]').forEach(element => {
    element.addEventListener('click', (e) => {
      if (element.tagName === 'A') e.preventDefault();
      openPhotoModal(element.dataset.service);
    });
  });

  document.querySelectorAll('.btn-card-whatsapp').forEach(link => {
    link.addEventListener('click', (e) => e.stopPropagation());
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-quote-service]');
    if (!link) return;

    e.preventDefault();
    e.stopPropagation();
    const serviceSelect = document.getElementById('serviceSelect');
    const quoteSection = document.getElementById('orcamento');
    const carModelInput = document.getElementById('carModel');
    if (!serviceSelect || !quoteSection || !carModelInput) return;

    closePhotoModal();
    serviceSelect.value = link.dataset.quoteService;
    quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => carModelInput.focus({ preventScroll: true }), 450);
  }, true);

  const modalCloseButton = document.getElementById('modalCloseButton');
  if (modalCloseButton) {
    modalCloseButton.addEventListener('click', closePhotoModal);
  }

  // Fechar no teclado ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePhotoModal();
    }
  });

  // Menu mobile: abre/fecha o nav e troca o ícone hambúrguer/X.
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // Header ao rolar: adiciona sombra e reduz padding após 40px.
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.8)';
      header.style.padding = '10px 0';
    } else {
      header.style.boxShadow = 'none';
      header.style.padding = '14px 0';
    }
  });

  // Formulário: valida campos, monta texto, codifica URL e abre WhatsApp.
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    const desiredDateInput = document.getElementById('desiredDate');
    if (desiredDateInput) {
      const today = new Date();
      const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      desiredDateInput.min = localToday;
    }

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const carModelInput = document.getElementById('carModel');
      const serviceSelect = document.getElementById('serviceSelect');
      const fuelType = document.getElementById('fuelType');
      const urgency = document.getElementById('urgency');
      const desiredDateInput = document.getElementById('desiredDate');
      const additionalNotesInput = document.getElementById('additionalNotes');
      const carModel = carModelInput.value.trim().replace(/\s+/g, ' ');
      const additionalNotes = additionalNotesInput.value.trim().replace(/\s+/g, ' ');
      const allowedServices = new Set([
        'Suspensão Automotiva (Amortecedores/Buchas)',
        'Sistema de Freios (Discos/Pastilhas)',
        'Alinhamento Manual Óptico',
        'Balanceamento de Rodas',
        'Motor Flex & Gasolina (Revisão/Injeção/Correia)',
        'Reforma & Diamantação de Rodas',
        'Pneus Novos e Troca de Óleo',
        'Revisão Geral Preventiva'
      ]);
      const allowedFuelTypes = new Set([
        'Motor Flex (Álcool/Gasolina)',
        'Motor a Gasolina',
        'Motor Diesel',
        'Rodas / Pneus'
      ]);
      const allowedUrgencies = new Set([
        'Preciso urgente (Hoje/Amanhã)',
        'Esta semana',
        'Pesquisando valores'
      ]);
      const showError = (element, message) => {
        element.setCustomValidity(message);
        element.reportValidity();
        element.addEventListener(element.tagName === 'SELECT' ? 'change' : 'input', () => {
          element.setCustomValidity('');
        }, { once: true });
      };

      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        return;
      }
      if (carModel.length < 2 || carModel.length > 80 || /[<>]/.test(carModel) || /[\u0000-\u001F\u007F]/.test(carModel)) {
        showError(carModelInput, 'Informe um veículo válido com 2 a 80 caracteres, sem < ou >.');
        return;
      }
      if (!allowedServices.has(serviceSelect.value)) {
        showError(serviceSelect, 'Selecione um procedimento válido.');
        return;
      }
      if (!allowedFuelTypes.has(fuelType.value)) {
        showError(fuelType, 'Selecione uma motorização válida.');
        return;
      }
      if (!allowedUrgencies.has(urgency.value)) {
        showError(urgency, 'Selecione um prazo válido.');
        return;
      }
      if (!desiredDateInput.value) {
        showError(desiredDateInput, 'Selecione a data desejada.');
        return;
      }
      const today = new Date();
      const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      if (desiredDateInput.value < localToday) {
        showError(desiredDateInput, 'Selecione uma data igual ou posterior a hoje.');
        return;
      }
      if (additionalNotes.length > 500 || /[<>]/.test(additionalNotes) || /[\u0000-\u001F\u007F]/.test(additionalNotes)) {
        showError(additionalNotesInput, 'Use até 500 caracteres nas observações, sem < ou >.');
        return;
      }

      const whatsappNumber = '5562992985857';

      let msg = `*Olá, equipe Matrix Rodas e Pneus!*\n`;
      msg += `Gostaria de solicitar um agendamento pelo site:\n\n`;
      msg += `*Veículo:* ${carModel}\n`;
      msg += `*Procedimento:* ${serviceSelect.value}\n`;
      msg += `*Motor/Combustível:* ${fuelType.value}\n`;
      msg += `*Prazo Desejado:* ${urgency.value}\n`;
      msg += `*Data Desejada:* ${desiredDateInput.value.split('-').reverse().join('/')}\n`;

      if (additionalNotes) {
        msg += `*Observações:* ${additionalNotes}\n`;
      }

      msg += `\nAguardo o retorno de vocês com os valores e disponibilidade. Obrigado!`;

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});


// Tema: lê preferência salva, aplica body.dark-mode e salva nova escolha.
document.addEventListener('DOMContentLoaded', () => {
  const themeButton = document.getElementById('theme-toggle');
  if (!themeButton) return;

  const applyTheme = (dark) => {
    document.body.classList.toggle('dark-mode', dark);
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
    themeButton.innerHTML = dark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Modo claro</span>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Modo escuro</span>';
  };

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('matrix-theme'); } catch (error) {}
  applyTheme(savedTheme === 'dark');

  themeButton.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-mode');
    applyTheme(dark);
    try { localStorage.setItem('matrix-theme', dark ? 'dark' : 'light'); } catch (error) {}
  });
});
