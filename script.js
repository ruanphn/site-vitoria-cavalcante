/* ==========================================================================
   INTERATIVIDADE E LOGICA - VITÓRIA CAVALCANTE ADVOCACIA
   Vanilla JS ES6 - Leve, Sem Dependências e de Alta Performance
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initLaborCalculators();
    initWizardDiagnostic();
});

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
    window.open(`https://wa.me/5585999999999?text=${encodedText}`, '_blank');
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
    window.open(`https://wa.me/5585999999999?text=${encodedText}`, '_blank');
}


/* ==========================================================================
   4. DIAGNÓSTICO LEGAL INTELIGENTE (MULTI-STEP WIZARD)
   ========================================================================== */
let wizardState = {
    currentStep: 1,
    profile: '',       // 'empresa' ou 'fisica'
    need: '',          // dor selecionada no passo 2
    name: '',
    whatsapp: '',
    email: ''
};

function selectWizardOption(step, value) {
    if (step === 1) {
        wizardState.profile = value;
        
        // Reset do passo 2
        wizardState.need = '';
        
        // Marca visualmente a opção escolhida no passo 1
        const step1Panel = document.getElementById('step-panel-1');
        const options = step1Panel.querySelectorAll('.option-btn');
        options.forEach(opt => opt.classList.remove('selected'));
        
        const selectedIndex = value === 'empresa' ? 0 : 1;
        options[selectedIndex].classList.add('selected');
        
        // Popula dinamicamente o passo 2 com base no perfil
        populateStep2Options();
        
        // Avança de passo automaticamente para melhor usabilidade
        setTimeout(nextWizardStep, 300);
    } else if (step === 2) {
        wizardState.need = value;
        
        // Marca visualmente a opção escolhida no passo 2
        const step2Panel = document.getElementById('step-panel-2');
        const options = step2Panel.querySelectorAll('.option-btn');
        options.forEach(opt => {
            const spanText = opt.querySelector('span').textContent;
            if (spanText === value) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });
        
        setTimeout(nextWizardStep, 300);
    }
}

function populateStep2Options() {
    const container = document.getElementById('options-step-2');
    container.innerHTML = ''; // Limpa anterior
    
    let options = [];
    
    if (wizardState.profile === 'empresa') {
        options = [
            {
                label: 'Blindagem de Contratos',
                desc: 'Acordos com parceiros, prestadores de serviços e termos digitais.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
            },
            {
                label: 'Prevenção de Processos Trabalhistas',
                desc: 'Auditoria de folhas de pagamento, jornada e adequações de cargos.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"></line><line x1="5" y1="7" x2="19" y2="7"></line><path d="M5 7c0 4 3 6 7 6s7-2 7-6"></path><path d="M17 21H7a2 2 0 0 1-2-2V7h14v12a2 2 0 0 1-2 2z"></path></svg>`
            },
            {
                label: 'Consultoria Mensal Completa',
                desc: 'Suporte jurídico recorrente estratégico de partido.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`
            },
            {
                label: 'Outros Desafios Corporativos',
                desc: 'Marcas, patentes, governança corporativa e conformidades.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
            }
        ];
    } else {
        options = [
            {
                label: 'Análise de Direitos Trabalhistas',
                desc: 'Verificar se verbas rescisórias ou adicionais estão pendentes.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"></line><line x1="5" y1="7" x2="19" y2="7"></line><path d="M5 7c0 4 3 6 7 6s7-2 7-6"></path><path d="M17 21H7a2 2 0 0 1-2-2V7h14v12a2 2 0 0 1-2 2z"></path></svg>`
            },
            {
                label: 'Regularização de Vínculo CLT',
                desc: 'Trabalhava sem carteira assinada, como PJ sob regras CLT, etc.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`
            },
            {
                label: 'Análise de Contrato de Trabalho',
                desc: 'Avaliação jurídica e revisão de termos contratuais propostos.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
            },
            {
                label: 'Esclarecimento de Dúvidas Gerais',
                desc: 'Problemas de assédio, justa causa, rescisão indireta ou suspensões.',
                icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
            }
        ];
    }
    
    options.forEach(opt => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'option-btn';
        if (wizardState.need === opt.label) {
            optionBtn.classList.add('selected');
        }
        optionBtn.onclick = () => selectWizardOption(2, opt.label);
        
        optionBtn.innerHTML = `
            ${opt.icon}
            <span>${opt.label}</span>
            <p style="font-size: 0.8rem; color: var(--color-text-secondary); margin-top: 4px; text-align: center;">${opt.desc}</p>
        `;
        
        container.appendChild(optionBtn);
    });
}

