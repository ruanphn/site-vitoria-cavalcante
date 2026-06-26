# Memorial de Desenvolvimento - Website Vitória Cavalcante dos Santos

Este documento registra a memória do projeto, decisões técnicas, escolhas de design e funcionalidades implementadas no website profissional da advogada **Vitória Cavalcante dos Santos** (OAB/CE 50.924) até o presente momento.

---

## 📅 Histórico de Desenvolvimento (2026-06-01)

### 1. Etapa de Planejamento e Alinhamento
*   **Coleta de Dados:** Levantamento e validação dos dados profissionais oficiais da advogada (Nome completo, OAB/CE 50.924, Seccional Ceará).
*   **Estudo de Identidade (Linktree):** Análise do perfil do Linktree oficial. Identificamos uma estética minimalista elegante baseada em tons de bronze terroso, bege e preto.
*   **Definição do Conceito Visual:**
    *   Substituição da proposta inicial de cores cibernéticas escuras (obsidiana e ciano neon) por um design system corporativo quente, leve e extremamente profissional que combina perfeitamente com a imagem da advogada.
    *   Uso de off-white quente no fundo para evitar fadiga visual e transmitir sofisticação.
    *   Definição de uma área estrutural de imagem de perfil real na seção "Sobre" apontada para `assets/vitoria.png`, equipada com um sistema inteligente de fallback (caso a imagem não seja encontrada, o site renderiza uma bela silhueta vetorizada sem quebrar o layout).

### 2. Implementação do Design System (`style.css`)
*   **Paleta Champagne & Bronze configurada:**
    *   `Champagne Sand (#f9f7f4)` como cor de fundo dominante.
    *   `Warm Bronze / Antique Gold (#a38a6d)` como cor para destaques, links e botões de chamada primária (CTA).
    *   `Deep Obsidian-Chocolate (#221c17)` para a tipografia e títulos estruturais, conferindo um contraste suave de alto padrão.
    *   `Soft Alabaster (rgba(255,255,255,0.8))` com desfoque de fundo (*backdrop-filter*) nos cards flutuantes.
*   **Tipografia premium importada via Google Fonts:**
    *   `Outfit` (para títulos e chamadas principais).
    *   `Plus Jakarta Sans` (para parágrafos, inputs e tabelas).
*   **Micro-animações e responsividade:** Configuração de transições fluidas no hover dos cards e botões, além de adaptação responsiva para visualização fluida em dispositivos móveis e desktops de grande escala.

### 3. Estruturação Semântica do Conteúdo (`index.html`)
*   Desenvolvimento de uma arquitetura limpa de página única (Single-Page) otimizada para SEO:
    *   **Header:** Barra de navegação transparente com efeito de desfoque e menu hambúrguer para mobile.
    *   **Hero Section:** Chamada de alto impacto focada no lema da profissional (*"Segurança para quem contrata, Justiça para quem trabalha"*).
    *   **Painel de Trust/Stats:** Números e métricas de conversão.
    *   **Áreas de Atuação:** Cards responsivos com ícones SVG nativos e leves para Direito Trabalhista, Contratual e Consultoria Empresarial.
    *   **Calculadora Trabalhista:** Seção dedicada com abas dinâmicas para simular rescisões e horas extras.
    *   **Diagnóstico Jurídico Rápido:** Assistente interativo para triagem de leads.
    *   **Sobre Mim:** Área dedicada para a foto e a mensagem oficial de apresentação.
    *   **FAQ Accordion:** Seção de dúvidas comuns sobre a CLT e relações comerciais de forma interativa.
    *   **Footer:** Rodapé institucional com canais de comunicação, redes sociais e notas de registro da OAB.

### 4. Desenvolvimento da Lógica de Negócios e Interatividade (`script.js`)
*   **Lógica de Cálculos Trabalhistas:**
    *   *Simulador de Rescisão:* Projeta valores reais de saldo salarial, décimo terceiro e férias proporcionais mais o terço constitucional. Adapta as verbas de acordo com o tipo de desligamento.
    *   *Simulador de Horas Extras:* Projeta o valor exato da hora comum e da hora extra (com 50% ou 100%) conforme a jornada de trabalho semanal.
    *   *WhatsApp Lead System:* Ambas as calculadoras possuem botões que estruturam os dados simulados e abrem diretamente o WhatsApp da Dra. Vitória com a mensagem já pré-preenchida, permitindo ao usuário agendar um atendimento formal baseado nas estimativas calculadas.
