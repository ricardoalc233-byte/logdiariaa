import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Headphones,
  Menu,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  UserCheck,
  Users,
  Warehouse,
  X,
  Zap,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: HomePage })

const whatsappUrl =
  'https://wa.me/5562982088561?text=Ol%C3%A1!%20Preciso%20de%20uma%20equipe%20para%20minha%20opera%C3%A7%C3%A3o.'

const painPoints = [
  {
    icon: Clock3,
    title: 'Atrasos em Cadeia',
    text: 'Equipe reduzida força jornadas estendidas, elevando custo operacional e desgaste do time fixo.',
    impact: 'Custo',
  },
  {
    icon: Users,
    title: 'Clientes Insatisfeitos',
    text: 'Entregas fora do prazo desgastam a confiança e colocam contratos importantes em risco.',
    impact: 'Relacionamento',
  },
  {
    icon: RefreshCw,
    title: 'Retrabalho',
    text: 'Equipes improvisadas e sem treinamento aumentam erros de separação e conferência.',
    impact: 'Qualidade',
  },
  {
    icon: Zap,
    title: 'Prejuízo Financeiro',
    text: 'A soma de atrasos, retrabalho e horas extras vira um rombo real no resultado do mês.',
    impact: 'Resultado',
  },
]

const solutionSteps = [
  ['Solicitação', 'Você envia função, quantidade e período pelo WhatsApp.'],
  ['Proposta', 'Retornamos com valores claros, sem burocracia.'],
  ['Seleção', 'Selecionamos profissionais com perfil para a sua operação.'],
  ['Operação', 'Equipe atuando em campo, dentro do seu processo.'],
  ['Suporte', 'Acompanhamento contínuo e substituição imediata se necessário.'],
]

const benefits = [
  [Clock3, 'Contratação Flexível', 'Contrate por dia, por demanda de pico ou por projeto específico.'],
  [RefreshCw, 'Reposição Rápida', 'Faltou alguém? Um substituto qualificado chega em poucas horas.'],
  [UserCheck, 'Equipe Qualificada', 'Profissionais com experiência real em ambiente logístico.'],
  [Zap, 'Maior Produtividade', 'Sua operação segue no ritmo, mesmo nos picos de volume.'],
  [Headphones, 'Gestão Operacional', 'Líder acompanhando a execução, do início ao fim do turno.'],
  [ShieldCheck, 'Sem Burocracia', 'Do primeiro contato à equipe em campo, sem processos travados.'],
] as const

const comparison = [
  ['Tempo até a equipe em campo', 'Em até 24h', 'Semanas de processo'],
  ['Reposição por falta', 'Em poucas horas', 'Operação parada'],
  ['Flexibilidade de volume', 'Por dia ou por pico', 'Quadro fixo'],
  ['Burocracia', 'Mínima', 'Alta'],
  ['Custo em baixa demanda', 'Só o que usar', 'Folha integral'],
]

const sectors = [
  [Warehouse, 'Centros de Distribuição'],
  [Truck, 'Transportadoras'],
  [ShoppingCart, 'E-commerce'],
  [Building2, 'Indústrias e Armazéns'],
] as const

