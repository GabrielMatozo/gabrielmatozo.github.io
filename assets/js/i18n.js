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
      aria_close_cmd: 'Fechar paleta de comandos',
      aria_select_lang: 'Selecionar idioma',
      aria_toggle_theme: 'Alternar tema',
      aria_back_to_top: 'Voltar ao topo',
      aria_blueprint: 'Resumo técnico',
      aria_blueprint_layers: 'Áreas de atuação',
      aria_copy_email: 'Copiar endereço de e-mail',

      nav_work: 'Atuação',
      nav_projects: 'Projetos',
      nav_experience: 'Experiência',
      nav_skills: 'Competências',
      nav_contact: 'Contato',
      cmd_button_label: 'Buscar',

      hero_status: 'Indaiatuba, SP | Remoto ou Híbrido',
      hero_role: 'Backend em Python e Cibersegurança para sistemas antifraude.',
      hero_lead: 'Mais de 4 anos no setor financeiro (5+ em TI), unindo base investigativa em fraudes e CSIRT à construção de APIs REST em Python para instituições financeiras.',
      hero_cta_cv: 'Baixar CV (PDF)',
      hero_cta_contact: 'Entrar em contato',
      hero_cta_work: 'Ver atuação',
      action_copy: 'Copiar',
      action_copied: 'Copiado!',
      toast_copied: 'E-mail copiado.',
      toast_copy_error: 'Não foi possível copiar o e-mail.',

      bp_header: 'Resumo técnico',
      bp_badge: 'Python | Segurança | SQL',
      bp_l1_title: 'Backend Python (Atual)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'APIs REST para gestão de produtos antifraude usadas por bancos, com arquitetura limpa, testes automatizados e código seguro.',
      bp_l2_title: 'Investigação, Forense e CSIRT',
      bp_l2_sub: 'Análise de logs, SQL, hashes MD5, dumps de memória, VirusTotal',
      bp_l2_detail: 'Triagem remota em endpoints suspeitos, coleta de evidências voláteis, análise de IoCs e distinção entre invasão e autofraude.',
      bp_l3_title: 'Riscos, Compliance e Automação',
      bp_l3_sub: 'BACEN, LGPD, scripts em Python, Docker, Linux, LLMs',
      bp_l3_detail: 'Suporte a controles técnicos regulatórios e scripts em Python (incluindo IA e LLMs) para eliminar gargalos operacionais.',
      stat_exp_label: 'Setor financeiro',
      stat_it_label: 'Experiência em TI',
      stat_years_unit: 'anos',

      work_title: 'Atuação',
      work_subtitle: 'Como aplico engenharia backend, análise forense e dados no contexto financeiro.',
      work_c1_tag: 'Backend Python & AppSec',
      work_c1_title: 'APIs REST para produtos antifraude bancários',
      work_c1_text: 'Construo e mantenho serviços em FastAPI e Flask orientados a domínio (Clean Architecture e SOLID), com atenção a validação de entrada, controle de acesso e cobertura automatizada em Pytest e Gherkin rodando em Docker e pipelines CI/CD.',
      work_c2_tag: 'Investigação e Forense',
      work_c2_duration: '3 anos',
      work_c2_title: 'Triagem forense, CSIRT e combate a fraudes',
      work_c2_text: 'Em incidentes críticos, realizava acesso remoto para localizar artefatos sem trilha prévia em logs — extraindo histórico de navegação, hashes MD5 e dumps de memória para enriquecimento no VirusTotal e cruzando entrevistas e vestígios de SO contra autofraude.',
      work_c3_tag: 'Dados, Riscos e Automação',
      work_c3_title: 'Cruzamento SQL, compliance e automações',
      work_c3_text: 'Correlação de eventos em SQL para rastrear vetores de ataque e padrões anômalos, automação de rotinas investigativas com Python e LLMs, e apoio técnico à conformidade com normas do BACEN e da LGPD.',
      chip_pytest_gherkin: 'Pytest e Gherkin',
      chip_memory_dumps: 'Dumps de Memória',
      chip_md5_vt: 'MD5 e VirusTotal',
      chip_selffraud: 'Detecção de Autofraude',
      chip_bacen_lgpd: 'BACEN e LGPD',
      chip_llms: 'Automação com LLMs',

      projects_title: 'Projetos',
      projects_subtitle: 'Repositórios públicos do meu GitHub atualizados automaticamente.',
      repo_portfolio_desc: 'Portfólio pessoal: site estático HTML/CSS/JS com tema dark/light, i18n PT/EN/ES, acessibilidade WCAG AA e layout responsivo.',
      projects_no_description: 'Sem descrição informada no repositório.',
      projects_note: 'Projetos corporativos ficam em repositórios privados.',
      projects_more: 'Ver repositórios no GitHub',
      projects_demo: 'Demo',
      projects_star_one: 'estrela',
      projects_star_many: 'estrelas',
      projects_fork_one: 'fork',
      projects_fork_many: 'forks',

      experience_title: 'Experiência e formação',
      experience_subtitle: 'Histórico profissional e graduação.',
      exp1_date: 'Nov/2025 - Atual',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Desenvolvedor Backend (Python)',
      exp1_li1: 'Desenvolvimento e sustentação de APIs REST em FastAPI e Flask para gestão dos produtos antifraude da Topaz em clientes bancários.',
      exp1_li2: 'Escrita e evolução de suítes automatizadas em Pytest e Gherkin cobrindo regras de negócio e regressões.',
      exp1_li3: 'Padronização de execução com Docker e Linux e manutenção de entregas em esteiras de CI/CD.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Analista de Segurança da Informação',
      exp2_li1: 'Atuação em CSIRT e investigação de fraudes financeiras com leitura de logs e consultas SQL sobre eventos antifraude.',
      exp2_li2: 'Coleta remota de artefatos (histórico, hashes MD5 e dumps de memória), triagem no VirusTotal e escalonamento ao time de malware.',
      exp2_li3: 'Entrevistas investigativas e verificação de vestígios de SO (instalação e formatação recente) para separar invasão real de autofraude.',
      exp2_li4: 'Desenvolvimento de scripts em Python para automatizar relatórios e análises, além de suporte técnico a controles de BACEN e LGPD.',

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
      sk_python_api: 'Python (FastAPI, Flask) e APIs REST',
      sk_arch: 'Clean Architecture, SOLID e Programação Segura',
      sk_sql: 'SQL (extração e cruzamento de dados)',
      sk_tests: 'Testes Automatizados (Pytest e Gherkin)',
      sk_ai: 'Automação de Investigações e Automação com IA e LLMs (Python)',
      sk_infra_core: 'Linux, Docker e Git',
      sk_cicd: 'Pipelines CI/CD',
      sk_net: 'Redes (TCP/IP, DNS, HTTP/S) e Controle de Acessos',
      sk_tools: 'Postman, Jira e Confluence',
      sk_pt: 'Português (Nativo)',
      sk_en: 'Inglês (Profissional: leitura técnica avançada e escrita)',
      sk_es: 'Espanhol (Básico)',

      contact_title: 'Contato',
      contact_subtitle: 'Aberto a oportunidades em Backend Python, Segurança de Aplicações (AppSec), Prevenção a Fraudes e CSIRT.',
      contact_email: 'E-mail',
      contact_location: 'Localização',
      contact_location_value: 'Indaiatuba, SP (Remoto ou Híbrido em Campinas e Grande SP)',
      form_name: 'Nome',
      form_email: 'E-mail',
      form_message: 'Mensagem',
      form_message_hint: 'Mínimo de 10 caracteres',
      form_submit: 'Enviar mensagem',
      form_sending: 'Enviando...',
      form_success: 'Mensagem enviada com sucesso.',
      form_error: 'Não foi possível enviar. Tente novamente ou escreva diretamente por e-mail.',
      form_timeout: 'O envio demorou mais que o esperado. Tente novamente ou use o e-mail direto.',
      form_validation_empty: 'Preencha todos os campos obrigatórios com informações válidas.',
      form_validation_email: 'Informe um endereço de e-mail válido.',
      form_validation_message_short: 'A mensagem precisa ter pelo menos 10 caracteres.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Paleta de comandos',
      cmd_placeholder: 'Ir para seção, baixar CV, trocar tema...',
      cmd_empty: 'Nenhum comando encontrado.',
      cmd_footer_hint: '↑↓ navegar · Enter selecionar · Esc fechar',
      cmd_count_one: '1 comando',
      cmd_count_many: '{n} comandos',
      cmd_active_badge: 'Ativo',
      cmd_copy_email: 'Copiar e-mail',
      cmd_toggle_theme: 'Alternar tema claro / escuro',
      cmd_cv: 'Baixar CV (PDF)',
      cmd_lang_pt: 'Mudar idioma para Português (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Cambiar idioma a Español (ES)',
      cmd_open_github: 'Abrir GitHub',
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
      aria_close_cmd: 'Close command palette',
      aria_select_lang: 'Select language',
      aria_toggle_theme: 'Toggle theme',
      aria_back_to_top: 'Back to top',
      aria_blueprint: 'Technical summary',
      aria_blueprint_layers: 'Focus areas',
      aria_copy_email: 'Copy email address',

      nav_work: 'Work',
      nav_projects: 'Projects',
      nav_experience: 'Experience',
      nav_skills: 'Skills',
      nav_contact: 'Contact',
      cmd_button_label: 'Search',

      hero_status: 'Indaiatuba, SP | Remote or Hybrid',
      hero_role: 'Python Backend and Cybersecurity for anti-fraud systems.',
      hero_lead: 'Over 4 years in the financial sector (5+ in IT), combining fraud investigation and CSIRT experience with Python REST API engineering for banking systems.',
      hero_cta_cv: 'Download CV (PDF)',
      hero_cta_contact: 'Get in touch',
      hero_cta_work: 'View work',
      action_copy: 'Copy',
      action_copied: 'Copied!',
      toast_copied: 'Email copied.',
      toast_copy_error: 'Could not copy email.',

      bp_header: 'Technical summary',
      bp_badge: 'Python | Security | SQL',
      bp_l1_title: 'Python Backend (Current)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'REST APIs banks use to manage anti-fraud products, built with clean architecture, automated testing, and secure coding practices.',
      bp_l2_title: 'Investigation, Forensics & CSIRT',
      bp_l2_sub: 'Log analysis, SQL, MD5 hashes, memory dumps, VirusTotal',
      bp_l2_detail: 'Remote endpoint triage, volatile artifact collection, IoC enrichment, and distinguishing real compromises from self-fraud.',
      bp_l3_title: 'Risk, Compliance & Automation',
      bp_l3_sub: 'BACEN, LGPD, Python scripts, Docker, Linux, LLMs',
      bp_l3_detail: 'Technical support for regulatory controls alongside Python and LLM scripts that remove repetitive investigative bottlenecks.',
      stat_exp_label: 'Financial sector',
      stat_it_label: 'Total IT experience',
      stat_years_unit: 'yrs',

      work_title: 'Work',
      work_subtitle: 'How I apply backend engineering, forensic triage, and data correlation in finance.',
      work_c1_tag: 'Python Backend & AppSec',
      work_c1_title: 'REST APIs for banking anti-fraud products',
      work_c1_text: 'Building and maintaining FastAPI and Flask services structured with Clean Architecture and SOLID, focusing on input validation, access control, and automated Pytest and Gherkin suites inside Docker and CI/CD pipelines.',
      work_c2_tag: 'Investigation & Forensics',
      work_c2_duration: '3 years',
      work_c2_title: 'Forensic triage, CSIRT and fraud defense',
      work_c2_text: 'During critical incidents, I accessed endpoints remotely to hunt artifacts even without prior log trails — collecting browser history, MD5 hashes, and memory dumps for VirusTotal enrichment and pairing OS trace checks with user interviews against self-fraud.',
      work_c3_tag: 'Data, Risk & Automation',
      work_c3_title: 'SQL correlation, compliance and automation',
      work_c3_text: 'SQL event correlation to trace attack paths and anomalous behavior, Python and LLM-driven workflow automation for investigations, and technical alignment with BACEN and LGPD controls.',
      chip_pytest_gherkin: 'Pytest & Gherkin',
      chip_memory_dumps: 'Memory Dumps',
      chip_md5_vt: 'MD5 & VirusTotal',
      chip_selffraud: 'Self-Fraud Detection',
      chip_bacen_lgpd: 'BACEN & LGPD',
      chip_llms: 'LLM Automation',

      projects_title: 'Projects',
      projects_subtitle: 'Public repositories from my GitHub, updated automatically.',
      repo_portfolio_desc: 'Personal portfolio: static HTML/CSS/JS site with dark/light themes, PT/EN/ES support, WCAG AA contrast, and responsive layout.',
      projects_no_description: 'No description provided in the repository.',
      projects_note: 'Enterprise projects stay in private repositories.',
      projects_more: 'View repositories on GitHub',
      projects_demo: 'Live',
      projects_star_one: 'star',
      projects_star_many: 'stars',
      projects_fork_one: 'fork',
      projects_fork_many: 'forks',

      experience_title: 'Experience and education',
      experience_subtitle: 'Work history and degree.',
      exp1_date: 'Nov/2025 - Present',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Backend Developer (Python)',
      exp1_li1: 'Building and sustaining FastAPI and Flask REST APIs for Topaz anti-fraud management systems used by banking clients.',
      exp1_li2: 'Writing and evolving automated Pytest and Gherkin test suites covering business rules and regressions.',
      exp1_li3: 'Standardizing runtime environments with Docker and Linux and supporting CI/CD delivery pipelines.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Information Security Analyst',
      exp2_li1: 'CSIRT incident handling and financial fraud investigations using anti-fraud system logs and SQL data analysis.',
      exp2_li2: 'Remote artifact acquisition (browser history, MD5 hashes, memory dumps), VirusTotal triage, and malware team escalation.',
      exp2_li3: 'Investigative interviews and OS trace checks (install date and formatting signs) to separate genuine attacks from self-fraud.',
      exp2_li4: 'Python scripting to automate operational reports and investigative tasks, plus risk analysis for BACEN and LGPD compliance.',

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
      sk_python_api: 'Python (FastAPI, Flask) & REST APIs',
      sk_arch: 'Clean Architecture, SOLID, and Secure Coding',
      sk_sql: 'SQL (data extraction and cross-referencing)',
      sk_tests: 'Automated Testing (Pytest & Gherkin)',
      sk_ai: 'Investigation Automation and AI/LLM Automation (Python)',
      sk_infra_core: 'Linux, Docker & Git',
      sk_cicd: 'CI/CD Pipelines',
      sk_net: 'Networking (TCP/IP, DNS, HTTP/S) and Access Control',
      sk_tools: 'Postman, Jira & Confluence',
      sk_pt: 'Portuguese (Native)',
      sk_en: 'English (Professional: advanced technical reading and writing)',
      sk_es: 'Spanish (Basic)',

      contact_title: 'Contact',
      contact_subtitle: 'Open to opportunities in Python Backend, Application Security (AppSec), Fraud Prevention, and CSIRT.',
      contact_email: 'Email',
      contact_location: 'Location',
      contact_location_value: 'Indaiatuba, SP (Remote or Hybrid in Campinas & Greater SP)',
      form_name: 'Name',
      form_email: 'Email',
      form_message: 'Message',
      form_message_hint: 'Minimum 10 characters',
      form_submit: 'Send message',
      form_sending: 'Sending...',
      form_success: 'Message sent.',
      form_error: 'Could not send message. Please try again or email directly.',
      form_timeout: 'Request timed out. Please try again or email directly.',
      form_validation_empty: 'Please complete all required fields with valid text.',
      form_validation_email: 'Please enter a valid email address.',
      form_validation_message_short: 'Message must be at least 10 characters long.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Command palette',
      cmd_placeholder: 'Jump to section, download resume, switch theme...',
      cmd_empty: 'No matching commands.',
      cmd_footer_hint: '↑↓ navigate · Enter select · Esc close',
      cmd_count_one: '1 command',
      cmd_count_many: '{n} commands',
      cmd_active_badge: 'Active',
      cmd_copy_email: 'Copy email',
      cmd_toggle_theme: 'Toggle light / dark theme',
      cmd_cv: 'Download CV (PDF)',
      cmd_lang_pt: 'Switch language to Portuguese (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Switch language to Spanish (ES)',
      cmd_open_github: 'Open GitHub',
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
      aria_close_cmd: 'Cerrar paleta de comandos',
      aria_select_lang: 'Seleccionar idioma',
      aria_toggle_theme: 'Cambiar tema',
      aria_back_to_top: 'Volver arriba',
      aria_blueprint: 'Resumen técnico',
      aria_blueprint_layers: 'Áreas de actuación',
      aria_copy_email: 'Copiar dirección de correo',

      nav_work: 'Actuación',
      nav_projects: 'Proyectos',
      nav_experience: 'Experiencia',
      nav_skills: 'Competencias',
      nav_contact: 'Contacto',
      cmd_button_label: 'Buscar',

      hero_status: 'Indaiatuba, SP | Remoto o Híbrido',
      hero_role: 'Backend en Python y Ciberseguridad para sistemas antifraude.',
      hero_lead: 'Más de 4 años en el sector financiero (5+ en TI), combinando investigación de fraudes y CSIRT con el desarrollo de APIs REST en Python para bancos.',
      hero_cta_cv: 'Descargar CV (PDF)',
      hero_cta_contact: 'Ponerse en contacto',
      hero_cta_work: 'Ver actuación',
      action_copy: 'Copiar',
      action_copied: '¡Copiado!',
      toast_copied: 'Correo copiado.',
      toast_copy_error: 'No se pudo copiar el correo.',

      bp_header: 'Resumen técnico',
      bp_badge: 'Python | Seguridad | SQL',
      bp_l1_title: 'Backend Python (Actual)',
      bp_l1_sub: 'FastAPI, Flask, Clean Architecture, Pytest, Gherkin, CI/CD',
      bp_l1_detail: 'APIs REST usadas por bancos para gestionar productos antifraude, con arquitectura limpia, pruebas automatizadas y código seguro.',
      bp_l2_title: 'Investigación, Forense y CSIRT',
      bp_l2_sub: 'Análisis de logs, SQL, hashes MD5, volcados de memoria, VirusTotal',
      bp_l2_detail: 'Triaje remoto en equipos sospechosos, recolección de evidencias volátiles, IoCs y distinción entre intrusión y autofraude.',
      bp_l3_title: 'Riesgos, Compliance y Automatización',
      bp_l3_sub: 'BACEN, LGPD, scripts en Python, Docker, Linux, LLMs',
      bp_l3_detail: 'Apoyo técnico a controles regulatorios y scripts en Python (incluyendo IA y LLMs) para reducir cuellos operativos.',
      stat_exp_label: 'Sector financiero',
      stat_it_label: 'Experiencia en TI',
      stat_years_unit: 'años',

      work_title: 'Actuación',
      work_subtitle: 'Cómo aplico ingeniería backend, análisis forense y datos en el entorno financiero.',
      work_c1_tag: 'Backend Python & AppSec',
      work_c1_title: 'APIs REST para productos antifraude bancarios',
      work_c1_text: 'Construyo y mantengo servicios en FastAPI y Flask con Clean Architecture y SOLID, cuidando validación de entradas, control de acceso y cobertura automatizada con Pytest y Gherkin sobre Docker y pipelines CI/CD.',
      work_c2_tag: 'Investigación y Forense',
      work_c2_duration: '3 años',
      work_c2_title: 'Triaje forense, CSIRT y defensa contra fraudes',
      work_c2_text: 'Ante incidentes críticos, realizaba acceso remoto para hallar artefactos sin rastro previo en logs — extrayendo historial, hashes MD5 y volcados de memoria para enriquecer IoCs en VirusTotal y cruzando entrevistas con rastros del SO contra autofraude.',
      work_c3_tag: 'Datos, Riesgos y Automatización',
      work_c3_title: 'Cruce SQL, compliance y automatizaciones',
      work_c3_text: 'Correlación de eventos en SQL para rastrear vectores de ataque y anomalías, automatización de rutinas investigativas con Python y LLMs, y respaldo técnico al cumplimiento de normas BACEN y LGPD.',
      chip_pytest_gherkin: 'Pytest y Gherkin',
      chip_memory_dumps: 'Volcados de Memoria',
      chip_md5_vt: 'MD5 y VirusTotal',
      chip_selffraud: 'Detección de Autofraude',
      chip_bacen_lgpd: 'BACEN y LGPD',
      chip_llms: 'Automatización con LLMs',

      projects_title: 'Proyectos',
      projects_subtitle: 'Repositorios públicos de mi GitHub actualizados automáticamente.',
      repo_portfolio_desc: 'Portafolio personal: sitio estático en HTML/CSS/JS con tema claro/oscuro, soporte PT/EN/ES, accesibilidad WCAG AA y diseño responsivo.',
      projects_no_description: 'Sin descripción informada en el repositorio.',
      projects_note: 'Los proyectos corporativos permanecen en repositorios privados.',
      projects_more: 'Ver repositorios en GitHub',
      projects_demo: 'Demo',
      projects_star_one: 'estrella',
      projects_star_many: 'estrellas',
      projects_fork_one: 'fork',
      projects_fork_many: 'forks',

      experience_title: 'Experiencia y formación',
      experience_subtitle: 'Trayectoria profesional y titulación.',
      exp1_date: 'Nov/2025 - Actual',
      exp1_company: 'Topaz | Indaiatuba, SP',
      exp1_title: 'Desarrollador Backend (Python)',
      exp1_li1: 'Desarrollo y mantenimiento de APIs REST en FastAPI y Flask para sistemas antifraude de Topaz utilizados por bancos.',
      exp1_li2: 'Creación y evolución de pruebas automatizadas en Pytest y Gherkin cubriendo reglas de negocio y regresiones.',
      exp1_li3: 'Estandarización de entornos con Docker y Linux y soporte continuo a flujos de despliegue CI/CD.',

      exp2_date: 'Nov/2022 - Nov/2025',
      exp2_company: 'Topaz | Indaiatuba, SP',
      exp2_title: 'Analista de Seguridad de la Información',
      exp2_li1: 'Atención en CSIRT e investigación de fraudes financieros mediante lectura de logs y consultas SQL antifraude.',
      exp2_li2: 'Recolección remota de artefactos (historial, hashes MD5 y volcados de memoria), triaje en VirusTotal y escalamiento a malware.',
      exp2_li3: 'Entrevistas investigativas y verificación de rastros del SO (instalación y formateo) para separar ataques reales de autofraude.',
      exp2_li4: 'Scripts en Python para automatizar informes y análisis operativos, junto a controles de riesgo para BACEN y LGPD.',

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
      sk_python_api: 'Python (FastAPI, Flask) y APIs REST',
      sk_arch: 'Clean Architecture, SOLID y Programación Segura',
      sk_sql: 'SQL (extracción y cruce de datos)',
      sk_tests: 'Pruebas Automatizadas (Pytest y Gherkin)',
      sk_ai: 'Automatización de Investigaciones y Automatización con IA y LLMs (Python)',
      sk_infra_core: 'Linux, Docker y Git',
      sk_cicd: 'Pipelines CI/CD',
      sk_net: 'Redes (TCP/IP, DNS, HTTP/S) y Control de Accesos',
      sk_tools: 'Postman, Jira y Confluence',
      sk_pt: 'Portugués (Nativo)',
      sk_en: 'Inglés (Profesional: lectura técnica avanzada y escritura)',
      sk_es: 'Español (Básico)',

      contact_title: 'Contacto',
      contact_subtitle: 'Abierto a oportunidades en Backend Python, Seguridad de Aplicaciones (AppSec), Prevención de Fraudes y CSIRT.',
      contact_email: 'Correo',
      contact_location: 'Ubicación',
      contact_location_value: 'Indaiatuba, SP (Remoto o Híbrido en Campinas y Gran SP)',
      form_name: 'Nombre',
      form_email: 'Correo',
      form_message: 'Mensaje',
      form_message_hint: 'Mínimo 10 caracteres',
      form_submit: 'Enviar mensaje',
      form_sending: 'Enviando...',
      form_success: 'Mensaje enviado.',
      form_error: 'No se pudo enviar. Intenta nuevamente o escribe directamente por correo.',
      form_timeout: 'El envío tardó demasiado. Intenta nuevamente o escribe directo por correo.',
      form_validation_empty: 'Completa todos los campos obligatorios con datos válidos.',
      form_validation_email: 'Ingresa una dirección de correo válida.',
      form_validation_message_short: 'El mensaje debe tener al menos 10 caracteres.',

      footer_copyright: '© 2026 Gabriel Matozo.',

      cmd_title: 'Paleta de comandos',
      cmd_placeholder: 'Ir a sección, descargar CV, cambiar tema...',
      cmd_empty: 'No se encontraron comandos.',
      cmd_footer_hint: '↑↓ navegar · Enter seleccionar · Esc cerrar',
      cmd_count_one: '1 comando',
      cmd_count_many: '{n} comandos',
      cmd_active_badge: 'Activo',
      cmd_copy_email: 'Copiar correo',
      cmd_toggle_theme: 'Cambiar tema claro / oscuro',
      cmd_cv: 'Descargar CV (PDF)',
      cmd_lang_pt: 'Cambiar idioma a Portugués (PT)',
      cmd_lang_en: 'Switch language to English (EN)',
      cmd_lang_es: 'Cambiar idioma a Español (ES)',
      cmd_open_github: 'Abrir GitHub',
      cmd_open_linkedin: 'Abrir LinkedIn',

      notfound_eyebrow: 'Error 404',
      notfound_title: 'Página no encontrada',
      notfound_text: 'La dirección solicitada no existe o fue movida.',
      notfound_cta: 'Volver al inicio'
    }
  };

  const storage = window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.storage;

  function storageGet(key) {
    if (storage && typeof storage.get === 'function') return storage.get(key, 'local');
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    if (storage && typeof storage.set === 'function') {
      storage.set(key, value, 'local');
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* ignore restricted storage */
    }
  }

  function getQueryLanguage() {
    try {
      const q = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
      return Object.prototype.hasOwnProperty.call(translations, q) ? q : '';
    } catch (e) {
      return '';
    }
  }

  function getBrowserLanguage() {
    const lang = (navigator.language || '').toLowerCase().split('-')[0];
    return Object.prototype.hasOwnProperty.call(translations, lang) ? lang : DEFAULT_LANG;
  }

  let currentLanguage = (() => {
    const fromQuery = getQueryLanguage();
    if (fromQuery) {
      storageSet(LANG_KEY, fromQuery);
      return fromQuery;
    }
    const saved = storageGet(LANG_KEY);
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

    const contactForm = document.getElementById('contact-form');
    const isSubmitting = contactForm && contactForm.dataset.submitting === 'true';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'form_submit' && isSubmitting) return;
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
    const cfg = window.PORTFOLIO_CONFIG;
    if (cvBtn && cfg && cfg.cvUrls) {
      cvBtn.setAttribute('href', cfg.cvUrls[currentLanguage] || cfg.cvUrls[DEFAULT_LANG]);
      if (cfg.cvFilenames) {
        cvBtn.setAttribute('download', cfg.cvFilenames[currentLanguage] || cfg.cvFilenames[DEFAULT_LANG]);
      }
    }

    document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLanguage } }));
  }

  window.i18n = {
    setLanguage(lang) {
      if (Object.prototype.hasOwnProperty.call(translations, lang)) {
        currentLanguage = lang;
        storageSet(LANG_KEY, lang);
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
