export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

export const languageOptions = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' }
] as const;

export type AppLanguage = (typeof languageOptions)[number]['code'];

export const defaultLanguage: AppLanguage = 'pt';

export const resources = {
  pt: {
    translation: {
      meta: {
        title: 'Angelo Peghim - Senior Data Analyst',
        description: 'Portfólio de Angelo Peghim, Senior Data Analyst especializado em Analytics, BI e Data Engineering'
      },
      navbar: {
        location: 'Campinas-SP',
        locationAria: 'Focar Campinas no globo',
        themeToggle: 'Alternar tema claro e escuro',
        home: 'Início',
        journey: 'Trajetória',
        skills: 'Skills',
        courses: 'Cursos',
        contact: 'Contato',
        letsTalk: 'Vamos conversar'
      },
      hero: {
        titleLine1: 'Engenheiro',
        titleLine2: 'Front-End',
        summary:
          'Projetando e desenvolvendo produtos focados em estabilidade técnica, fluidez nativa e código limpo.',
        email: 'E-mail',
        contactCta: 'Entre em contato',
        downloadCv: 'Baixar CV'
      },
      about: {
        title: 'Sobre Mim',
        paragraph1:
          'Senior Data Analyst com <highlight>mais de 6 anos de experiência</highlight> em Data Analytics, Analytics Engineering e Business Intelligence, entregando soluções end-to-end em ambientes globais e multifuncionais.',
        paragraph2:
          'Tenho forte atuação em <highlight>SQL, modelagem de dados, ETL/ELT, DBT, Snowflake</highlight> e plataformas de BI, transformando dados complexos em insights acionáveis que melhoram decisões, eficiência operacional e impacto de negócio.',
        paragraph3:
          'Minha atuação combina governança, padronização de métricas, automação de pipelines e enablement de self-service analytics, sempre com foco em clareza, confiabilidade e redução de custos.',
        yearsExperience: 'Anos de Experiência'
      },
      experience: {
        title: 'Experiência Profissional',
        items: [
          {
            title: 'Senior BI and Data Analyst',
            company: 'ANP Analytics',
            companyKey: 'anp',
            date: 'Jun/2024 - Atual',
            bullets: [
              'Liderei iniciativas de analytics comportamental e de produto, aumentando a retenção em 17% e reduzindo churn em 11%.',
              'Construí modelos escaláveis e camadas semânticas em SQL para self-service analytics e padronização de KPIs.',
              'Desenhei e executei A/B tests e análises de inferência causal para otimizar produto e campanhas.',
              'Desenvolvi dashboards e datasets em Power BI com DAX e Power Query para reporting executivo de alta performance.',
              'Automatizou fluxos de transformação com pipelines SQL e Airflow, elevando a confiabilidade dos dados.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'BEES (AB-Inbev)',
            companyKey: 'bees',
            date: 'Set/2022 - Jun/2024',
            bullets: [
              'Estruturei um ecossistema escalável de NPS global com Snowflake e DBT, elevando o NPS em 3 pontos.',
              'Desenvolvi um modelo de task attribution com Snowflake e Power BI, reduzindo em 20% o tempo de tomada de decisão.',
              'Otimizei pipelines e KPIs com Databricks e Snowflake, aumentando a confiabilidade do sistema em 30%.',
              'Migrei mais de 30 datasets para a gold layer, gerando economia mensal de US$ 30K com melhor governança e eficiência.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Abr/2022 - Set/2022',
            bullets: [
              'Automatizou extração e análise de dados, reduzindo em 50% o tempo de resposta operacional.',
              'Otimizei rotinas de reporting com Power BI e automações em Excel, economizando 5 horas semanais.',
              'Estruturei um Analytics Center para centralizar boas práticas e escalar a cultura orientada a dados.',
              'Contribuí com análises comportamentais para segmentação e modelo de risco de crédito.'
            ]
          },
          {
            title: 'Junior Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Jan/2020 - Abr/2022',
            bullets: [
              'Reduzi demandas ad hoc em 30% com reporting mais preciso e recorrente para stakeholders.',
              'Defini e visualizei mais de 50 KPIs em um projeto cross-funcional de estratégia de indicadores.',
              'Aumentei a eficiência operacional em 20% com rotinas analíticas e controles internos.',
              'Melhorei a performance geral em 10% com um dashboard abrangente de métricas.'
            ]
          },
          {
            title: 'Electrical Project Technician',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Mar/2016 - Jan/2020',
            bullets: [
              'Automatizei controles internos e desenvolvi KPIs e relatórios de produção para monitoramento operacional.',
              'Desenvolvi projetos elétricos, contribuindo para confiabilidade do sistema e qualidade da documentação técnica.'
            ]
          }
        ]
      },
      courses: {
        title: 'Formações',
        aluraDescription: 'Cursos e certificações complementares em dados, analytics e tecnologia.',
        items: [
          {
            title: 'Licenciatura e Bacharelado em Matemática',
            institution: 'UNICAMP',
            type: 'Graduação',
            period: '2016 - 2021'
          },
          {
            title: 'MBA em Big Data e Competitive Intelligence + Pós em Data Analysis',
            institution: 'Descomplica',
            type: 'MBA & Pós',
            period: '2022 - 2023'
          },
          {
            title: 'Pós-graduação em Data Science',
            institution: 'Descomplica',
            type: 'Pós-graduação',
            period: '2026 - Atual'
          }
        ]
      },
      skills: {
        title: 'Habilidades em Dados',
        frontendArchitecture: 'Analytics & BI',
        backendQuality: 'Engenharia & Plataforma de Dados',
        hardSkills: [
          { name: 'SQL Avançado', percentage: 95 },
          { name: 'Power BI & Visualização', percentage: 92 },
          { name: 'Python para Analytics', percentage: 85 },
          { name: 'Product Analytics & A/B Tests', percentage: 88 }
        ],
        backendSkills: [
          { name: 'Snowflake, DBT & Camadas Semânticas', percentage: 90 },
          { name: 'ETL / ELT, Airflow & Orquestração', percentage: 86 },
          { name: 'Modelagem de Dados & Arquitetura', percentage: 88 },
          { name: 'Governança & Self-Service Analytics', percentage: 87 }
        ]
      },
      footer: {
        subtitle: 'Data Analytics · Analytics Engineering · Business Intelligence',
        navigation: 'Navegação',
        contactTitle: 'Contato'
      }
    }
  },
  en: {
    translation: {
      meta: {
        title: 'Angelo Peghim - Senior Data Analyst',
        description: 'Portfolio of Angelo Peghim, Senior Data Analyst focused on Analytics, BI and Data Engineering'
      },
      navbar: {
        location: 'Campinas-BR',
        locationAria: 'Focus Campinas on the globe',
        themeToggle: 'Toggle light and dark theme',
        home: 'Home',
        journey: 'Journey',
        skills: 'Skills',
        courses: 'Courses',
        contact: 'Contact',
        letsTalk: "Let's talk"
      },
      hero: {
        titleLine1: 'Front-End',
        titleLine2: 'Engineer',
        summary:
          'Designing and building products focused on technical stability, native fluidity, and clean code.',
        email: 'E-mail',
        contactCta: 'Get in touch',
        downloadCv: 'Download CV'
      },
      about: {
        title: 'About Me',
        paragraph1:
          'Senior Data Analyst with <highlight>6+ years of experience</highlight> across Data Analytics, Analytics Engineering, and Business Intelligence, delivering end-to-end data solutions in global and cross-functional environments.',
        paragraph2:
          'Strong expertise in <highlight>SQL, data modeling, ETL/ELT pipelines, DBT, Snowflake</highlight>, and BI platforms, with a consistent track record of turning complex datasets into actionable insights.',
        paragraph3:
          'Experienced in building scalable data models, standardizing governance, and enabling self-service analytics to drive efficiency, clarity, and measurable business impact.',
        yearsExperience: 'Years of Experience'
      },
      experience: {
        title: 'Professional Experience',
        items: [
          {
            title: 'Senior BI and Data Analyst',
            company: 'ANP Analytics',
            companyKey: 'anp',
            date: 'Jun/2024 - Present',
            bullets: [
              'I led behavioral and product analytics initiatives, increasing retention by 17% and reducing churn by 11%.',
              'I built scalable SQL models and semantic layers to enable self-service analytics and KPI standardization.',
              'I designed and executed A/B tests and causal inference analyses to optimize features and campaigns.',
              'I developed high-performance executive reporting in Power BI using DAX and Power Query.',
              'I automated transformation workflows with SQL pipelines and Airflow, improving data reliability.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'BEES (AB-Inbev)',
            companyKey: 'bees',
            date: 'Sep/2022 - Jun/2024',
            bullets: [
              'I designed and launched a scalable global NPS reporting ecosystem using Snowflake and DBT, increasing NPS by 3 points.',
              'I built a task attribution model with Snowflake and Power BI, reducing decision-making time by 20%.',
              'I improved reliability by 30% and dashboard performance through pipeline optimization in Databricks and Snowflake.',
              'I migrated 30+ datasets to the gold layer, saving $30K/month through stronger governance and query efficiency.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Apr/2022 - Sep/2022',
            bullets: [
              'I automated data extraction and analytics processes, reducing response time by 50%.',
              'I streamlined reporting workflows with Power BI and Excel automation, saving 5 hours weekly.',
              'I established an Analytics Center to centralize workflows and scale a data-driven culture.',
              'I supported segmentation strategies and a credit risk model through behavioral analysis.'
            ]
          },
          {
            title: 'Junior Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Jan/2020 - Apr/2022',
            bullets: [
              'I reduced ad-hoc requests by 30% by delivering accurate and timely recurring reporting.',
              'I defined and visualized 50+ KPIs in a cross-department KPI strategy project.',
              'I boosted operational efficiency by 20% through analytical routines and internal controls.',
              'I improved overall performance by 10% with a comprehensive metrics dashboard.'
            ]
          },
          {
            title: 'Electrical Project Technician',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Mar/2016 - Jan/2020',
            bullets: [
              'I automated internal controls and developed production KPIs and reports to improve monitoring and decisions.',
              'I developed electrical projects, contributing to system reliability and technical documentation quality.'
            ]
          }
        ]
      },
      courses: {
        title: 'Education',
        aluraDescription: 'Complementary courses and certifications in data, analytics, and technology.',
        items: [
          {
            title: "Licentiate and Bachelor's Degree in Mathematics",
            institution: 'UNICAMP',
            type: "Bachelor's Degree",
            period: '2016 - 2021'
          },
          {
            title: 'MBA in Big Data and Competitive Intelligence + Postgraduate Degree in Data Analysis',
            institution: 'Descomplica',
            type: 'MBA & Postgraduate',
            period: '2022 - 2023'
          },
          {
            title: 'Postgraduate Degree in Data Science',
            institution: 'Descomplica',
            type: 'Postgraduate',
            period: '2026 - Present'
          }
        ]
      },
      skills: {
        title: 'Data Skills',
        frontendArchitecture: 'Analytics & BI',
        backendQuality: 'Data Engineering & Platform',
        hardSkills: [
          { name: 'Advanced SQL', percentage: 95 },
          { name: 'Power BI & Visualization', percentage: 92 },
          { name: 'Python for Analytics', percentage: 85 },
          { name: 'Product Analytics & A/B Tests', percentage: 88 }
        ],
        backendSkills: [
          { name: 'Snowflake, DBT & Semantic Layers', percentage: 90 },
          { name: 'ETL / ELT, Airflow & Orchestration', percentage: 86 },
          { name: 'Data Modeling & Architecture', percentage: 88 },
          { name: 'Governance & Self-Service Analytics', percentage: 87 }
        ]
      },
      footer: {
        subtitle: 'Data Analytics · Analytics Engineering · Business Intelligence',
        navigation: 'Navigation',
        contactTitle: 'Contact'
      }
    }
  },
  es: {
    translation: {
      meta: {
        title: 'Angelo Peghim - Senior Data Analyst',
        description: 'Portafolio de Angelo Peghim, Senior Data Analyst enfocado en Analytics, BI e Ingeniería de Datos'
      },
      navbar: {
        location: 'Campinas-BR',
        locationAria: 'Enfocar Campinas en el globo',
        themeToggle: 'Alternar tema claro y oscuro',
        home: 'Inicio',
        journey: 'Trayectoria',
        skills: 'Skills',
        courses: 'Cursos',
        contact: 'Contacto',
        letsTalk: 'Hablemos'
      },
      hero: {
        titleLine1: 'Ingeniero',
        titleLine2: 'Front-End',
        summary:
          'Diseñando y desarrollando productos enfocados en estabilidad técnica, fluidez nativa y código limpio.',
        email: 'E-mail',
        contactCta: 'Entrar en contacto',
        downloadCv: 'Descargar CV'
      },
      about: {
        title: 'Sobre Mí',
        paragraph1:
          'Senior Data Analyst con <highlight>más de 6 años de experiencia</highlight> en Data Analytics, Analytics Engineering y Business Intelligence, entregando soluciones end-to-end en entornos globales y multifuncionales.',
        paragraph2:
          'Fuerte experiencia en <highlight>SQL, modelado de datos, pipelines ETL/ELT, DBT, Snowflake</highlight> y plataformas de BI, transformando datos complejos en insights accionables.',
        paragraph3:
          'Con experiencia en modelos de datos escalables, gobernanza y self-service analytics para impulsar eficiencia, claridad e impacto de negocio.',
        yearsExperience: 'Años de Experiencia'
      },
      experience: {
        title: 'Experiencia Profesional',
        items: [
          {
            title: 'Senior BI and Data Analyst',
            company: 'ANP Analytics',
            companyKey: 'anp',
            date: 'Jun/2024 - Actualidad',
            bullets: [
              'Lideré iniciativas de analytics de comportamiento y producto, aumentando la retención en 17% y reduciendo churn en 11%.',
              'Construí modelos SQL y capas semánticas escalables para self-service analytics y estandarización de KPIs.',
              'Diseñé y ejecuté A/B tests y análisis de inferencia causal para optimizar funcionalidades y campañas.',
              'Desarrollé reporting ejecutivo de alto rendimiento en Power BI con DAX y Power Query.',
              'Automaticé flujos de transformación con pipelines SQL y Airflow.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'BEES (AB-Inbev)',
            companyKey: 'bees',
            date: 'Sep/2022 - Jun/2024',
            bullets: [
              'Diseñé y lancé un ecosistema escalable de reporting de NPS global con Snowflake y DBT, elevando el NPS en 3 puntos.',
              'Construí un modelo de atribución de tareas con Snowflake y Power BI, reduciendo en 20% el tiempo de decisión.',
              'Mejoré la confiabilidad en 30% y el rendimiento de dashboards con optimización de pipelines.',
              'Migré más de 30 datasets a la gold layer, generando ahorro mensual de $30K.'
            ]
          },
          {
            title: 'Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Abr/2022 - Sep/2022',
            bullets: [
              'Automaticé extracción y análisis de datos, reduciendo el tiempo de respuesta en 50%.',
              'Optimicé workflows de reporting con Power BI y automatizaciones en Excel, ahorrando 5 horas semanales.',
              'Creé un Analytics Center para centralizar procesos y escalar la cultura data-driven.',
              'Contribuí con análisis de comportamiento para segmentación y riesgo de crédito.'
            ]
          },
          {
            title: 'Junior Data Analyst',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Ene/2020 - Abr/2022',
            bullets: [
              'Reduje solicitudes ad hoc en 30% con reporting recurrente más preciso.',
              'Definí y visualicé más de 50 KPIs en un proyecto transversal de estrategia de indicadores.',
              'Aumenté la eficiencia operativa en 20% con rutinas analíticas y controles internos.',
              'Mejoré el desempeño general en 10% con un dashboard integral de métricas.'
            ]
          },
          {
            title: 'Electrical Project Technician',
            company: 'CPFL Energia',
            companyKey: 'cpfl',
            date: 'Mar/2016 - Ene/2020',
            bullets: [
              'Automaticé controles internos y desarrollé KPIs e informes de producción.',
              'Desarrollé proyectos eléctricos, contribuyendo a la confiabilidad del sistema y la calidad documental.'
            ]
          }
        ]
      },
      courses: {
        title: 'Formaciones',
        aluraDescription: 'Cursos y certificaciones complementarias en datos, analytics y tecnología.',
        items: [
          {
            title: 'Licenciatura y Bachillerato en Matemáticas',
            institution: 'UNICAMP',
            type: 'Grado',
            period: '2016 - 2021'
          },
          {
            title: 'MBA en Big Data y Competitive Intelligence + Posgrado en Data Analysis',
            institution: 'Descomplica',
            type: 'MBA & Posgrado',
            period: '2022 - 2023'
          },
          {
            title: 'Posgrado en Data Science',
            institution: 'Descomplica',
            type: 'Posgrado',
            period: '2026 - Actualidad'
          }
        ]
      },
      skills: {
        title: 'Habilidades de Datos',
        frontendArchitecture: 'Analytics & BI',
        backendQuality: 'Ingeniería & Plataforma de Datos',
        hardSkills: [
          { name: 'SQL Avanzado', percentage: 95 },
          { name: 'Power BI & Visualización', percentage: 92 },
          { name: 'Python para Analytics', percentage: 85 },
          { name: 'Product Analytics & A/B Tests', percentage: 88 }
        ],
        backendSkills: [
          { name: 'Snowflake, DBT & Capas Semánticas', percentage: 90 },
          { name: 'ETL / ELT, Airflow & Orquestación', percentage: 86 },
          { name: 'Modelado de Datos & Arquitectura', percentage: 88 },
          { name: 'Gobernanza & Self-Service Analytics', percentage: 87 }
        ]
      },
      footer: {
        subtitle: 'Data Analytics · Analytics Engineering · Business Intelligence',
        navigation: 'Navegación',
        contactTitle: 'Contacto'
      }
    }
  }
} as const;