function nextWizardStep() {
    if (wizardState.currentStep === 1) {
        if (!wizardState.profile) {
            alert('Por favor, selecione seu perfil de atendimento para prosseguir.');
            return;
        }
        wizardState.currentStep = 2;
        updateWizardUI();
    } else if (wizardState.currentStep === 2) {
        if (!wizardState.need) {
            alert('Por favor, selecione sua necessidade jurídica principal.');
            return;
        }
        wizardState.currentStep = 3;
        updateWizardUI();
    } else if (wizardState.currentStep === 3) {
        const nameInput = document.getElementById('diag-name');
        const phoneInput = document.getElementById('diag-whatsapp');
        const emailInput = document.getElementById('diag-email');
        
        wizardState.name = nameInput.value.trim();
        wizardState.whatsapp = phoneInput.value.trim();
        wizardState.email = emailInput.value.trim();
        
        if (!wizardState.name || !wizardState.whatsapp) {
            alert('Por favor, preencha pelo menos seu Nome e WhatsApp de contato.');
            if (!wizardState.name) nameInput.focus();
            else phoneInput.focus();
            return;
        }
        
        wizardState.currentStep = 4;
        generateDiagnosticOutput();
        updateWizardUI();
    }
}

function prevWizardStep() {
    if (wizardState.currentStep > 1 && wizardState.currentStep <= 3) {
        wizardState.currentStep -= 1;
        updateWizardUI();
    }
}

function updateWizardUI() {
    // Altera visibilidade dos painéis
    for (let i = 1; i <= 3; i++) {
        const panel = document.getElementById(`step-panel-${i}`);
        if (i === wizardState.currentStep) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
        }
    }
    
    // Painel Final
    const finalPanel = document.getElementById('step-panel-final');
    if (wizardState.currentStep === 4) {
        finalPanel.classList.add('active');
        document.getElementById('wizard-buttons').style.display = 'none';
        document.getElementById('wizard-bar').style.width = '100%';
        document.getElementById('current-step-num').textContent = 'Concluído';
        document.getElementById('step-ind').style.color = 'var(--color-bronze)';
    } else {
        finalPanel.classList.remove('active');
        document.getElementById('wizard-buttons').style.display = 'flex';
        
        // Atualiza botões
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');
        
        btnPrev.style.visibility = wizardState.currentStep > 1 ? 'visible' : 'hidden';
        btnNext.textContent = wizardState.currentStep === 3 ? 'Gerar Diagnóstico' : 'Avançar';
        
        // Barra de progresso
        const progressWidth = (wizardState.currentStep / 3) * 100;
        document.getElementById('wizard-bar').style.width = `${progressWidth}%`;
        document.getElementById('current-step-num').textContent = wizardState.currentStep;
    }
}

