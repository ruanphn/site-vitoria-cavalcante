/* ==========================================================================
   INTERATIVIDADE E LOGICA - VITÓRIA CAVALCANTE ADVOCACIA
   Vanilla JS ES6 - Leve, Sem Dependências e de Alta Performance
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeaderScroll();
    initMobileMenu();
    initLaborCalculators();
    initWhatsappWidget();
});

/* ==========================================================================
   0. PRELOADER INTELIGENTE COM ANIMAÇÃO FLIP MELHORADA
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const preloaderContent = document.getElementById('preloader-content');
    const preloaderLogo = document.getElementById('preloader-logo');
    const headerLogoImg = document.querySelector('#nav-logo .logo-img');
    
    if (!preloader || !preloaderLogo || !headerLogoImg) return;
    
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    
    // Bloqueia rolagem durante a introdução
    document.body.style.overflow = 'hidden';
    
    // Passo 1: Fade-in da logo + ativação dos anéis e linha decorativa
    setTimeout(() => {
        preloaderLogo.classList.add('animate-in');
        if (preloaderContent) preloaderContent.classList.add('animate-rings');
    }, 120);
    
    // Passo 2: Disparar transição FLIP da logo para o header
    setTimeout(() => {
        const logoRect = preloaderLogo.getBoundingClientRect();
        const targetRect = headerLogoImg.getBoundingClientRect();
        
        // Centro do logo atual
        const startCX = logoRect.left + logoRect.width / 2;
        const startCY = logoRect.top + logoRect.height / 2;
        // Centro do destino (logo no header)
        const endCX = targetRect.left + targetRect.width / 2;
        const endCY = targetRect.top + targetRect.height / 2;
        
        const scale = targetRect.width / logoRect.width;
        const dx = endCX - startCX;
        const dy = endCY - startCY;
        
        // Desfade dos anéis antes do movimento
        if (preloaderContent) preloaderContent.classList.remove('animate-rings');
        
        // Marcar como transitioning ANTES de aplicar transform
        preloaderLogo.classList.add('transitioning');
        
        // Aplicar em próximo frame para garantir que o CSS de transition está ativo
        requestAnimationFrame(() => {
            preloaderLogo.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
            preloaderLogo.style.opacity = '0';
        });
        
        // Fade out da cortina
        preloader.classList.add('fade-out');
        
        // Revelar logo no header após o movimento terminar
        setTimeout(() => {
            headerLogoImg.style.transition = 'opacity 0.5s ease';
            headerLogoImg.style.opacity = '1';
        }, 500);
        
    }, 1500); // 1.5s de exibição estática imponente no centro
    
    // Passo 3: Liberar página e disparar revelação em cascata
    setTimeout(() => {
        preloader.style.display = 'none';
        document.body.style.overflow = '';
        window.scrollTo(0, 0);
        document.body.classList.add('loaded');
    }, 2300);
}

/* ==========================================================================
   1. CONTROLE DO HEADER (EFEITO SCROLL)
   ========================================================================== */
