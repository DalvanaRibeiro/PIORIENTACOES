import React from 'react'
import ReactDOM from 'react-dom/client'
import { BookOpen, CheckCircle2, Database, FileText, GitBranch, LayoutTemplate, Link as LinkIcon, Presentation, Server, Users, Workflow } from 'lucide-react'
import './styles.css'

const pi1 = [
  { icon: Users, title: 'Trabalho em equipe', text: 'O grupo deve organizar responsabilidades, registrar decisões e desenvolver o projeto de forma colaborativa e responsável.' },
  { icon: Workflow, title: 'Problematização', text: 'Definir uma situação-problema real ou fictícia, delimitar o tema e identificar necessidades que orientem a solução.' },
  { icon: FileText, title: 'Planejamento e documentação', text: 'Elaborar plano de trabalho, requisitos, pesquisa de referências, registro das etapas e documentação do processo.' },
  { icon: LayoutTemplate, title: 'Protótipo inicial', text: 'Representar visualmente a solução e validar a organização das telas, fluxos e principais funcionalidades.' },
]

const pi2 = [
  { icon: Database, title: 'Banco de Dados', text: 'O projeto deve conter banco de dados, modelagem integrada e estrutura coerente, funcional e com integridade dos dados.' },
  { icon: LayoutTemplate, title: 'Protótipo', text: 'Criar protótipos no Figma ou Canva, demonstrando organização visual e experiência do usuário de forma clara.' },
  { icon: Server, title: 'Código e interface em inglês', text: 'Todo o código-fonte e a interface devem ser desenvolvidos em inglês, seguindo uma padronização internacional.' },
  { icon: GitBranch, title: 'Versionamento', text: 'Utilizar GitHub ou GitLab, com commits claros e frequentes para garantir colaboração, rastreabilidade e segurança.' },
]

const etapas = [
  ['1. Problematização', 'Definição do tema gerador, do problema, das necessidades e das competências que serão mobilizadas.'],
  ['2. Desenvolvimento', 'Execução do plano de trabalho, pesquisa, construção da solução, testes e acompanhamento docente.'],
  ['3. Síntese', 'Organização dos resultados, avaliação do processo, apresentação do produto e reflexão sobre as aprendizagens.'],
]

const recursos = [
  ['SKATE FOR ALL', 'Modelo de artigo'],
  ['HydroRS', 'Modelo de artigo e apresentação'],
  ['Tecnologia como Espaço de Acolhimento', 'Modelo de artigo'],
  ['Atlas Mundi', 'Modelo de artigo'],
  ['TECHSHARE', 'Modelo de apresentação'],
]

function Card({ item }) { const Icon=item.icon; return <article className="card"><div className="icon"><Icon size={24}/></div><h3>{item.title}</h3><p>{item.text}</p></article> }

function App(){
 return <div>
  <header className="hero"><div className="wrap"><span className="tag">Assistente de Desenvolvimento de Sistemas Full Stack</span><h1>Orientações do Projeto Integrador</h1><p>Material de apoio para o desenvolvimento do PI 1 e do PI 2.</p><div className="teacher">Prof. Dalvana Ribeiro</div></div></header>
  <main className="wrap main">
   <section className="welcome"><BookOpen size={34}/><div><h2>Olá, queridos alunos! ✌😉</h2><p>Aqui estão, de forma resumida, as orientações e os recursos para os Projetos Integradores.</p></div></section>

   <section><div className="heading"><span>Projeto Integrador 1</span><h2>Base, planejamento e construção da proposta</h2></div><div className="grid">{pi1.map((x,i)=><Card item={x} key={i}/>)}</div></section>

   <section className="panel"><div className="heading"><span>Etapas comuns do PI</span><h2>Como o projeto deve ser desenvolvido</h2></div><div className="steps">{etapas.map(([t,d])=><div className="step" key={t}><CheckCircle2/><div><strong>{t}</strong><p>{d}</p></div></div>)}</div><p className="note">O projeto deve articular competências do curso, promover autonomia, colaboração, visão crítica, atitude empreendedora e domínio técnico-científico.</p></section>

   <section><div className="heading"><span>Projeto Integrador 2</span><h2>Critérios oficiais de avaliação</h2></div><div className="grid">{pi2.map((x,i)=><Card item={x} key={i}/>)}</div></section>

   <section className="objective"><h2>Objetivo do Projeto Integrador 2</h2><p>Preparar os grupos para desafios reais do mercado de desenvolvimento de sistemas, com foco em organização, documentação técnica, escalabilidade e funcionalidade. Ao final do curso, cada grupo deverá apresentar um sistema completo, bem estruturado, funcional e visualmente coerente, demonstrando a evolução técnica e criativa da equipe.</p></section>

   <section><div className="heading"><span>Recursos</span><h2>Modelos para consulta</h2></div><div className="resources">{recursos.map(([t,s])=><div className="resource" key={t}><FileText/><div><strong>{t}</strong><small>{s}</small></div></div>)}</div><a className="link" href="https://senacrs365-my.sharepoint.com/:w:/g/personal/dalribeiro_senacrs_com_br/IQBCDQH8KsWUTrIAWeAnYI4AAVFF4D0p4QlxZQFHjkJeptk?e=IF0Paz" target="_blank" rel="noreferrer"><LinkIcon size={20}/> Abrir modelo editável</a></section>

   <section className="final"><Presentation size={30}/><div><h2>Orientação para apresentação</h2><p>Apresente o problema, a solução, as tecnologias utilizadas, a organização da equipe, os resultados e as principais aprendizagens. A apresentação deve ser coerente, objetiva, criativa e conectada ao segmento profissional.</p></div></section>
  </main>
  <footer>Projeto Integrador • Prof. Dalvana Ribeiro</footer>
 </div>
}
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