*   **Wizard de Triagem de Leads:**
    *   Assistente dinâmico de 3 etapas que filtra perguntas de acordo com o perfil (Empresa vs. Pessoa Física).
    *   Preenchimento seguro de contatos e geração de pré-diagnóstico textual na tela em tempo real.
    *   Botão final de encaminhamento dos dados de triagem diretamente para o chat profissional de atendimento.
*   **Lógica de Efeitos e Acordeão:** Alternâncias dinâmicas e transições suaves do menu mobile, efeitos de cor na barra de navegação ao rolar e expansão de sanfonas de FAQ.

### 5. Otimização de Conversão e Elementos de Resposta Direta (2026-06-26)
*   **Foco em Dores nas Especialidades:** Os cards de especialidades (Direito Trabalhista, Contratual e Consultoria) foram enriquecidos com listas visuais (bullets com checkmark) destacando as dores mais comuns resolvidas (cálculo de rescisão errado, assédio, vínculo PJ, etc.), conectando imediatamente com as necessidades do usuário.
*   **Remoção do Diagnóstico Jurídico:** O bloco da ferramenta interativa de diagnóstico (triagem de leads) foi inteiramente removido do layout e seus pontos de acesso no header e footer foram redirecionados para a nova seção informativa, reduzindo a complexidade do site.
*   **Adição de Seção "Como Funciona":** Nova seção estruturada em 4 passos numerados que esclarecem o fluxo de atendimento da Dra. Vitória, reduzindo a ansiedade do usuário e guiando-o rumo à consulta.
*   **Banner de CTA Intermediário:** Inserção de uma chamada para ação direta entre a seção de especialidades e a calculadora trabalhista, ampliando as chances de contato de leads menos propensos a usar simuladores.
*   **Widget Flutuante do WhatsApp:** Implementado botão flutuante persistente no canto inferior direito com animação sutil de pulsação, permitindo contato instantâneo a partir de qualquer ponto da rolagem da página.
*   **Ajustes de Design System:** Estilos adicionados de forma limpa em `style.css` utilizando as variáveis e gradientes originais do projeto, mantendo a consistência visual Champagne & Bronze.

---

### 6. Atualização Visual Premium e Animação de Carregamento (2026-06-26)
*   **Segmentação da Logomarca:** Desmembramento em versões transparentes de alta qualidade (`logo_text.png` horizontal para o cabeçalho e `logo_emblem.png` para o monograma) para obter leitura cristalina e aplicação responsiva.
*   **Transição de Carregamento Inteligente (FLIP Preloader):** Implementação de animação de tela cheia que centraliza o logotipo (em tamanho maior de 300px para maior imponência inicial) e, após o carregamento, desloca-o suavemente com escala para encaixar exatamente na posição final do cabeçalho, desbloqueando a rolagem do site com revelação em cascata.
*   **Foto do Hero com Fusão em Degradê:** Substituição da escultura central no Hero pela foto profissional da advogada no lado direito, ampliada para `480px` de largura máxima para maior destaque. Aplicação de um degradê suave em CSS (`linear-gradient` com pseudo-elemento) atuando estritamente na borda esquerda, mesclando a imagem de estúdio ao bloco de texto sem atenuar o topo, a direita ou o rodapé da foto.
*   **Lapidação Visual Premium:** Aplicação de efeito de vidro (glassmorphism) nos selos de OAB/Inscrição e pílulas legais, além de uma borda dourada gradiente brilhante e animada nos cards de atuação ao passar o mouse (hover).

---

## 🛠️ Próximos Passos Recomendados

1.  **Publicação Web:**
    *   Efetuar a publicação em plataformas gratuitas/leves de hospedagem estática (Netlify, Vercel ou GitHub Pages) para tornar a página de fácil acesso ao público e a clientes.

