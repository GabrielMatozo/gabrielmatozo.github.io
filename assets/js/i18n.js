(() => {
  'use strict';

  const LANG_KEY = 'portfolio-lang';
  const DEFAULT_LANG = 'pt';
  const HTML_LANG_MAP = { pt: 'pt-BR', en: 'en', es: 'es' };

  const translations = {
    pt: {
      meta_title: 'Gabriel Matozo | Backend Python, Cibersegurança e Prevenção a Fraudes',
      meta_description: 'Gabriel Matozo: Desenvolvedor Backend em Python, Cibersegurança, Prevenção a Fraudes, Triagem Forense e Resposta a Incidentes (CSIRT).',
      meta_404_title: '404 | Página não encontrada | Gabriel Matozo',

      skip_link: 'Pular para o conteúdo',
      nav_primary_aria: 'Navegação principal',
      nav_footer_aria: 'Navegação do rodapé',
      aria_open_menu: 'Abrir menu',
      aria_close_menu: 'Fechar menu',
      aria_open_cmd: 'Abrir paleta de comandos',
      aria_select_lang: 'Selecionar idioma',
      aria_toggle_theme: 'Alternar tema',
      aria_back_to_top: 'Voltar ao topo',
      aria_blueprint: 'Resumo técnico',
      aria_blueprint_layers: 'Áreas de atuação',

      nav_work: 'Atuação',
      nav_projects: 'Projetos',
      nav_experience: 'Experiência',
      nav_skills: 'Competências',
      nav_contact: 'Contato',
      cmd_button_label: 'Buscar',

      hero_status: 'Indaiatuba, SP | Remoto ou Híbrido',
      hero_role: 'Backend em Python e Cibersegurança para sistemas antifraude.',
      hero_lead: 'Trabalho há mais de 4 anos no mercado financeiro (e mais de 5 anos em TI). Passei 3 anos investigando fraudes, conduzindo triagem forense e atuando em CSIRT, e hoje desenvolvo as APIs em Python que bancos usam na gestão de produtos antifraude.',
      hero_cta_cv: 'Baixar CV (PDF)',
      hero_cta_contact: 'Entrar em contato',
      hero_cta_work: 'Ver atuação',
      action_copy: 'copiar',
      action_copied: 'copiado!',
      toast_copied: 'E-mail copiado.',

      bp_header: 'Resumo técnico',
      bp_badge: 'Python | Segurança | SQL',
      bp_l1_title: 'Backend Python (Atual)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'Desenvolvimento e manutenção das APIs REST em Python usadas por bancos na gestão de produtos antifraude, com testes automatizados, Docker e pipelines de CI/CD.',
      bp_l2_title: 'Investigação, Forense e CSIRT',
      bp_l2_sub: 'Análise de logs, SQL, hashes MD5, dumps de memória, VirusTotal',
      bp_l2_detail: 'Triagem forense remota em máquinas suspeitas para coletar histórico, hashes MD5 e dumps de memória, enriquecer IoCs no VirusTotal e diferenciar invasões reais de tentativas de autofraude.',
      bp_l3_title: 'Riscos, Compliance e Automação',
      bp_l3_sub: 'BACEN, LGPD, scripts em Python, Docker, Linux, LLMs',
      bp_l3_detail: 'Análise de riscos operacionais e cibernéticos, apoio a controles técnicos de BACEN e LGPD, scripts em Python para acelerar investigações e automações com IA e LLMs.',
      stat_exp_label: 'Setor financeiro',
      stat_it_label: 'Experiência em TI',
      stat_years_unit: 'anos',

      work_title: 'Atuação',
      work_subtitle: 'Experiência prática em APIs antifraude, resposta a incidentes e análise de riscos no setor financeiro.',
      work_c1_tag: 'Backend Python',
      work_c1_title: 'APIs REST para gestão de produtos antifraude',
      work_c1_text: 'Desenvolvimento e manutenção das APIs em Python (FastAPI e Flask) usadas por bancos na gestão de produtos antifraude. No dia a dia aplico Clean Architecture, SOLID e boas práticas de programação segura, mantendo testes automatizados com Pytest e Gherkin, Docker, Linux e pipelines de CI/CD.',
      work_c2_tag: 'Investigação e Forense',
      work_c2_duration: '3 anos',
      work_c2_title: 'Triagem forense, CSIRT e combate a fraudes',
      work_c2_text: 'Acesso remoto a máquinas suspeitas para localizar artefatos mesmo sem caminho prévio em logs, coletando histórico de navegador, hashes MD5 e dumps de memória, com enriquecimento de IoCs no VirusTotal. Também conduzi entrevistas investigativas e chequei vestígios do sistema (como data de instalação e formatação recente) para diferenciar invasões reais de tentativas de autofraude.',
      work_c3_tag: 'Dados, Riscos e Automação',
      work_c3_title: 'Cruzamento de dados, compliance e automações',
      work_c3_text: 'Análise de logs e cruzamento de dados em SQL para rastrear padrões suspeitos e a origem de ataques, criação de scripts em Python para reduzir tarefas manuais e apoio na adequação técnica a BACEN e LGPD. Também desenvolvo automações em Python com IA e LLMs.',
      chip_selffraud: 'Detecção de Autofraude',
      chip_llms: 'Automação com LLMs',

      projects_title: 'Projetos',
      projects_subtitle: 'Repositórios públicos do meu GitHub atualizados automaticamente.',
      repo_portfolio_desc: 'Portfólio pessoal: site estático HTML/CSS/JS com tema dark/light, i18n PT/EN/ES, acessibilidade WCAG AA e layout responsivo.',
      projects_no_description: 'Sem descrição informada no repositório.',
      projects_note: 'Projetos corporativos ficam em repositórios privados.',
      projects_more: 'Ver repositórios no GitHub',
      projects_demo: 'Demo',
      projects_stars: 'estrelas',
      projects_forks: 'forks',

      experience_title: 'Experiência e formação',
      experience_subtitle: 'Histórico profissional e graduação.',
      exp1_date: 'Nov/2025 - Atual',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Desenvolvedor Backend (Python)',
      exp1_li1: 'Desenvolvimento e manutenção de APIs REST em Python (FastAPI e Flask) para os sistemas usados por bancos na gestão dos produtos antifraude da Topaz, aplicando Clean Architecture, SOLID e boas práticas de programação segura.',
      exp1_li2: 'Implementação e manutenção de testes automatizados com Pytest e Gherkin para garantir estabilidade e confiabilidade nas entregas.',
      exp1_li3: 'Uso de Docker, Linux e pipelines de CI/CD para padronizar ambientes e apoiar deploys seguros.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Analista de Segurança da Informação',
      exp2_li1: 'Investigação de fraudes financeiras e incidentes de segurança (CSIRT), analisando logs dos sistemas antifraude da Topaz e cruzando dados com SQL para identificar padrões suspeitos e a origem dos ataques.',
      exp2_li2: 'Triagem forense em máquinas suspeitas de infecção com acesso remoto para localizar artefatos mesmo sem caminho prévio em logs, coletando histórico de navegador, hashes (MD5) e dumps de memória, enriquecendo IoCs no VirusTotal e repassando evidências ao time especializado de malware.',
      exp2_li3: 'Condução de entrevistas investigativas com usuários e análise de vestígios no sistema (como data de instalação do SO e sinais de formatação recente) para diferenciar invasões reais de tentativas de autofraude.',
      exp2_li4: 'Criação de scripts e automações em Python para agilizar investigações, reduzir tarefas manuais e gerar relatórios de apoio à operação, além de atuar na análise de riscos e adequação técnica ao BACEN e à LGPD.',

      exp3_date: 'Set/2021 - Nov/2022',
      exp3_company: 'iTease Soluções em TI | Indaiatuba, SP',
      exp3_title: 'Analista de Suporte Técnico',
      exp3_li1: 'Administração de servidores, redes (TCP/IP, DNS) e controle de acessos, resolvendo incidentes de média e alta complexidade dentro dos SLAs.',
      exp3_li2: 'Criação de automações para rotinas do ambiente e manutenção da disponibilidade contínua dos serviços.',

      education_heading: 'Formação acadêmica',
      edu_title: 'Bacharelado em Ciência da Computação',
      edu_org: 'Centro Universitário Nossa Senhora do Patrocínio (CEUNSP)',

      skills_title: 'Competências',
      skills_subtitle: 'Tecnologias e áreas de atuação.',
      skills_fraud: 'Fraudes, Ameaças e Forense',
      skills_backend: 'Backend, Dados e Qualidade',
      skills_infra: 'Infraestrutura e Ferramentas',
      skills_languages: 'Idiomas',
      sk_fraud: 'Prevenção a Fraudes Financeiras e Detecção de Autofraude',
      sk_csirt: 'Resposta a Incidentes (CSIRT) e Análise de Logs',
      sk_forensics: 'Triagem Forense (Hashes MD5, Dump de Memória e Histórico)',
      sk_ioc: 'Enriquecimento de IoCs (VirusTotal) e Triagem de Malware',
      sk_risk: 'Análise de Riscos e Adequação Técnica (BACEN e LGPD)',
      sk_arch: 'Clean Architecture, SOLID e Programação Segura',
      sk_sql: 'SQL (extração e cruzamento de dados)',
      sk_tests: 'Testes Automatizados (Pytest e Gherkin)',
      sk_ai: 'Automação de Investigações e Automação com IA e LLMs (Python)',
      sk_cicd: 'Pipelines CI/CD',
      sk_net: 'Redes (TCP/IP, DNS, HTTP/S) e Controle de Acessos',
      sk_pt: 'Português (Nativo)',
      sk_en: 'Inglês (Profissional: leitura técnica avançada e escrita)',
      sk_es: 'Espanhol (Básico)',

      contact_title: 'Contato',
      contact_subtitle: 'Aberto a oportunidades em Prevenção a Fraudes, Cibersegurança, AppSec, Engenharia de Segurança e Backend em Python.',
      contact_email: 'E-mail',
      contact_location: 'Localização',
      contact_location_value: 'Indaiatuba, SP (Remoto ou Híbrido em Campinas e Grande SP)',
      form_name: 'Nome',
      form_email: 'E-mail',
      form_message: 'Mensagem',
      form_submit: 'Enviar mensagem',
      form_sending: 'Enviando...',
      form_success: 'Mensagem enviada com sucesso.',
      form_error: 'Não foi possível enviar. Tente novamente ou escreva diretamente por e-mail.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Paleta de comandos',
      cmd_placeholder: 'Ir para seção, baixar CV, trocar tema...',
      cmd_empty: 'Nenhum comando encontrado.',
      cmd_footer_hint: '↑↓ navegar · Enter selecionar · Esc fechar',
      cmd_copy_email: 'Copiar e-mail (contato.gmatozo@gmail.com)',
      cmd_toggle_theme: 'Alternar tema claro / escuro',
      cmd_cv: 'Baixar CV (PDF)',
      cmd_lang_pt: 'Mudar idioma para Português (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Cambiar idioma a Español (ES)',
      cmd_open_github: 'Abrir GitHub (GabrielMatozo)',
      cmd_open_linkedin: 'Abrir LinkedIn',

      notfound_eyebrow: 'Erro 404',
      notfound_title: 'Página não encontrada',
      notfound_text: 'O endereço solicitado não existe ou foi movido.',
      notfound_cta: 'Voltar para o início'
    },

    en: {
      meta_title: 'Gabriel Matozo | Python Backend, Cybersecurity and Fraud Prevention',
      meta_description: 'Gabriel Matozo: Python Backend Developer, Cybersecurity, Financial Fraud Prevention, Forensic Triage, and Incident Response (CSIRT).',
      meta_404_title: '404 | Page not found | Gabriel Matozo',

      skip_link: 'Skip to content',
      nav_primary_aria: 'Primary navigation',
      nav_footer_aria: 'Footer navigation',
      aria_open_menu: 'Open menu',
      aria_close_menu: 'Close menu',
      aria_open_cmd: 'Open command palette',
      aria_select_lang: 'Select language',
      aria_toggle_theme: 'Toggle theme',
      aria_back_to_top: 'Back to top',
      aria_blueprint: 'Technical summary',
      aria_blueprint_layers: 'Focus areas',

      nav_work: 'Work',
      nav_projects: 'Projects',
      nav_experience: 'Experience',
      nav_skills: 'Skills',
      nav_contact: 'Contact',
      cmd_button_label: 'Search',

      hero_status: 'Indaiatuba, SP | Remote or Hybrid',
      hero_role: 'Python Backend and Cybersecurity for anti-fraud systems.',
      hero_lead: 'I have worked for over 4 years in the financial sector (and over 5 years in IT). After 3 years investigating fraud, running forensic triage, and working in CSIRT, I now build and maintain the Python APIs banks use to manage anti-fraud products.',
      hero_cta_cv: 'Download CV (PDF)',
      hero_cta_contact: 'Get in touch',
      hero_cta_work: 'View work',
      action_copy: 'copy',
      action_copied: 'copied!',
      toast_copied: 'Email copied.',

      bp_header: 'Technical summary',
      bp_badge: 'Python | Security | SQL',
      bp_l1_title: 'Python Backend (Current)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'Development and maintenance of the Python REST APIs banks use to manage anti-fraud products, with automated tests, Docker, and CI/CD pipelines.',
      bp_l2_title: 'Investigation, Forensics & CSIRT',
      bp_l2_sub: 'Log analysis, SQL, MD5 hashes, memory dumps, VirusTotal',
      bp_l2_detail: 'Remote forensic triage on suspected infected machines to collect browser history, MD5 hashes, and memory dumps, enrich IoCs in VirusTotal, and separate real compromises from self-fraud attempts.',
      bp_l3_title: 'Risk, Compliance & Automation',
      bp_l3_sub: 'BACEN, LGPD, Python scripts, Docker, Linux, LLMs',
      bp_l3_detail: 'Operational and cyber risk analysis, technical support for BACEN and LGPD controls, Python scripts that speed up investigations, and AI/LLM automation.',
      stat_exp_label: 'Financial sector',
      stat_it_label: 'Total IT experience',
      stat_years_unit: 'yrs',

      work_title: 'Work',
      work_subtitle: 'Hands-on work across anti-fraud APIs, incident response, and risk analysis in finance.',
      work_c1_tag: 'Python Backend',
      work_c1_title: 'REST APIs for anti-fraud product management',
      work_c1_text: 'Development and maintenance of the Python APIs (FastAPI and Flask) that banks use to operate anti-fraud products. My daily work applies Clean Architecture, SOLID, and secure coding practices alongside Pytest and Gherkin test suites, Docker, Linux, and CI/CD pipelines.',
      work_c2_tag: 'Investigation & Forensics',
      work_c2_duration: '3 years',
      work_c2_title: 'Forensic triage, CSIRT and fraud prevention',
      work_c2_text: 'Remote access to suspected machines to locate artifacts even without a prior trail in logs, collecting browser history, MD5 hashes, and memory dumps, then enriching IoCs in VirusTotal. I also ran investigative interviews and checked OS traces (install date and recent formatting) to tell real intrusions apart from self-fraud attempts.',
      work_c3_tag: 'Data, Risk & Automation',
      work_c3_title: 'Data correlation, compliance and automation',
      work_c3_text: 'Log analysis and SQL data cross-referencing to trace suspicious patterns and attack origins, Python scripts that cut repetitive manual tasks, and technical support for BACEN and LGPD requirements. I also build Python automations with AI and LLMs.',
      chip_selffraud: 'Self-Fraud Detection',
      chip_llms: 'LLM Automation',

      projects_title: 'Projects',
      projects_subtitle: 'Public repositories from my GitHub, updated automatically.',
      repo_portfolio_desc: 'Personal portfolio: static HTML/CSS/JS site with dark/light themes, PT/EN/ES support, WCAG AA contrast, and responsive layout.',
      projects_no_description: 'No description provided in the repository.',
      projects_note: 'Enterprise projects stay in private repositories.',
      projects_more: 'View repositories on GitHub',
      projects_demo: 'Live',
      projects_stars: 'stars',
      projects_forks: 'forks',

      experience_title: 'Experience and education',
      experience_subtitle: 'Work history and degree.',
      exp1_date: 'Nov/2025 - Present',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Backend Developer (Python)',
      exp1_li1: 'Development and maintenance of Python REST APIs (FastAPI and Flask) for systems used by banks to manage Topaz anti-fraud products, applying Clean Architecture, SOLID, and secure coding practices.',
      exp1_li2: 'Implementation and maintenance of automated tests with Pytest and Gherkin for release stability and reliability.',
      exp1_li3: 'Use of Docker, Linux, and CI/CD pipelines to standardize environments and support secure deployments.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Information Security Analyst',
      exp2_li1: 'Investigation of financial fraud and security incidents (CSIRT), reading logs from Topaz anti-fraud systems and cross-referencing data with SQL to trace suspicious patterns and attack origins.',
      exp2_li2: 'Remote forensic triage on suspected infected machines to locate artifacts without prior log paths, collecting browser history, MD5 hashes, and memory dumps, enriching IoCs in VirusTotal, and passing evidence to the malware team.',
      exp2_li3: 'Investigative user interviews and OS trace analysis (install dates and recent formatting signs) to separate genuine compromises from self-fraud attempts.',
      exp2_li4: 'Python scripts and automations to speed up investigations, cut manual work, and produce operational reports, along with risk analysis and technical compliance for BACEN and LGPD.',

      exp3_date: 'Sep/2021 - Nov/2022',
      exp3_company: 'iTease Soluções em TI | Indaiatuba, SP',
      exp3_title: 'Technical Support Analyst',
      exp3_li1: 'Administration of servers, networks (TCP/IP, DNS), and access control, resolving medium and high complexity incidents within SLAs.',
      exp3_li2: 'Automations for routine environment tasks and continuous service availability.',

      education_heading: 'Education',
      edu_title: 'B.S. in Computer Science',
      edu_org: 'Centro Universitário Nossa Senhora do Patrocínio (CEUNSP)',

      skills_title: 'Skills',
      skills_subtitle: 'Technologies and core areas.',
      skills_fraud: 'Fraud, Threats & Forensics',
      skills_backend: 'Backend, Data & Quality',
      skills_infra: 'Infrastructure & Tools',
      skills_languages: 'Languages',
      sk_fraud: 'Financial Fraud Prevention and Self-Fraud Detection',
      sk_csirt: 'Incident Response (CSIRT) and Log Analysis',
      sk_forensics: 'Forensic Triage (MD5 Hashes, Memory Dumps, Browser History)',
      sk_ioc: 'IoC Enrichment (VirusTotal) and Malware Triage',
      sk_risk: 'Risk Analysis and Technical Compliance (BACEN & LGPD)',
      sk_arch: 'Clean Architecture, SOLID, and Secure Coding',
      sk_sql: 'SQL (data extraction and cross-referencing)',
      sk_tests: 'Automated Testing (Pytest & Gherkin)',
      sk_ai: 'Investigation Automation and AI/LLM Automation (Python)',
      sk_cicd: 'CI/CD Pipelines',
      sk_net: 'Networking (TCP/IP, DNS, HTTP/S) and Access Control',
      sk_pt: 'Portuguese (Native)',
      sk_en: 'English (Professional: advanced technical reading and writing)',
      sk_es: 'Spanish (Basic)',

      contact_title: 'Contact',
      contact_subtitle: 'Open to roles in Fraud Prevention, Cybersecurity, AppSec, Security Engineering, and Python Backend.',
      contact_email: 'Email',
      contact_location: 'Location',
      contact_location_value: 'Indaiatuba, SP (Remote or Hybrid in Campinas & Greater SP)',
      form_name: 'Name',
      form_email: 'Email',
      form_message: 'Message',
      form_submit: 'Send message',
      form_sending: 'Sending...',
      form_success: 'Message sent.',
      form_error: 'Could not send message. Please try again or email directly.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Command palette',
      cmd_placeholder: 'Jump to section, download resume, switch theme...',
      cmd_empty: 'No matching commands.',
      cmd_footer_hint: '↑↓ navigate · Enter select · Esc close',
      cmd_copy_email: 'Copy email (contato.gmatozo@gmail.com)',
      cmd_toggle_theme: 'Toggle light / dark theme',
      cmd_cv: 'Download CV (PDF)',
      cmd_lang_pt: 'Switch language to Portuguese (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Switch language to Spanish (ES)',
      cmd_open_github: 'Open GitHub (GabrielMatozo)',
      cmd_open_linkedin: 'Open LinkedIn',

      notfound_eyebrow: 'Error 404',
      notfound_title: 'Page not found',
      notfound_text: 'The requested URL does not exist or has been moved.',
      notfound_cta: 'Back to home'
    },

    es: {
      meta_title: 'Gabriel Matozo | Backend Python, Ciberseguridad y Prevención de Fraudes',
      meta_description: 'Gabriel Matozo: Desarrollador Backend en Python, Ciberseguridad, Prevención de Fraudes, Triaje Forense y Respuesta a Incidentes (CSIRT).',
      meta_404_title: '404 | Página no encontrada | Gabriel Matozo',

      skip_link: 'Saltar al contenido',
      nav_primary_aria: 'Navegación principal',
      nav_footer_aria: 'Navegación del pie de página',
      aria_open_menu: 'Abrir menú',
      aria_close_menu: 'Cerrar menú',
      aria_open_cmd: 'Abrir paleta de comandos',
      aria_select_lang: 'Seleccionar idioma',
      aria_toggle_theme: 'Cambiar tema',
      aria_back_to_top: 'Volver arriba',
      aria_blueprint: 'Resumen técnico',
      aria_blueprint_layers: 'Áreas de actuación',

      nav_work: 'Actuación',
      nav_projects: 'Proyectos',
      nav_experience: 'Experiencia',
      nav_skills: 'Competencias',
      nav_contact: 'Contacto',
      cmd_button_label: 'Buscar',

      hero_status: 'Indaiatuba, SP | Remoto o Híbrido',
      hero_role: 'Backend en Python y Ciberseguridad para sistemas antifraude.',
      hero_lead: 'Trabajo hace más de 4 años en el sector financiero (y más de 5 años en TI). Pasé 3 años investigando fraudes, realizando triaje forense y actuando en CSIRT, y hoy desarrollo las APIs en Python que los bancos usan en la gestión de productos antifraude.',
      hero_cta_cv: 'Descargar CV (PDF)',
      hero_cta_contact: 'Ponerse en contacto',
      hero_cta_work: 'Ver actuación',
      action_copy: 'copiar',
      action_copied: 'copiado!',
      toast_copied: 'Correo copiado.',

      bp_header: 'Resumen técnico',
      bp_badge: 'Python | Seguridad | SQL',
      bp_l1_title: 'Backend Python (Actual)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'Desarrollo y mantenimiento de las APIs REST en Python que los bancos usan en la gestión de productos antifraude, con pruebas automatizadas, Docker y pipelines de CI/CD.',
      bp_l2_title: 'Investigación, Forense y CSIRT',
      bp_l2_sub: 'Análisis de logs, SQL, hashes MD5, volcados de memoria, VirusTotal',
      bp_l2_detail: 'Triaje forense remoto en equipos sospechosos para recolectar historial, hashes MD5 y volcados de memoria, enriquecer IoCs en VirusTotal y diferenciar intrusiones reales de intentos de autofraude.',
      bp_l3_title: 'Riesgos, Compliance y Automatización',
      bp_l3_sub: 'BACEN, LGPD, scripts en Python, Docker, Linux, LLMs',
      bp_l3_detail: 'Análisis de riesgos operacionales y cibernéticos, apoyo a controles técnicos de BACEN y LGPD, scripts en Python para agilizar investigaciones y automatizaciones con IA y LLMs.',
      stat_exp_label: 'Sector financiero',
      stat_it_label: 'Experiencia en TI',
      stat_years_unit: 'años',

      work_title: 'Actuación',
      work_subtitle: 'Experiencia práctica en APIs antifraude, respuesta a incidentes y análisis de riesgos financieros.',
      work_c1_tag: 'Backend Python',
      work_c1_title: 'APIs REST para gestión de productos antifraude',
      work_c1_text: 'Desarrollo y mantenimiento de las APIs en Python (FastAPI y Flask) que los bancos usan para gestionar productos antifraude. Aplico Clean Architecture, SOLID y prácticas de código seguro, junto con pruebas en Pytest y Gherkin, Docker, Linux y pipelines de CI/CD.',
      work_c2_tag: 'Investigación y Forense',
      work_c2_duration: '3 años',
      work_c2_title: 'Triaje forense, CSIRT y prevención de fraudes',
      work_c2_text: 'Acceso remoto a equipos sospechosos para encontrar artefactos incluso sin rastro previo en logs, recolectando historial de navegador, hashes MD5 y volcados de memoria, con enriquecimiento de IoCs en VirusTotal. También realicé entrevistas investigativas y verifiqué rastros del SO (fecha de instalación y formateo reciente) para separar intrusiones reales de intentos de autofraude.',
      work_c3_tag: 'Datos, Riesgos y Automatización',
      work_c3_title: 'Cruce de datos, compliance y automatizaciones',
      work_c3_text: 'Análisis de logs y cruce de datos en SQL para rastrear patrones sospechosos y el origen de ataques, creación de scripts en Python para reducir tareas manuales y apoyo en la adecuación técnica a BACEN y LGPD. También desarrollo automatizaciones en Python con IA y LLMs.',
      chip_selffraud: 'Detección de Autofraude',
      chip_llms: 'Automatización con LLMs',

      projects_title: 'Proyectos',
      projects_subtitle: 'Repositorios públicos de mi GitHub actualizados automáticamente.',
      repo_portfolio_desc: 'Portafolio personal: sitio estático en HTML/CSS/JS con tema claro/oscuro, soporte PT/EN/ES, accesibilidad WCAG AA y diseño responsivo.',
      projects_no_description: 'Sin descripción informada en el repositorio.',
      projects_note: 'Los proyectos corporativos permanecen en repositorios privados.',
      projects_more: 'Ver repositorios en GitHub',
      projects_demo: 'Demo',
      projects_stars: 'estrellas',
      projects_forks: 'forks',

      experience_title: 'Experiencia y formación',
      experience_subtitle: 'Trayectoria profesional y titulación.',
      exp1_date: 'Nov/2025 - Actual',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Desarrollador Backend (Python)',
      exp1_li1: 'Desarrollo y mantenimiento de APIs REST en Python (FastAPI y Flask) para los sistemas usados por bancos en la gestión de productos antifraude de Topaz, aplicando Clean Architecture, SOLID y programación segura.',
      exp1_li2: 'Implementación y mantenimiento de pruebas automatizadas con Pytest y Gherkin para asegurar estabilidad y confiabilidad en las entregas.',
      exp1_li3: 'Uso de Docker, Linux y pipelines de CI/CD para estandarizar entornos y respaldar despliegues seguros.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Analista de Seguridad de la Información',
      exp2_li1: 'Investigación de fraudes financieros e incidentes de seguridad (CSIRT), analizando logs de los sistemas antifraude de Topaz y cruzando datos con SQL para identificar patrones sospechosos y el origen de los ataques.',
      exp2_li2: 'Triaje forense en equipos sospechosos con acceso remoto para localizar artefactos sin ruta previa en logs, recolectando historial de navegador, hashes (MD5) y volcados de memoria, enriqueciendo IoCs en VirusTotal y derivando evidencias al equipo de malware.',
      exp2_li3: 'Conducción de entrevistas investigativas y análisis de rastros del sistema (fecha de instalación del SO y señales de formateo reciente) para diferenciar intrusiones reales de intentos de autofraude.',
      exp2_li4: 'Creación de scripts y automatizaciones en Python para agilizar investigaciones, reducir tareas manuales y generar informes operativos, junto con análisis de riesgos y adecuación técnica a BACEN y LGPD.',

      exp3_date: 'Sep/2021 - Nov/2022',
      exp3_company: 'iTease Soluções em TI | Indaiatuba, SP',
      exp3_title: 'Analista de Soporte Técnico',
      exp3_li1: 'Administración de servidores, redes (TCP/IP, DNS) y control de accesos, resolviendo incidentes de media y alta complejidad dentro de los SLAs.',
      exp3_li2: 'Creación de automatizaciones para rutinas del entorno y mantenimiento de la disponibilidad continua de los servicios.',

      education_heading: 'Formación académica',
      edu_title: 'Licenciatura en Ciencias de la Computación',
      edu_org: 'Centro Universitário Nossa Senhora do Patrocínio (CEUNSP)',

      skills_title: 'Competencias',
      skills_subtitle: 'Tecnologías y áreas de actuación.',
      skills_fraud: 'Fraudes, Amenazas y Forense',
      skills_backend: 'Backend, Datos y Calidad',
      skills_infra: 'Infraestructura y Herramientas',
      skills_languages: 'Idiomas',
      sk_fraud: 'Prevención de Fraudes Financieros y Detección de Autofraude',
      sk_csirt: 'Respuesta a Incidentes (CSIRT) y Análisis de Logs',
      sk_forensics: 'Triaje Forense (Hashes MD5, Volcado de Memoria e Historial)',
      sk_ioc: 'Enriquecimiento de IoCs (VirusTotal) y Triaje de Malware',
      sk_risk: 'Análisis de Riesgos y Adecuación Técnica (BACEN y LGPD)',
      sk_arch: 'Clean Architecture, SOLID y Programación Segura',
      sk_sql: 'SQL (extracción y cruce de datos)',
      sk_tests: 'Pruebas Automatizadas (Pytest y Gherkin)',
      sk_ai: 'Automatización de Investigaciones y Automatización con IA y LLMs (Python)',
      sk_cicd: 'Pipelines CI/CD',
      sk_net: 'Redes (TCP/IP, DNS, HTTP/S) y Control de Accesos',
      sk_pt: 'Portugués (Nativo)',
      sk_en: 'Inglés (Profesional: lectura técnica avanzada y escritura)',
      sk_es: 'Español (Básico)',

      contact_title: 'Contacto',
      contact_subtitle: 'Abierto a oportunidades en Prevención de Fraudes, Ciberseguridad, AppSec, Ingeniería de Seguridad y Backend en Python.',
      contact_email: 'Correo',
      contact_location: 'Ubicación',
      contact_location_value: 'Indaiatuba, SP (Remoto o Híbrido en Campinas y Gran SP)',
      form_name: 'Nombre',
      form_email: 'Correo',
      form_message: 'Mensaje',
      form_submit: 'Enviar mensaje',
      form_sending: 'Enviando...',
      form_success: 'Mensaje enviado.',
      form_error: 'No se pudo enviar. Intenta nuevamente o escribe directamente por correo.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Paleta de comandos',
      cmd_placeholder: 'Ir a sección, descargar CV, cambiar tema...',
      cmd_empty: 'No se encontraron comandos.',
      cmd_footer_hint: '↑↓ navegar · Enter seleccionar · Esc cerrar',
      cmd_copy_email: 'Copiar correo (contato.gmatozo@gmail.com)',
      cmd_toggle_theme: 'Cambiar tema claro / oscuro',
      cmd_cv: 'Descargar CV (PDF)',
      cmd_lang_pt: 'Cambiar idioma a Portugués (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Cambiar idioma a Español (ES)',
      cmd_open_github: 'Abrir GitHub (GabrielMatozo)',
      cmd_open_linkedin: 'Abrir LinkedIn',

      notfound_eyebrow: 'Error 404',
      notfound_title: 'Página no encontrada',
      notfound_text: 'La dirección solicitada no existe o fue movida.',
      notfound_cta: 'Volver al inicio'
    }
  };

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* ignore restricted storage */
    }
  }

  function getBrowserLanguage() {
    const lang = (navigator.language || '').toLowerCase().split('-')[0];
    return Object.prototype.hasOwnProperty.call(translations, lang) ? lang : DEFAULT_LANG;
  }

  let currentLanguage = (() => {
    const saved = safeStorageGet(LANG_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(translations, saved)) {
      return saved;
    }
    return getBrowserLanguage();
  })();

  function translate(key) {
    const dict = translations[currentLanguage] || translations[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(translations[DEFAULT_LANG], key)) {
      return translations[DEFAULT_LANG][key];
    }
    return key;
  }

  function applyTranslations() {
    document.documentElement.lang = HTML_LANG_MAP[currentLanguage] || 'pt-BR';

    const pageType = document.documentElement.getAttribute('data-page');
    document.title = translate(pageType === '404' ? 'meta_404_title' : 'meta_title');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && pageType !== '404') {
      metaDesc.setAttribute('content', translate('meta_description'));
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = translate(key);
      if (value !== key) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = translate(key);
      if (value !== key) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = translate(key);
      if (value !== key) el.setAttribute('placeholder', value);
    });

    const cvBtn = document.getElementById('cv-download-btn');
    const cvUrls = window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.cvUrls;
    if (cvBtn && cvUrls) {
      cvBtn.setAttribute('href', cvUrls[currentLanguage] || cvUrls[DEFAULT_LANG]);
    }

    document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLanguage } }));
  }

  window.i18n = {
    setLanguage(lang) {
      if (Object.prototype.hasOwnProperty.call(translations, lang)) {
        currentLanguage = lang;
        safeStorageSet(LANG_KEY, lang);
        applyTranslations();
      }
    },
    getLanguage() {
      return currentLanguage;
    },
    t: translate
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
})();
