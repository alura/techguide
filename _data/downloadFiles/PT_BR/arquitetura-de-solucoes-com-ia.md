# Arquitetura de Soluções com IA
## Nivel 1

### Arquitetura de Soluções: papel do arquiteto e pensamento sistêmico:
- Analise o contexto de negócio e alinhe decisões arquiteturais às metas da empresa.
- Traduza requisitos e expectativas entre áreas de negócio e equipes técnicas, comunicando-se sem jargões.
- Mapeie fluxos de comunicação entre sistemas e identifique gargalos que impactam a experiência do usuário.
- Proponha estratégias de desacoplamento e migração de arquiteturas síncronas para assíncronas utilizando mensageria.
- Documente decisões arquiteturais com Architecture Decision Records (ADRs) e produza diagramas C4 para comunicação clara.
- Avalie trade-offs considerando prazos, custos e ROI, incluindo migrações de MySQL para MongoDB e uso de IA para simulações.
#### Conteúdos Alura:
- `Curso` Arquitetura de Soluções: papel do arquiteto e pensamento sistêmico (https://cursos.alura.com.br/course/papel-do-arquiteto-e-pensamento-arquitetural)

### Domain-Driven Design: modelagem tática e arquitetura orientada a negócio:
- Estabeleça o domínio como centro da arquitetura e articule o propósito do software ao negócio.
- Delimite contextos e construa mapas de contexto para separar subdomínios e responsabilidades.
- Modele elementos táticos do DDD — entidades, objetos de valor, agregados e serviços — preservando regras de negócio.
- Projete integrações assíncronas com eventos de negócio, aplicando padrões como outbox e mensageria para reduzir acoplamento.
- Defina estratégias para modernizar sistemas legados usando Change Data Capture e camadas anticorrupção.
- Organize dados analíticos em camadas (bronze, silver, gold) e aplique princípios de data mesh para tratar dados como produtos.
#### Conteúdos Alura:
- `Curso` Domain-Driven Design: modelagem tática e arquitetura orientada a negócio (https://cursos.alura.com.br/course/modelagem-dominio-arquitetura-orientada-a-negocio)

### Requisitos Não Funcionais: atributos de qualidade e priorização:
- Entenda como requisitos não funcionais influenciam decisões arquiteturais.
- Avalie atributos como latência, disponibilidade, segurança, escalabilidade e confiabilidade.
- Use métricas arquiteturais para analisar a qualidade de uma solução.
- Identifique conflitos entre requisitos e tome decisões mais equilibradas.
- Aprenda a priorizar requisitos de qualidade de acordo com o contexto do sistema.
- Evite erros comuns ao definir critérios arquiteturais para sistemas modernos.
#### Conteúdos Alura:
- `Curso` Requisitos Não Funcionais: atributos de qualidade e priorização (https://cursos.alura.com.br/course/requisitos-nao-funcionais-qualidade-arquitetural)

### Decisões arquiteturais: ADRs, trade-offs e governança técnica:
- Documente decisões arquiteturais por meio de ADRs para preservar conhecimento e facilitar onboarding e rastreabilidade.
- Avalie alternativas técnicas usando matrizes de decisão e metodologias como ATAM e CBAM.
- Analise impactos financeiros e de longo prazo aplicando conceitos de TCO e ROI em decisões arquiteturais.
- Priorize decisões reversíveis e práticas de fail fast para reduzir dívida técnica e evitar over‑engineering.
- Adote a abordagem Just Enough Architecture e escolha tecnologias maduras com a técnica Choosing Boring Technology.
- Comunique e justifique decisões para stakeholders, promovendo governança distribuída, accountability e alinhamento com o negócio.
#### Conteúdos Alura:
- `Curso` Decisões arquiteturais: ADRs, trade-offs e governança técnica (https://cursos.alura.com.br/course/tomada-decisao-arquitetural-trade-offs)

### Documentação Arquitetural: comunicação técnica e diagramas para stakeholders:
- Use a documentação arquitetural como ferramenta de alinhamento entre times.
- Crie diagramas mais claros e úteis com apoio de modelos de documentação.
- Comunique decisões arquiteturais para públicos técnicos e não técnicos.
- Estruture documentos que apoiem decisão, governança e evolução dos sistemas.
- Transforme a arquitetura em uma narrativa compreensível para diferentes stakeholders.
- Evite erros comuns que tornam a documentação confusa, desatualizada ou pouco útil.
#### Conteúdos Alura:
- `Curso` Documentação Arquitetural: comunicação técnica e diagramas para stakeholders (https://cursos.alura.com.br/course/documentacao-arquitetural-comunicacao-tecnica)

### Microsserviços: migração de monólitos e modularização:
- Reconheça as características, vantagens e limitações de monólitos, monólitos modulares e microserviços.
- Avalie o contexto do negócio para justificar escolhas arquiteturais baseadas em requisitos e dados.
- Planeje estratégias de migração aplicando padrões como Strangler Fig, Anti-Corruption Layer e Branch by Abstraction.
- Defina bounded contexts e organize módulos para aumentar coesão e reduzir acoplamento no código.
- Projete mecanismos de comunicação entre serviços, considerando abordagens síncronas, assíncronas, sagas e eventos.
- Implemente práticas de CI/CD, testes de integração e observabilidade para suportar deploys independentes e debug end-to-end.
#### Conteúdos Alura:
- `Curso` Microsserviços: migração de monólitos e modularização (https://cursos.alura.com.br/course/arquiteturas-monoliticas-modulares-distribuidas)

### Performance: decisão arquitetural, latência e cache:
- Entenda performance como uma decisão arquitetural, não apenas como otimização técnica.
- Diferencie latência percebida e latência real ao projetar experiências mais eficientes.
- Planeje arquiteturas orientadas a throughput, volume e capacidade de resposta.
- Use cache como estratégia arquitetural para reduzir gargalos e melhorar desempenho.
- Avalie o impacto de dados, integrações e dependências externas na performance.
- Tome decisões mais equilibradas entre desempenho, custo e complexidade.
#### Conteúdos Alura:
- `Curso` Performance: decisão arquitetural, latência e cache (https://cursos.alura.com.br/course/performance-como-decisao-arquitetural)
## Nivel 2

### Cloud Native: arquitetura, multicloud e FinOps:
- Analise o contexto de negócio e identifique a estratégia de migração mais adequada.
- Compare abordagens lift-and-shift e Cloud Native para justificar decisões arquiteturais.
- Projete aplicações escaláveis aplicando princípios do 12‑Factor e desenho de microserviços.
- Implemente padrões de containerização e orquestração para garantir portabilidade e resiliência.
- Defina estratégias Multi‑Cloud e medidas para mitigar vendor lock‑in.
- Aplique técnicas de observabilidade e design de falhas para aumentar disponibilidade.
- Otimize custos em nuvem com práticas FinOps e alternativas como instâncias spot e serverless.
#### Conteúdos Alura:
- `Curso` Cloud Native: arquitetura, multicloud e FinOps (https://cursos.alura.com.br/course/arquiteturas-cloud-native-e-multi-cloud)

### Sistemas distribuídos: integrações resilientes e orientadas a eventos:
- Diferencie comunicações síncronas e assíncronas e avalie seus impactos no acoplamento, resiliência e desempenho do sistema.
- Aplique padrões de resiliência (Circuit Breaker, Retry com backoff exponencial, Bulkhead e Timeouts) para evitar falhas em cascata.
- Projete soluções orientadas a eventos definindo produtores, canais e consumidores e selecionando padrões de eventos adequados (Event Notification, Event Carried State Transfer, Event Sourcing).
- Gerencie consistência e transações em ambientes distribuídos usando estratégias ACID/BASE, sagas e mecanismos de compensação para resolver conflitos.
- Desenhe integrações entre sistemas legados e microsserviços empregando padrões como CQRS, Transactional Outbox e Change Data Capture.
- Avalie e escolha tecnologias de mensageria (Kafka, RabbitMQ), considerando garantias de entrega, idempotência, ordenação e monitoramento operacional.
#### Conteúdos Alura:
- `Curso` Sistemas distribuídos: integrações resilientes e orientadas a eventos (https://cursos.alura.com.br/course/arquiteturas-distribuidas-e-integracao-de-sistemas)

### Segurança Arquitetural: modelagem de ameaças e Zero Trust:
- Reconheça a segurança como requisito arquitetural e avalie riscos conforme o contexto de negócio.
- Modele ameaças com STRIDE e PASTA para priorizar controles e mitigações.
- Projete arquiteturas alinhadas ao modelo Zero Trust para reduzir a confiança implícita entre componentes.
- Defina estratégias de autenticação e autorização robustas, considerando MFA, OAuth2, OpenID Connect e tokens.
- Elabore políticas de segurança para APIs, incluindo validação de entradas, limites de taxa e uso de gateways.
- Combine microsegmentação e práticas de service mesh para proteger microserviços e aplicar controles granulares.
- Utilize inteligência artificial para apoiar a análise de ameaças, gerar diagramas e automatizar workflows de segurança.
#### Conteúdos Alura:
- `Curso` Segurança Arquitetural: modelagem de ameaças e Zero Trust (https://cursos.alura.com.br/course/seguranca-arquitetural-threat-modeling)

### Gestão de incidentes: arquitetura em cenários de crise:
- Atue como condutor técnico em war rooms, coordenando decisões entre operação, infraestrutura e negócios.
- Analise fluxos críticos e identifique pontos de falha para priorizar respostas e mitigação.
- Implemente estratégias de isolamento e resiliência, como circuit breaking, autoescalonamento e self-healing.
- Colete e normalize evidências seguindo 5W2H e normas como ISO 27037 para auditoria e pós-mortem.
- Estabeleça SLIs e SLOs alinhados a metas de negócio e use métricas para guiar decisões de recuperação.
- Conduza análises pós-incidente e aplique engenharia de pós-incidente e práticas de chaos engineering para reduzir risco sistêmico.
#### Conteúdos Alura:
- `Curso` Gestão de incidentes: arquitetura em cenários de crise (https://cursos.alura.com.br/course/gestao-de-incidentes-arquitetura-em-cenarios-de-crise)
## Habilidade Auxiliar: Plataforma, dados e operação 

### Desenvolvimento e Gestão de APIs:
- Entender os fundamentos do desenvolvimento de APIs RESTful.
- Aprender a projetar, implementar e documentar APIs de forma eficiente.
- Conhecer práticas de segurança, versionamento e gerenciamento do ciclo de vida de APIs.
- Utilizar ferramentas de gerenciamento de APIs para monitorar, analisar e escalar serviços.
#### Conteúdos Alura:
- `Curso` APIs com Node.js e Express (https://cursos.alura.com.br/formacao-node-js-express)
- `Curso` Django REST APIs: crie aplicações REST em Python (https://cursos.alura.com.br/formacao-django-rest)
- `Curso` Curso de .NET 6: criando uma web API (https://cursos.alura.com.br/course/dotnet-criando-web-api)
- `Curso` Curso de Spring Boot 3: desenvolva uma API Rest em Java (https://cursos.alura.com.br/course/spring-boot-3-desenvolva-api-rest-java)

### Kafka:
- O Apache Kafka é uma plataforma distribuída de transmissão de dados que é capaz de publicar, subscrever, armazenar e processar fluxos de registro em tempo real. Essa plataforma foi desenvolvida para processar fluxos de dados provenientes de diversas fontes e entregá-los a vários clientes.
- Utilizar o Kafka para comunicação assíncrona
- Criar microsserviços com Kafka
- Criar produtores e consumidores
- Entender como usar o Kafka para paralelismo e execução serializada
- Obter garantias relativas ao envio ou entrega das mensagens
#### Conteúdos
- `Site` Red Hat: O que é Apache Kafka? (https://www.redhat.com/pt-br/topics/integration/what-is-apache-kafka)
- `Artigo` Kafka — Produzindo mensagens com Java (https://medium.com/experiencecode/kafka-produzindo-mensagens-com-java-13d326223507)
- `Artigo` Criando consumers e producers em Kafka com Java (https://ivanqueiroz.dev/2020/09/2020-09-26-consumer-producer-kafka.html)
- `Artigo` Apache Kafka — Aprendendo na prática (https://medium.com/trainingcenter/apache-kafka-codifica%C3%A7%C3%A3o-na-pratica-9c6a4142a08f)
- `YouTube` Rodrigo Freitas: Java - Kafka para Iniciantes (https://www.youtube.com/watch?v=3xxb_QyrFnw)
- `YouTube` Expertos Tech: Como conectar o JAVA com o APACHE KAFKA (https://www.youtube.com/watch?v=Vc6kvqaU1Jg)
#### Conteúdos Alura:
- `YouTube` Alura: O que é Kafka? (https://www.youtube.com/watch?v=G6Tcy7hNdA8)
- `YouTube` Alura: Começando com Kafka - Hipsters Ponto Talks 12 (https://www.youtube.com/watch?v=aaCqcX30pzc)
- `Podcast` Hipsters.Tech: Tudo sobre Kafka - Hipsters On The Road 14 (https://www.alura.com.br/podcast/hipsterstech-tudo-sobre-kafka-hipsters-on-the-road-14-a411)
- `Curso` Formação Apache Kafka (https://www.alura.com.br/formacao-kafka)
- `Site` Livro Apache Kafka e Spring Boot da Casa do Código (https://www.casadocodigo.com.br/products/livro-apache-kafka)

### Contêineres:
- Os contêineres são pacotes de software que contêm todos os elementos necessários para serem executados em qualquer ambiente. Gerenciamento de contêineres é uma área crucial na computação em nuvem e DevOps, que envolve o uso de tecnologias para automatizar o processo de criação, implantação, escalonamento e monitoramento de contêineres. Contêineres são unidades de software padronizadas que permitem aos desenvolvedores empacotar todas as dependências de um aplicativo (código, bibliotecas, configurações, etc.) em um único pacote. Isso permite que o aplicativo seja executado de forma consistente em qualquer ambiente de infraestrutura.
- A tecnologia de contêineres, como exemplificada pelo Docker, fornece um ambiente consistente e portátil para desenvolvimento, teste e implantação de aplicativos, o que é vital para o trabalho eficiente de engenharia de dados. Além disso, o Kubernetes, um sistema de orquestração de contêineres, permite o gerenciamento, a automação e a escalabilidade de aplicações baseadas em contêineres em ambientes de produção. Dominar esses conceitos e tecnologias possibilita a engenheiros de dados construir e manter pipelines de dados eficientes e confiáveis.
- O Kubernetes (também conhecido como k8s ou kube) é uma plataforma de orquestração de containers open source que automatiza grande parte dos processos manuais necessários para implantar, gerenciar e escalar aplicações em containers.
- Isolar seu software para funcionar independentemente
- Implantar software em clusters
- Modularizar seu sistema em pacotes menores
- Conhecer a plataforma Docker
- Conhecer Kubernetes
#### Conteúdos
- `Site` IBM: Contêineres (https://www.ibm.com/br-pt/cloud/learn/containers)
- `Site` HPE: O que são contêineres? (https://www.hpe.com/br/pt/what-is/containers.html)
- `Site` Google Cloud: O que são contêineres? (https://cloud.google.com/learn/what-are-containers?hl=pt-br)
- `Site` Azure: O que é um contêiner? (https://azure.microsoft.com/pt-br/resources/cloud-computing-dictionary/what-is-a-container/)
- `Artigo` Red Hat: O que é Kubernetes (https://www.redhat.com/pt-br/topics/containers/what-is-kubernetes)
- `Artigo` Azure: O que é Kubernetes? (https://azure.microsoft.com/pt-br/topic/what-is-kubernetes/)
- `Artigo` Kubernetes - Guia de Referência Gratuito (https://renatogroffe.medium.com/kubernetes-guia-de-refer%C3%AAncia-gratuito-a2c1be8e7593)
- `YouTube` Código Fonte TV: Containers // Dicionário do Programador (https://www.youtube.com/watch?v=-pUZBovqRcU)
- `YouTube` Código Fonte TV: Kubernetes // Dicionário do Programador (https://www.youtube.com/watch?v=mVL0nOM3AGo)
- `YouTube` Insight Lab: Revisão Docker - Curso de Introdução ao Kubernetes (https://www.youtube.com/watch?v=bcRArpK00OU)
- `YouTube` Pisani da ArcH: Kubernetes - entenda e comece a arquitetar agora mesmo (https://www.youtube.com/watch?v=XjaqTqm7g58)
#### Conteúdos Alura:
- `Artigo` O que é Kubernetes (https://www.alura.com.br/artigos/o-que-e-kubernetes)
- `Artigo` Criando volumes com Docker (https://www.alura.com.br/artigos/criando-volumes-com-docker)
- `Artigo` Docker Compose para compor uma aplicação (https://www.alura.com.br/artigos/compondo-uma-aplicacao-com-o-docker-compose)
- `YouTube` Alura: O que são Containers? (https://www.youtube.com/watch?v=jv4_sLlGOS0)
- `YouTube` Alura: Containers, Docker e Kubernetes (com Giovanni Bassi) (https://www.youtube.com/watch?v=wxLvvMxzc1Q)
- `Podcast` Hipsters.tech: Containers e Docker - Hipsters 75 (https://www.alura.com.br/podcast/hipsterstech-containers-e-docker-hipsters-75-a511)
- `Podcast` Hipsters.tech: Kubernetes - Hipsters 177 (https://www.alura.com.br/podcast/kubernetes-hipsters-177-a389)
- `Podcast` Hipsters.tech: Microsserviços e Kubernetes na Americanas.com - Hipsters On The Road 56 (https://www.alura.com.br/podcast/microsservicos-e-kubernetes-na-americanas-com-hipsters-on-the-road-56-a857)
- `Curso` Formação Orquestração de containers com Kubernetes (https://www.alura.com.br/formacao-kubernetes)
- `Curso` Curso Docker: criando e gerenciando containers (https://www.alura.com.br/curso-online-docker-criando-gerenciando-containers)
- `Curso` Curso Kubernetes: Pods, Services e ConfigMaps (https://www.alura.com.br/curso-online-kubernetes-pods-services-configmap)
- `Curso` Curso Kubernetes: Deployments, Volumes e Escalabilidade (https://www.alura.com.br/curso-online-kubernetes-deployments-volumes-escalabilidade)
- `Curso` Curso Google Kubernetes Engine (https://www.alura.com.br/curso-online-google-kubernetes-engine-primeiros-passos)
- `Curso` Curso Kubernetes na Digital Ocean: gerenciando aplicações conteinerizadas (https://www.alura.com.br/curso-online-kubernetes-digital-ocean)
- `Curso` Curso Amazon EKS: gerenciando aplicações conteinerizadas com Kubernetes (https://www.alura.com.br/curso-online-amazon-eks-kubernetes)
- `Curso` Curso Azure: gerencie Kubernetes com AKS e ACR (https://www.alura.com.br/curso-online-azure-gerencie-kubernetes-com-aks-acr)

### Entrega e integração contínuas (CI/CD):
- CI/CD é a abreviação de Continuous Integration/Continuous Delivery, traduzindo para o português "entrega e integração contínuas". Trata-se de uma prática de desenvolvimento de software que visa tornar a integração de código mais eficiente por meio de builds e testes automatizados.
- Automatizar a integração de código entre varias partes da equipe se tornou cada vez mais importante, ja que assim é possivel acelerar o desenvolvimento e diminiur o tempo de entrega de software.
- Executar testes automatizados da aplicação para verificar seu funcionamento.
- Realizar a entrega de atualizações de forma automatica e com segurança.
- Realizar testes de conexão e testes de carga para evitar que a aplicação apresente problemas ao ser atualizada.
#### Conteúdos
- `Artigo` O que é CI/CD? (https://www.redhat.com/pt-br/topics/devops/what-is-ci-cd)
- `Artigo` Sobre integração contínua (https://docs.github.com/pt/actions/automating-builds-and-tests/about-continuous-integration)
- `YouTube` Código Fonte TV: Pipeline (CD/CI) | Dicionário do Programador (https://www.youtube.com/watch?v=AZtTd3pFVTY)
#### Conteúdos Alura:
- `Artigo` Entrega e integração contínua de aplicações Vue (https://www.alura.com.br/artigos/entrega-e-integracao-continua-de-aplicacoes-vue)
- `Artigo` GitOps: o que é? (https://www.alura.com.br/artigos/o-que-e-git-ops)
- `Artigo` Tipos de testes: quais os principais e por que utilizá-los? (https://www.alura.com.br/artigos/tipos-de-testes-principais-por-que-utiliza-los)
- `Podcast` Integração Contínua, Deploy Contínuo e Github Actions (https://cursos.alura.com.br/extra/hipsterstech/integracao-continua-deploy-continuo-e-github-actions-hipsters-213-a335)
- `Podcast` Testes Automatizados (https://cursos.alura.com.br/extra/hipsterstech/testes-automatizados-hipsters-51-a535)
- `Curso` Curso Integração Contínua: mais qualidade e menos risco no desenvolvimento (https://cursos.alura.com.br/course/desenvolvimento-software-integracao-continua)
- `Curso` Curso Entrega Contínua: confiabilidade e qualidade na implantação de software (https://cursos.alura.com.br/course/entrega-continua-confiabilidade-qualidade)
- `Curso` Formação: Integração Contínua e Entrega Contínua (https://cursos.alura.com.br/formacao-integracao-continua-entrega-continua)

### Engenharia de Confiabilidade de Sites (SRE):
- A Engenharia de Confiabilidade de Sites (SRE) é a prática de usar ferramentas de software para automatizar tarefas de infraestrutura de TI, como gerenciamento de sistemas e monitoramento de aplicativos.
- Coletar métricas sobre a sáude da aplicação e da máquina em que ela se encontra
- Montar dashboards para analisar todas as informações coletadas
#### Conteúdos
- `Site` AWS: O que é engenharia de confiabilidade dos sites? (https://aws.amazon.com/pt/what-is/sre/)
- `Site` Google Cloud: Medição de DevOps - monitoramento e observabilidade (https://cloud.google.com/architecture/devops/devops-measurement-monitoring-and-observability?hl=pt-br)
- `Site` Red Hat: O que é Jaeger? (https://www.redhat.com/pt-br/topics/microservices/what-is-jaeger)
- `Artigo` Conceitos de DevOps e SRE (https://medium.com/sysadminas/conceitos-de-devops-e-sre-bbb05bb3c9fe)
- `YouTube` Google Cloud Events: Introdução ao Site Reliability Engineering (SRE) (https://www.youtube.com/watch?v=DNuSRFIAgxQ&ab_channel=GoogleCloudEvents)
- `YouTube` Estudando Devops: O que é DevOps? | O que é SRE? (https://www.youtube.com/watch?v=E__bROyybgc)
- `YouTube` IBM Technology: Observability vs. APM vs. Monitoring (inglês) (https://www.youtube.com/watch?v=CAQ_a2-9UOI)
#### Conteúdos Alura:
- `Podcast` SRE: Site Reliability Engineering – Hipsters #187 (https://www.hipsters.tech/sre-site-reliability-engineering-hipsters-187/)
- `Podcast` SRE, Segurança e DevOps no Pipefy - Hipsters On The Road #25 (https://www.hipsters.tech/sre-seguranca-e-devops-no-pipefy-hipsters-on-the-road-25/)
- `Podcast` Observabilidade no Itaú – Hipsters Ponto Tech #334 (https://www.hipsters.tech/observabilidade-no-itau-hipsters-ponto-tech-334/)
- `Podcast` Ferramentas de Monitoramento e Observabilidade - Hipsters Ponto Tech #281 (https://www.alura.com.br/podcast/hipsterstech-ferramentas-de-monitoramento-e-observabilidade-hipsters-ponto-tech-281-a1317)
- `Curso` SRE - Engenharia de Confiabilidade de Sites (https://www.alura.com.br/videos/sre-engenharia-de-confiabilidade-de-sites-c1112)
- `Curso` Curso SRE: entenda a confiabilidade dos sistemas (https://cursos.alura.com.br/course/sre-entenda-confiabilidade-sistemas)
- `Curso` Curso Observabilidade: coletando métricas de uma aplicação com Prometheus (https://www.alura.com.br/curso-online-observabilidade-prometheus)
- `Curso` Curso Monitoramento: Prometheus, Grafana e Alertmanager (https://www.alura.com.br/curso-online-monitoramento-prometheus-grafana-alertmanager)
- `Curso` Curso Confiabilidade: garantindo o estado de integridade de sistemas através de logs (https://www.alura.com.br/curso-online-confiabilidade-garantindo-estado-integridade)
- `Curso` Curso Confiabilidade: centralizando logs com Grafana Loki (https://www.alura.com.br/curso-online-confiabilidade-centralizando-logs-grafana-loki)
- `Curso` Curso Rastreamento: fazendo tracing com Jaeger e OpenTelemetry (https://www.alura.com.br/curso-online-rastreamento-tracing-jaeger-opentelemetry)
- `Curso` Formação SRE (https://www.alura.com.br/formacao-sre)

### Bancos de dados não relacionais:
- Os bancos de dados não relacionais, também conhecidos como bancos de dados NoSQL, são uma alternativa aos bancos de dados relacionais tradicionais. Eles são particularmente adequados para lidar com grandes volumes de dados estruturados e não estruturados e são capazes de escalar horizontalmente em vários servidores para suportar cargas de trabalho pesadas. Entre os bancos de dados NoSQL mais populares estão o MongoDB e o Datomic. Neste segmento, você aprenderá os fundamentos dos bancos de dados NoSQL, suas características e usos típicos.
#### Conteúdos
- `Site` AWS: O que é NoSQL? (https://aws.amazon.com/pt/nosql/)
- `Artigo` NoSQL — O que são? Onde habitam? Do que se alimentam? (https://medium.com/permalink-univesp/nosql-o-que-s%C3%A3o-onde-habitam-do-que-se-alimentam-2ccd4cc39571)
- `YouTube` Código Fonte TV: MongoDB (O Banco de Dados NoSQL mais Legal) (https://www.youtube.com/watch?v=4dTI1mVLX3I)
- `Artigo` Principais diferenças de um banco de dados tradicional e o MongoDB (https://papito.medium.com/principais-diferen%C3%A7as-de-um-banco-de-dados-tradicional-e-o-mongodb-4fc1117453f8)
- `YouTube` Ricardo Leme: Introdução ao NoSQL-MongoDB (https://www.youtube.com/watch?v=kedLyo95fGU&list=PLyqlZW5s3wkoMhARQKp3s4YtaeKucb0Xj)
#### Conteúdos Alura:
- `Artigo` MongoDB: o que é, quais suas características e benefícios e como trabalhar nessa ferramenta (https://www.alura.com.br/artigos/mongodb)
- `Artigo` Cassandra ou MongoDB, qual a melhor escolha para o meu projeto? (https://www.alura.com.br/artigos/cassandra-ou-mongodb-qual-a-melhor-escolha-para-o-meu-projeto)
- `Curso` MongoDB (https://cursos.alura.com.br/formacao-mongodb)
- `Curso` Datomic (https://cursos.alura.com.br/formacao-datomic)

### Cloud - Provedores:
- Conhecer os principais provedores de serviços em nuvem e suas ofertas.
- Comparar as características e serviços oferecidos por diferentes provedores.
- Entender como selecionar o provedor de serviços em nuvem adequado para suas necessidades.
- Explorar as tendências e inovações no mercado de serviços em nuvem.
#### Conteúdos
- `YouTube` O que é Google Cloud e por que aprender? (https://www.youtube.com/shorts/Lzq3f1DHWcI)
- `YouTube` Gabs Ferreira: Por que investir e estudar cloud? (https://www.youtube.com/watch?v=Z45BTNeZ1l0)
#### Conteúdos Alura:
- `Artigo` AWS: Guia sobre o que é Amazon Web Services, seus Serviços e Certificações (https://www.alura.com.br/artigos/aws)
- `Artigo` Conheça o Microsoft Azure: ferramenta para criar serviços de nuvem (https://www.alura.com.br/artigos/microsoft-azure-ferramenta-servicos-de-nuvem)
- `Artigo` Cloud: o que é, História e Guia da computação em nuvem (https://www.alura.com.br/artigos/cloud)
- `YouTube` AWS, Google Cloud e Azure: Por onde começar? (https://www.youtube.com/watch?v=z9k6rsdmWc0&t=300s)
- `Curso` Formação Começando em Cloud Computing (https://cursos.alura.com.br/formacao-cloud-computing)
## Habilidade Auxiliar: Negócio, liderança e IA 

### Análise de negócios:
- A análise de negócios auxilia os analistas de BI a coletar e analisar as necessidades empresariais, alinhando as soluções de BI com os objetivos.
- Permitir uma comunicação eficaz e tradução de requisitos entre usuários de negócios e equipes técnicas.
- Aprimora a modelagem de dados e o design de relatórios para saídas de BI precisas e perspicazes.
- Facilitar a colaboração com os stakeholders, garantindo que os projetos de BI atendam às expectativas.
- Contribuir para uma melhor tomada de decisões, analisando processos e propondo soluções baseadas em dados.
#### Conteúdos
- `Artigo` Você sabe qual o papel do BA (Business Analyst) numa equipe de dados? (https://medium.com/data-hackers/voc%C3%AA-sabe-qual-o-papel-do-ba-business-analyst-numa-equipe-de-dados-1024da64075f)
- `Curso` Como analisar o mercado (https://sebrae.com.br/sites/PortalSebrae/cursosonline/como-analisar-o-mercado,1d70b8a6a28bb610VgnVCM1000004c00210aRCRD)
- `Curso` Análise de negócio: pesquisa de mercado (https://sebrae.com.br/sites/PortalSebrae/cursosonline/analise-de-negocio-pesquisa-de-mercado,f380b8a6a28bb610VgnVCM1000004c00210aRCRD)
#### Conteúdos Alura:
- `Curso` Formação Gestão da Inovação (https://cursos.alura.com.br/formacao-gestao-inovacao)
- `Curso` Formação Marketing Analytics (https://cursos.alura.com.br/formacao-marketing-analytics)

### Conhecendo a liderança técnica:
- Entender o contexto de atuação do Tech Lead no mercado de tecnologia, reconhecendo seu papel e impacto nas equipes
- Identificar as habilidades e competências essenciais para desenvolver um perfil eficaz de Tech Lead
- Compreender as diferenças entre liderança técnica e liderança comum, e como essas distinções influenciam na gestão de equipes e projetos
- Planejar o desenvolvimento de uma carreira em tecnologia, focando nas demandas e oportunidades do mercado para Tech Leads
#### Conteúdos
- `Artigo` Tipos de liderança e suas principais características (https://blog.itau.com.br/empresas/confira-8-principais-tipos-de-lideranca)
- `Artigo` Liderança técnica: dicas para alavancar sua carreira (https://ciandt.com/br/pt-br/article/como-alavancar-sua-carreira-de-desenvolvimento-para-lideranca-tecnica)
#### Conteúdos Alura:
- `Curso` Profissão Tech Lead: conhecendo a liderança técnica (https://cursos.alura.com.br/course/profissao-tech-lead-conhecendo-lideranca-tecnica)
- `Podcast` Tech Lead em Lisboa, Portugal, Dev Sem Fronteiras #62 (https://cursos.alura.com.br/extra/devsemfronteiras/tech-lead-em-lisboa-portugal-dev-sem-fronteiras-62-a1882)
- `Artigo` Dev Leaders Conference: destaques do evento para líderes tech (https://www.alura.com.br/artigos/dev-leaders-conference)

### Habilidades de comunicação:
- Um bom nível de comunicação facilita o atingimento de objetivos, resolução de problemas, além de aumentar a produtividade, porque cada profissional saberá exatamente o que se espera dele e transmitir com clareza suas ideias.
#### Conteúdos
- `YouTube` As 3 Principais Habilidades de Comunicação para se Destacar Em 2024 | Óh Quem Fala (https://www.youtube.com/watch?v=0gtLy5Spq2s)
- `YouTube` Elementos da comunicação - Brasil Escola (https://www.youtube.com/watch?v=i-3h6ptGEMs)
- `YouTube` Resumo fácil para entender os elementos da comunicação (https://www.youtube.com/watch?v=fKFxDD2xjBU)
#### Conteúdos Alura:
- `Curso` Formação Comunicação (https://cursos.alura.com.br/formacao-comunicacao)

### OKRs:
- OKRs (Objectives and Key Results) são uma metodologia de definição de metas que alinham objetivos claros e resultados mensuráveis para alcançar desempenho e foco organizacional.
- Defina objetivos claros e inspiradores.
- Estabeleça resultados mensuráveis que indicam o sucesso.
- Mantenha OKRs visíveis a todos na organização.
- Garanta que OKRs de diferentes níveis estejam alinhados.
- Revise e ajuste OKRs em ciclos trimestrais.
- Defina metas desafiadoras para incentivar o crescimento.
- Concentre esforços nas prioridades estratégicas.
#### Conteúdos
- `Artigo` OKR: o que é a metodologia e como definir seus objetivos (https://www.cursospm3.com.br/blog/okr-o-que-e-como-definir-seus-objetivos/)
- `Artigo` OKR: o que é e como implementar (https://www.qulture.rocks/blog/okrs-o-que-sao-como-implementar)
- `Artigo` OKR: o que é, como a metodologia pode ajudar sua empresa e exemplos para você implementar (https://www.rdstation.com/blog/marketing/o-que-okr/)
#### Conteúdos Alura:
- `Podcast` OKRs funcionam? - Hipsters Ponto Tech #274 (https://cursos.alura.com.br/extra/hipsterstech/okrs-funcionam-hipsters-ponto-tech-274-a1170)
- `Curso` OKR: construindo metas ágeis (https://cursos.alura.com.br/course/okr-construindo-metas-ageis)
- `Curso` OKR: direcionando seu negócio para resultados (https://cursos.alura.com.br/course/okr-direcionando-negocio-resultados)

### Letramento em IA: competências essenciais e domínio crítico:
- Entenda as diferenças entre IA tradicional, aprendizagem de máquina, aprendizagem profunda e IA generativa.
- Identifique quais tarefas são adequadas para automação com IA e quando exigir supervisão humana.
- Ajuste parâmetros de modelos de linguagem, como temperatura, para equilibrar criatividade e coerência.
- Estruture e refine prompts para obter respostas mais precisas e reduzir vieses e alucinações.
- Aplique práticas de segurança e conformidade com a LGPD ao usar ferramentas de IA em ambientes corporativos.
- Extraia insights acionáveis de dados não estruturados para apoiar decisões estratégicas.
#### Conteúdos Alura:
- `Curso` Letramento em IA: competências essenciais e domínio crítico (https://cursos.alura.com.br/course/letramento-em-ia-competencias-essenciais-dominio-critico)

### Protocolos e arquitetura para construção de agentes: MCP, A2A, AG-UI e Backend for Agents (BFA):
- Projete arquiteturas de agentes de IA utilizando protocolos como MCP, A2A e AG-UI para comunicação e integração entre sistemas.
- Implemente uma camada Backend for Agents (BFA) para desacoplar lógica de negócio, promover reuso e organizar fluxos complexos.
- Construa sistemas multiagente com orquestração, roteamento de intenções e integração entre diferentes agentes especializados.
- Desenvolva serviços backend com FastAPI e FastMCP, utilizando padrões como JSON-RPC e APIs HTTP para comunicação distribuída.
- Crie interfaces interativas com React e Streamlit, explorando comunicação em tempo real baseada em eventos com AG-UI.
- Integre agentes a ferramentas externas, bases de dados e APIs utilizando abordagens modernas como RAG e catálogos de agentes.
- Gerencie e escale aplicações com Docker Compose, garantindo isolamento, observabilidade e deploy eficiente de múltiplos serviços.
#### Conteúdos Alura:
- `Curso` Protocolos e arquitetura para construção de agentes: MCP, A2A, AG-UI e Backend for Agents (BFA) (https://cursos.alura.com.br/course/protocolos-agentes-inteligentes)

### Governança de Inteligência Artificial: fundamentos, riscos e boas práticas:
- Defina uma estrutura de governança que integre IA, dados e TI para sustentar responsabilidades e decisões.
- Avalie riscos associados a modelos de IA e elabore estratégias práticas de mitigação.
- Garanta qualidade, rastreabilidade e preparo dos dados para sustentar o desempenho dos modelos.
- Aplique princípios de privacidade e conformidade com a LGPD e normas internacionais em cenários reais.
- Estabeleça processos de monitoramento, auditoria e retreinamento contínuo de modelos em produção.
- Documente e padronize práticas para promover explicabilidade, equidade e transparência em decisões automatizadas.
#### Conteúdos Alura:
- `Curso` Governança de Inteligência Artificial: fundamentos, riscos e boas práticas (https://cursos.alura.com.br/course/fundamentos-governanca-ia)