function initHeaderScroll() {
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   2. MENU MOBILE
   ========================================================================== */
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');

    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   3. CALCULADORA TRABALHISTA INTELIGENTE (LIVE CALCULATIONS)
   ========================================================================== */
let activeCalcTab = 'rescision';

function switchCalcTab(tabName) {
    activeCalcTab = tabName;
    
    // Elementos de Navegação e Painéis
    const tabRescision = document.getElementById('tab-rescision');
    const tabOvertime = document.getElementById('tab-overtime');
    const panelRescision = document.getElementById('panel-rescision');
    const panelOvertime = document.getElementById('panel-overtime');
    
    if (tabName === 'rescision') {
        tabRescision.classList.add('active');
        tabOvertime.classList.remove('active');
        panelRescision.classList.add('active');
        panelOvertime.classList.remove('active');
    } else {
        tabRescision.classList.remove('active');
        tabOvertime.classList.add('active');
        panelRescision.classList.remove('active');
        panelOvertime.classList.add('active');
    }
}

function initLaborCalculators() {
    // Inputs de Rescisão
    const rescSalary = document.getElementById('rescision-salary');
    const rescReason = document.getElementById('rescision-reason');
    const rescMonths = document.getElementById('rescision-months');
    const rescDays = document.getElementById('rescision-days');
    
    // Inputs de Horas Extras
    const extraSalary = document.getElementById('overtime-salary');
    const extraJourney = document.getElementById('overtime-journey');
    const extraHours = document.getElementById('overtime-hours');
    const extraPercent = document.getElementById('overtime-percentage');
    
    // Eventos para recálculo automático em tempo real
    [rescSalary, rescReason, rescMonths, rescDays].forEach(input => {
        if (input) {
            input.addEventListener('input', calculateRescision);
            input.addEventListener('change', calculateRescision);
        }
    });

    [extraSalary, extraJourney, extraHours, extraPercent].forEach(input => {
        if (input) {
            input.addEventListener('input', calculateOvertime);
            input.addEventListener('change', calculateOvertime);
        }
    });

    // Botões de Compartilhamento no WhatsApp
    const btnRescision = document.getElementById('btn-share-rescision');
    const btnOvertime = document.getElementById('btn-share-overtime');
    
    if (btnRescision) btnRescision.addEventListener('click', shareRescisionToWhatsApp);
    if (btnOvertime) btnOvertime.addEventListener('click', shareOvertimeToWhatsApp);

    // Executa os cálculos iniciais padrões
    calculateRescision();
    calculateOvertime();
}

// Formatação Monetária Padrão Real Brasileiro (R$)
function formatBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// LÓGICA DO SIMULADOR DE RESCISÃO
let calculatedRescisionData = {};

function calculateRescision() {
    const salary = parseFloat(document.getElementById('rescision-salary').value) || 0;
    const reason = document.getElementById('rescision-reason').value;
    const months = parseInt(document.getElementById('rescision-months').value) || 0;
    const days = parseInt(document.getElementById('rescision-days').value) || 0;
    
    // Variáveis trabalhistas locais
    let saldoSalario = 0;
    let feriasProporcionais = 0;
    let tercoFerias = 0;
    let decimoTerceiro = 0;
    let multaFGTS = 0;
    
    // 1. Saldo de Salário (Dias Trabalhados)
    saldoSalario = (salary / 30) * Math.min(days, 30);
    
    // Direitos de acordo com a modalidade jurídica
    if (reason === 'unjustified') {
        // Demissão sem justa causa: Direito a tudo
        feriasProporcionais = (salary / 12) * Math.min(months, 12);
        tercoFerias = feriasProporcionais / 3;
        decimoTerceiro = (salary / 12) * Math.min(months, 12);
        
        // FGTS estimado: depósito mensal de 8% vezes os meses trabalhados no ano
        const fgtsAcumulado = salary * 0.08 * Math.max(months, 1);
        multaFGTS = fgtsAcumulado * 0.40;
        
        document.getElementById('row-fgts-multa').style.display = 'flex';
    } else if (reason === 'resignation') {
        // Pedido de demissão: Saldo de salário, 13º proporcional, Férias + 1/3. Sem multa FGTS.
        feriasProporcionais = (salary / 12) * Math.min(months, 12);
        tercoFerias = feriasProporcionais / 3;
        decimoTerceiro = (salary / 12) * Math.min(months, 12);
        multaFGTS = 0;
        
        document.getElementById('row-fgts-multa').style.display = 'none';
    } else if (reason === 'justified') {
        // Demissão com justa causa: Apenas saldo de salário e férias vencidas (não simulamos vencidas)
        feriasProporcionais = 0;
        tercoFerias = 0;
        decimoTerceiro = 0;
        multaFGTS = 0;
        
        document.getElementById('row-fgts-multa').style.display = 'none';
    }
    
    const totalFerias = feriasProporcionais + tercoFerias;
    const totalRescision = saldoSalario + totalFerias + decimoTerceiro + multaFGTS;
    
    // Atualiza o DOM
    document.getElementById('res-saldo-salario').textContent = formatBRL(saldoSalario);
    document.getElementById('res-ferias').textContent = formatBRL(totalFerias);
    document.getElementById('res-decimo').textContent = formatBRL(decimoTerceiro);
    document.getElementById('res-fgts').textContent = formatBRL(multaFGTS);
    document.getElementById('res-total-rescision').textContent = formatBRL(totalRescision);
    
    // Salva estado para envio do WhatsApp
    calculatedRescisionData = {
        salary: salary,
        reasonText: reason === 'unjustified' ? 'Demissão Sem Justa Causa' : (reason === 'resignation' ? 'Pedido de Demissão' : 'Demissão Com Justa Causa'),
        months: months,
        days: days,
        total: totalRescision
    };
}

function shareRescisionToWhatsApp() {
    const text = `Olá Dra. Vitória Cavalcante!\n\nRealizei uma simulação de *Rescisão Trabalhista* no seu site e gostaria de agendar uma consulta para validar meus direitos.\n\n*Dados da Simulação:*\n- Salário Mensal: ${formatBRL(calculatedRescisionData.salary)}\n- Tipo de Rescisão: ${calculatedRescisionData.reasonText}\n- Meses Trabalhados (Ano): ${calculatedRescisionData.months}\n- Dias Trabalhados (Último Mês): ${calculatedRescisionData.days}\n- *Total Estimado das Verbas: ${formatBRL(calculatedRescisionData.total)}*\n\nComo podemos proceder com a análise formal?`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/5585998635905?text=${encodedText}`, '_blank');
}

// LÓGICA DO SIMULADOR DE HORAS EXTRAS
let calculatedOvertimeData = {};

function calculateOvertime() {
    const salary = parseFloat(document.getElementById('overtime-salary').value) || 0;
    const journey = parseInt(document.getElementById('overtime-journey').value) || 220;
    const hours = parseFloat(document.getElementById('overtime-hours').value) || 0;
    const percent = parseFloat(document.getElementById('overtime-percentage').value) || 50;
    
    // Cálculos trabalhistas locais
    const valorHoraComum = salary / journey;
    const adicionalMultiplicador = 1 + (percent / 100);
    const valorHoraExtra = valorHoraComum * adicionalMultiplicador;
    const totalExtras = valorHoraExtra * hours;
    
    // Atualiza o DOM
    document.getElementById('res-hora-comum').textContent = formatBRL(valorHoraComum);
    document.getElementById('res-hora-extra').textContent = formatBRL(valorHoraExtra);
    document.getElementById('res-subtotal-extras').textContent = formatBRL(totalExtras);
    document.getElementById('res-total-overtime').textContent = formatBRL(totalExtras);
    
    // Salva estado para envio do WhatsApp
    calculatedOvertimeData = {
        salary: salary,
        journey: journey,
        hours: hours,
        percent: percent,
        total: totalExtras
    };
}

function shareOvertimeToWhatsApp() {
    const text = `Olá Dra. Vitória Cavalcante!\n\nRealizei uma simulação de *Horas Extras* no seu site e gostaria de agendar um atendimento para verificar a regularidade dos meus pagamentos.\n\n*Dados da Simulação:*\n- Salário Base: ${formatBRL(calculatedOvertimeData.salary)}\n- Jornada Mensal: ${calculatedOvertimeData.journey}h\n- Quantidade de Extras: ${calculatedOvertimeData.hours} horas\n- Adicional Aplicado: ${calculatedOvertimeData.percent}%\n- *Total Adicional Estimado: ${formatBRL(calculatedOvertimeData.total)}*\n\nComo podemos proceder com a verificação?`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/5585998635905?text=${encodedText}`, '_blank');
}