function generateDiagnosticOutput() {
    const outputEl = document.getElementById('diagnostic-output-text');
    const ctaBtn = document.getElementById('btn-whatsapp-diag-cta');
    
    let diagnosis = '';
    
    if (wizardState.profile === 'empresa') {
        if (wizardState.need === 'Blindagem de Contratos') {
            diagnosis = `Olá ${wizardState.name}. Para organizações e startups, contratos genéricos ou baixados da internet representam uma falha legal séria. Vulnerabilidades nos direitos de propriedade intelectual, multas contratuais abusivas e ausência de cláusulas de proteção de dados (LGPD) expõem seu caixa financeiro. Recomenda-se realizar uma auditoria e a blindagem imediata desses acordos comerciais.`;
        } else if (wizardState.need === 'Prevenção de Processos Trabalhistas') {
            diagnosis = `Olá ${wizardState.name}. O passivo trabalhista é um dos maiores gargalos corporativos no Brasil. Uma adequação e reestruturação interna preventiva de jornada de trabalho, revisão da folha de pagamentos e análise de contratações de freelancers ou prestadores PJ diminuem exponencialmente riscos judiciais. Agir de forma preventiva blinda o seu caixa comercial.`;
        } else if (wizardState.need === 'Consultoria Mensal Completa') {
            diagnosis = `Olá ${wizardState.name}. O suporte jurídico recorrente de partido (assessoria corporativa mensal) é a solução mais econômica para empresas em crescimento. Ter pareceres ágeis nas tomadas de decisão de demissões estratégicas, notificações ou contratos poupa recursos expressivos se comparados a contratações judiciais de emergência.`;
        } else {
            diagnosis = `Olá ${wizardState.name}. Os desafios em estruturar novas parcerias comerciais, registro de ativos e adequações exigem atenção minuciosa com profissionais habilitados para traçar conformidade regulatória sólida para a sua empresa.`;
        }
    } else { // Pessoa Física
        if (wizardState.need === 'Análise de Direitos Trabalhistas') {
            diagnosis = `Olá ${wizardState.name}. O não pagamento correto de verbas em demissões é extremamente recorrente. Seus cálculos de rescisão precisam ser analisados detalhadamente considerando folha de pagamentos retroativa, adicionais (como insalubridade, periculosidade ou noturno) e integralização de FGTS. Nossos consultores irão lhe guiar para resguardar a justiça do seu trabalho.`;
        } else if (wizardState.need === 'Regularização de Vínculo CLT') {
            diagnosis = `Olá ${wizardState.name}. A contratação de prestadores PJ ou autônomos que realizam tarefas sob condições CLT (subordinação, salário regular, horário fixo e cumprimento pessoal de tarefas) configura fraude trabalhista. Você poderá ter direito ao reconhecimento judicial do vínculo CLT, resgatando direitos retroativos de FGTS, férias, 13º e aviso prévio.`;
        } else if (wizardState.need === 'Análise de Contrato de Trabalho') {
            diagnosis = `Olá ${wizardState.name}. Antes de formalizar o ingresso em uma empresa, revisar cláusulas de confidencialidade, exclusividade, não concorrência e metas de bônus evita dores de cabeça futuras e assegura direitos compatíveis com o cargo assumido.`;
        } else {
            diagnosis = `Olá ${wizardState.name}. Dúvidas relacionadas a assédio no ambiente laboral, atraso sistemático de salários ou rescisão indireta requerem uma escuta técnica atenciosa para mapearmos a melhor estratégia de proteção aos seus direitos fundamentais.`;
        }
    }
    
    outputEl.textContent = diagnosis;
    
    // Atualiza o comportamento de clique do WhatsApp CTA com texto formatado
    ctaBtn.onclick = () => {
        const text = `Olá Dra. Vitória Cavalcante!\n\nConcluí a *Triagem Inteligente* no seu site e gostaria de iniciar minha consulta personalizada.\n\n*Meus Dados:*\n- Nome: ${wizardState.name}\n- Tipo de Perfil: ${wizardState.profile === 'empresa' ? 'Empresa / Corporativo' : 'Pessoa Física / Trabalhador'}\n- Área de Necessidade: ${wizardState.need}\n- E-mail: ${wizardState.email || 'Não informado'}\n\n*Direcionamento Preliminar Recebido:*\n"${diagnosis}"\n\nComo podemos agendar o atendimento oficial?`;
        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/5585999999999?text=${encodedText}`, '_blank');
    };
}


/* ==========================================================================
   5. ACORDEÃO DO FAQ (DÚVIDAS FREQUENTES)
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