const faqs = [
  ['Quais funções a Log Diária disponibiliza?', 'Carga, descarga, separação, conferência, movimentação de materiais e apoio operacional em geral.'],
  ['Como funciona a substituição em caso de falta?', 'Ao receber o aviso, mobilizamos um profissional substituto em poucas horas para manter sua operação rodando.'],
  ['Existe contrato de fidelidade ou tempo mínimo?', 'Não. Você pode contratar por um único dia, por período de pico ou por projeto.'],
  ['Os profissionais possuem experiência em logística?', 'Sim. Todos passam por triagem de perfil e são alocados conforme a experiência prévia em operações logísticas.'],
  ['Quais regiões a Log Diária atende?', 'Atendemos Goiânia, região metropolitana e demais cidades do estado mediante alinhamento prévio.'],
  ['Como é feito o controle de presença da equipe?', 'Registro de entrada e saída por turno, com acompanhamento de líder e reporte diário para o gestor responsável.'],
  ['Como solicito uma equipe agora?', 'Chame no WhatsApp informando função, quantidade e período. Respondemos rápido.'],
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main id="topo">
      <header className="site-header">
        <a href="#topo" className="brand" aria-label="Log Diária - início">
          <img src="/images/log-diaria-logo.jpg" alt="" />
          <span>Log Diária</span>
        </a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Navegação principal">
          <a href="#como-funciona" onClick={closeMenu}>Como funciona</a>
          <a href="#beneficios" onClick={closeMenu}>Benefícios</a>
          <a href="#atuacao" onClick={closeMenu}>Área de atuação</a>
          <a href="#depoimentos" onClick={closeMenu}>Depoimentos</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar Equipe</a>
        </nav>
        <button className="menu-button" type="button" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero dark-section">
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <Eyebrow light>Terceirização logística sob demanda</Eyebrow>
            <h1>Sua operação não pode parar por <span>falta de equipe.</span></h1>
            <p>A Log Diária mobiliza profissionais qualificados para carga, descarga, separação e apoio operacional — com reposição rápida sempre que sua operação precisar.</p>
            <div className="chip-row">
              {['Carga & Descarga', 'Separação', 'Apoio Operacional', 'Reposição Rápida'].map((item) => <span className="chip" key={item}>{item}</span>)}
            </div>
            <div className="hero-actions">
              <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar Equipe <ArrowRight /></a>
              <a className="button button-ghost" href={whatsappUrl} target="_blank" rel="noreferrer">Falar com um Especialista</a>
            </div>
            <div className="trust-row">
              {['Atendimento Rápido', 'Equipe Treinada', 'Sem Burocracia'].map((item) => <span key={item}><CheckCircle2 />{item}</span>)}
            </div>
          </div>
          <div className="hero-visual reveal delay-1">
            <img src="/images/hero-armazem.jpg" alt="Corredor de galpão logístico com prateleiras cheias de caixas" />
            <div className="floating-card floating-top"><span className="float-icon green"><Users /></span><div><strong>+120 profissionais</strong><small>Em operação agora</small></div></div>
            <div className="floating-card floating-bottom"><span className="float-icon blue"><RefreshCw /></span><div><strong>Reposição em 24h</strong><small className="available">Status: disponível</small></div></div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="shell stats-card">
          {[
            ['24h', 'Mobilização de Equipe'],
            ['1.200+', 'Profissionais Disponibilizados'],
            ['98%', 'Satisfação dos Clientes'],
            ['< 4h', 'Tempo Médio de Resposta'],
          ].map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="section pain-section">
        <div className="shell">
          <div className="section-heading">
            <Eyebrow>O custo da inação</Eyebrow>
            <h2>Quanto custa uma operação parada?</h2>
            <p>Cada hora sem equipe suficiente se transforma em atraso, retrabalho e prejuízo — muitas vezes silencioso, até chegar a fatura.</p>
          </div>
          <div className="pain-grid">
            {painPoints.map(({ icon: Icon, title, text, impact }) => (
              <article className="pain-card" key={title}>
                <span className="danger-icon"><Icon /></span>
                <h3>{title}</h3><p>{text}</p>
                <div className="impact"><span>Impacto:</span><strong>{impact}</strong></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-section solution-section">
        <div className="shell centered">
          <Eyebrow light>Como resolvemos</Eyebrow>
          <h2>A Log Diária resolve esse problema.</h2>
          <p className="section-intro-light">Um fluxo simples entre sua solicitação e a equipe em campo — sem burocracia, sem espera.</p>
          <div className="solution-grid">
            {solutionSteps.map(([title, text], index) => (
              <article className="glass-card" key={title}>
                <span className="step-number">{index + 1}</span><small>Etapa 0{index + 1}</small>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="beneficios">
        <div className="shell">
          <div className="section-heading left">
            <Eyebrow>Benefícios</Eyebrow>
            <h2>Por que operações escolhem a Log Diária</h2>
          </div>
          <div className="benefit-grid">
            {benefits.map(([Icon, title, text]) => <article className="soft-card" key={title}><span className="feature-icon"><Icon /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section comparison-section">
        <div className="shell">
          <div className="section-heading left">
            <Eyebrow>Diferenciais</Eyebrow>
            <h2>Log Diária vs. contratação tradicional</h2>
            <p>Colocado lado a lado, o caminho mais rápido até a operação funcionando fica claro.</p>
          </div>
          <div className="comparison-table">
            <div className="comparison-head"><span>Critério</span><strong>Log Diária</strong><strong>Tradicional</strong></div>
            {comparison.map(([criterion, ours, traditional]) => <div className="comparison-row" key={criterion}><span>{criterion}</span><strong><Check />{ours}</strong><span>{traditional}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section process-section" id="como-funciona">
        <div className="shell process-grid">
          <div className="process-image"><img src="/images/equipe-operacao.jpg" alt="Equipe de logística reunida em um centro de distribuição" /><div className="image-stamp"><PackageCheck /><span><strong>Equipe pronta</strong><small>para entrar em operação</small></span></div></div>
          <div>
            <Eyebrow>Passo a passo</Eyebrow><h2>Como funciona</h2>
            <p className="process-lead">Da mensagem no WhatsApp até a equipe em operação — um caminho direto, sem enrolação.</p>
            <div className="timeline">
              {[
                ['Solicite', 'Envie sua demanda pelo WhatsApp com função, quantidade e período.'],
                ['Receba proposta', 'Retornamos com uma proposta clara e sem burocracia.'],
                ['Aprove', 'Confirmado o combinado, iniciamos a mobilização imediatamente.'],
                ['Equipe em campo', 'Time qualificado atuando dentro do seu processo, com suporte.'],
              ].map(([title, text], index) => <div className="timeline-item" key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section sectors-section" id="atuacao">
        <div className="shell">
          <div className="section-heading"><Eyebrow>Quem atendemos</Eyebrow><h2>Segmentos atendidos</h2><p>Se a sua operação depende de gente para carregar, separar ou movimentar — a Log Diária atende.</p></div>
          <div className="sector-grid">
            {sectors.map(([Icon, title]) => <article className="soft-card sector-card" key={title}><span className="feature-icon"><Icon /></span><h3>{title}</h3></article>)}
          </div>
        </div>
      </section>

      <section className="section testimonial-section" id="depoimentos">
        <div className="shell testimonial-shell">
          <div className="section-heading"><Eyebrow>Depoimentos</Eyebrow><h2>Quem contrata, indica.</h2><p>Gestores de operações reais contam como a Log Diária resolveu a falta de equipe.</p></div>
          <article className="testimonial-card"><span className="quote">“</span><blockquote>Quando faltou gente na separação, a Log Diária resolveu no mesmo dia. Nunca mais paramos a operação por falta de equipe.</blockquote><div className="person"><span>RM</span><div><strong>Rafael Martins</strong><small>Gerente de Logística — CD Regional</small></div></div></article>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="faq-shell">
          <Eyebrow>Dúvidas frequentes</Eyebrow><h2>Perguntas frequentes</h2>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => <div className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown /></button><div className="faq-answer"><p>{answer}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="cta-section dark-section">
        <div className="shell cta-grid">
          <div><Eyebrow light>Resposta rápida, equipe pronta</Eyebrow><h2>Precisa de equipe para amanhã cedo?</h2><p>Chame no WhatsApp <strong>(62) 98208-8561</strong> com função, quantidade e período. A gente resolve.</p></div>
          <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar Equipe no WhatsApp <ArrowRight /></a>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div className="footer-brand"><a href="#topo" className="brand"><img src="/images/log-diaria-logo.jpg" alt="" /><span>Log Diária</span></a><p>Terceirização de mão de obra para operações logísticas. Feita por quem resolve.</p></div>
          <div><h3>Institucional</h3><a href="#como-funciona">Como funciona</a><a href="#beneficios">Benefícios</a><a href="#atuacao">Área de atuação</a><a href="#depoimentos">Depoimentos</a></div>
          <div><h3>Contato</h3><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><a href="tel:+5562982088561">(62) 98208-8561</a><a href="mailto:logdiaria@gmail.com">logdiaria@gmail.com</a></div>
        </div>
        <div className="shell footer-bottom"><span>© 2026 Log Diária. Todos os direitos reservados.</span><span>Operação ágil. Resultado real.</span></div>
      </footer>
    </main>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={light ? 'eyebrow eyebrow-light' : 'eyebrow'}><Sparkles />{children}</span>
}
