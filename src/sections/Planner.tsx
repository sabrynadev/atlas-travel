import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LazyMotion, domAnimation, m } from 'framer-motion'
import { CircleCheck } from 'lucide-react'
import { CompassMark, Eyebrow, Photo, Topography } from '../components/ui'
import { questions, suggestDestinations } from '../data/planner'
import { useMedia } from '../hooks/useMotion'

export default function Planner({ onPlan }: { onPlan: (destination: string) => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [invalid, setInvalid] = useState(false)
  const started = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const finished = step === questions.length
  const progress = finished ? 100 : (step + 1) / questions.length * 100

  useEffect(() => {
    if (started.current) heading.current?.focus({ preventScroll: true })
  }, [step])

  function goTo(next: number) {
    started.current = true
    setInvalid(false)
    setStep(next)
  }

  function advance(event: FormEvent) {
    event.preventDefault()
    if (answers[step] === undefined) { setInvalid(true); return }
    goTo(step + 1)
  }

  return <section id="planejador" className="section planner">
    <Topography className="planner-topography" />
    <div className="wrap planner-grid">
      <div className="planner-intro" data-reveal>
        <Eyebrow>Encontre sua próxima viagem</Eyebrow><h2>Qual é a sua<br />próxima <em>aventura?</em></h2>
        <p>Responda a quatro perguntas e encontre destinos que combinam com seu jeito de viajar.</p><CompassMark />
      </div>
      <div className="planner-panel">
        <div className="planner-progress-label"><span>{finished ? 'Seu perfil de viagem' : 'Etapa ' + (step + 1) + ' de ' + questions.length}</span><span>{progress}%</span></div>
        <div className="planner-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuenow={progress}><span style={{ width: progress + '%' }} /></div>
        <LazyMotion features={domAnimation}>
          <m.div key={step} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .26 }}>
            {finished ? <>
              <h3 ref={heading} tabIndex={-1}>Destinos para a sua próxima história</h3>
              <dl className="quiz-answers">{questions.map(({ label, options }, index) => <div key={label}><dt>{label}</dt><dd>{options[answers[index]]}</dd></div>)}</dl>
              <p className="quiz-note">Sugestões iniciais conforme seu perfil. Valores e disponibilidade dependem das datas, da origem e do roteiro.</p>
              <div className="quiz-results">{suggestDestinations(answers).map((destination) => <a href="#contato" key={destination.id} onClick={() => onPlan(destination.name)} aria-label={'Planejar viagem para ' + destination.name}><Photo photo={destination.gallery[0]} decorative /><span>{destination.name}</span></a>)}</div>
              <div className="quiz-buttons"><button type="button" className="text-link" onClick={() => goTo(step - 1)}>Editar respostas</button><button type="button" className="text-link" onClick={() => { setAnswers([]); goTo(0) }}>Recomeçar</button></div>
            </> : <form onSubmit={advance}>
              <h3 ref={heading} tabIndex={-1} id="quiz-question">{questions[step].title}</h3>
              <fieldset aria-labelledby="quiz-question" aria-describedby={invalid ? 'quiz-error' : undefined} className="quiz-options">
                {questions[step].options.map((option, index) => <label key={option} className={answers[step] === index ? 'quiz-option selected' : 'quiz-option'}>
                  <input type="radio" name={'answer-' + step} checked={answers[step] === index} onChange={() => { setAnswers((current) => { const next = [...current]; next[step] = index; return next }); setInvalid(false) }} />
                  <span className="radio-visual">{answers[step] === index && <CircleCheck size={16} />}</span>
                  <span>{option}</span>
                </label>)}
              </fieldset>
              {invalid && <p id="quiz-error" className="field-error" role="alert">Selecione uma opção para continuar.</p>}
              <div className="quiz-buttons">
                {step > 0 && <button type="button" className="text-link" onClick={() => goTo(step - 1)}>Voltar</button>}
                <button type="submit" className="button button-ink">{step === questions.length - 1 ? 'Ver meus destinos' : 'Avançar'}</button>
              </div>
            </form>}
          </m.div>
        </LazyMotion>
      </div>
    </div>
  </section>
}
