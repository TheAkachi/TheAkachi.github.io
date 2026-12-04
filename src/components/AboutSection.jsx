// Linha do tempo em ordem cronológica: da infância até os dias atuais.
const TRAJECTORY = [
  {
    org: '01 · Infância',
    period: 'PRIMEIRO CONTATO',
    role: 'Dos consoles ao computador',
    sub: 'Onde nasceu a curiosidade por entender como tudo funciona',
    bullets: [
      'O interesse começou cedo: cresci assistindo meus primos jogarem no PlayStation 2 que tínhamos na época; com o tempo passamos para o Xbox 360 e depois para o computador.',
      'Foi explorando o computador no dia a dia que o hábito de jogar virou curiosidade genuína para descobrir como os programas e sistemas eram construídos.',
    ],
  },
  {
    org: '02 · Inspiração',
    period: 'ESCOLHA DA CARREIRA',
    role: 'Uma referência dentro de casa',
    sub: 'Mais de 25 anos de história na área de Tecnologia',
    bullets: [
      'Na hora de decidir qual caminho seguir, em meio a tantas possibilidades e dúvidas, a direção veio da minha mãe.',
      'Com mais de 25 anos de experiência em TI, ela me mostrou de perto o valor da profissão e segue sendo minha maior inspiração de postura, ética e constância.',
    ],
  },
  {
    org: '03 · FAETERJ-RIO',
    period: 'FORMAÇÃO & VIVÊNCIA',
    role: 'Graduação em Análise e Desenvolvimento de Sistemas',
    sub: 'Base acadêmica sólida e amadurecimento trabalhando com pessoas',
    bullets: [
      'Ingressei em ADS na FAETERJ-RIO; apesar do frio na barriga inicial, logo percebi nas aulas de lógica, algoritmos e banco de dados que tinha encontrado o meu lugar.',
      'Fora do código, experiências como representante de turma, atuação administrativa/TI e ensino voluntário infantil fortaleceram minha escuta, paciência, didática e responsabilidade em grupo.',
    ],
  },
  {
    org: '04 · Dias atuais',
    period: 'HOJE · PRÓXIMOS PASSOS',
    role: 'Desenvolvimento Full Stack & Busca por Estágio / Júnior',
    sub: 'Prática constante, visão de produto e vontade de crescer em time',
    bullets: [
      'Construo projetos completos ponta a ponta — como o guia hiperlocal Nexus, o sistema comercial Nexus ADM e o PWA offline-first Apex — conectando regras de negócio reais a interfaces claras.',
      'Hoje busco uma oportunidade de estágio ou posição júnior para contribuir com energia, aprender com profissionais mais experientes e evoluir junto com a equipe.',
    ],
  },
];

export default function AboutSection() {
  return (
    <section className="yg-section" id="trajetoria" aria-labelledby="trajectory-heading">
      <div className="yg-trajectory-header" data-reveal>
        <h2 id="trajectory-heading" className="yg-left-heading" style={{ marginBottom: 6 }}>
          Minha trajetória:
        </h2>
        <p className="yg-trajectory-lead">
          De onde veio meu interesse por tecnologia até o momento atual — role para acompanhar passo a passo.
        </p>
      </div>

      <div className="yg-timeline">
        {TRAJECTORY.map((step, index) => (
          <article
            key={step.org}
            className="yg-timeline-row"
            data-reveal
            style={{ '--reveal-delay': `${index * 60}ms` }}
          >
            <div className="yg-timeline-left">
              <h3 className="yg-timeline-org">{step.org}</h3>
              <span className="yg-timeline-period">{step.period}</span>
            </div>

            <div className="yg-timeline-right">
              <span className="yg-timeline-dot" aria-hidden="true" />
              <h4 className="yg-timeline-role">{step.role}</h4>
              <p className="yg-timeline-sub">{step.sub}</p>
              <ul className="yg-timeline-bullets">
                {step.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