/* ==========================================================================
/* ==========================================================================
   5. ACORDEÃO DO FAQ (DÚVIDAS FREQUENTES) - LEGACY
   ========================================================================== */
function toggleFaqCard(element) {
    // Fecha outros FAQs abertos
    const faqContainer = element.closest('.faq-container');
    const cards = faqContainer.querySelectorAll('.faq-card');
    
    cards.forEach(card => {
        if (card !== element) {
            card.classList.remove('active');
        }
    });
    
    // Alterna o FAQ clicado
    element.classList.toggle('active');
}

/* ==========================================================================
   6. NOVO ACORDEÃO DO FAQ (VERSÃO MODERNA COM ANIMAÇÃO SUAVE)
   ========================================================================== */
function toggleFaq(button) {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Fecha todos os itens abertos (comportamento sanfona)
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Se o item clicado não estava aberto, abra-o
    if (!isOpen) {
        item.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
    }
}

/* ==========================================================================
   7. WIDGET FLUTUANTE DE ATENDIMENTO DO WHATSAPP (PREMIUM)
   ========================================================================== */
function initWhatsappWidget() {
    const widget = document.getElementById('whatsapp-widget');
    const trigger = document.getElementById('whatsapp-btn-trigger');
    const chatBox = document.getElementById('whatsapp-chat-box');
    const bubble = document.getElementById('whatsapp-bubble');
    
    if (!widget || !trigger || !chatBox) return;
    
    widget.classList.add('whatsapp-hidden');
    let whatsappRevealed = false;

    const revealWhatsappButton = () => {
        if (whatsappRevealed) return;
        whatsappRevealed = true;
        widget.classList.remove('whatsapp-hidden');
        widget.classList.add('whatsapp-visible');
        window.removeEventListener('scroll', onScrollReveal);

        setTimeout(() => {
            if (!chatBox.classList.contains('open') && bubble) {
                bubble.classList.add('show');
            }
        }, 4000);

        setTimeout(() => {
            if (bubble) {
                bubble.classList.remove('show');
            }
        }, 12000);
    };

    const onScrollReveal = () => {
        if (window.scrollY > 100) {
            revealWhatsappButton();
        }
    };

    window.addEventListener('scroll', onScrollReveal, { passive: true });
}

function toggleWhatsappChat(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const chatBox = document.getElementById('whatsapp-chat-box');
    const bubble = document.getElementById('whatsapp-bubble');
    const badge = document.querySelector('.whatsapp-btn-trigger .notification-badge');
    
    if (!chatBox) return;
    
    const isOpen = chatBox.classList.contains('open');
    if (isOpen) {
        chatBox.classList.remove('open');
    } else {
        chatBox.classList.add('open');
        if (bubble) bubble.classList.remove('show');
        if (badge) badge.style.display = 'none'; // Some após a primeira interação
        
        // Foca no botão principal de enviar mensagem
        const sendBtn = document.querySelector('.btn-whatsapp-chat');
        if (sendBtn) {
            setTimeout(() => sendBtn.focus(), 150);
        }
    }
}

function closeWhatsappBubble(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const bubble = document.getElementById('whatsapp-bubble');
    if (bubble) {
        bubble.classList.remove('show');
    }
}

function recordWhatsappClick() {
    const chatBox = document.getElementById('whatsapp-chat-box');
    if (chatBox) {
        // Fecha a janela do chat flutuante 1s após o clique de redirecionamento
        setTimeout(() => {
            chatBox.classList.remove('open');
        }, 1000);
    }
}
