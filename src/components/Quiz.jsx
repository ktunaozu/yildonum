import { useState, useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { PDFDocument } from 'pdf-lib'
import { QUESTIONS } from '../data/quiz'

const LABELS = ['a', 'b', 'c', 'd']
const STORAGE_KEY = 'quiz_answers_ayse'

function RevealModal({ message, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-heart">♥</div>
        <p className="modal-message">{message}</p>
        <button className="modal-btn" onClick={onClose}>Devam et</button>
      </div>
    </div>
  )
}

function ChoiceModal({ message, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-heart">♥</div>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button className="modal-btn" onClick={onClose}>Evet</button>
          <button className="modal-btn modal-btn-secondary" onClick={onClose}>Hayır</button>
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ current, total }) {
  return (
    <div className="quiz-progress">
      <div className="quiz-progress-bar" style={{ width: `${(current / total) * 100}%` }} />
    </div>
  )
}

function MultipleChoice({ question, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const handleConfirm = () => {
    if (selected === null) return
    const isCorrect = selected === question.correctIndex
    setConfirmed(true)
    setTimeout(() => onAnswer({
      value: question.options[selected],
      correct: isCorrect,
      showSpecial: isCorrect && !!question.specialMessage,
    }), 600)
  }

  return (
    <div className="q-card">
      <p className="q-text">{question.text}</p>
      <div className="q-options">
        {question.options.map((opt, i) => {
          let cls = 'q-option'
          if (confirmed && i === selected) cls += ' selected'
          else if (!confirmed && selected === i) cls += ' selected'
          return (
            <button key={i} className={cls} onClick={() => !confirmed && setSelected(i)} disabled={confirmed}>
              <span className="q-label">{LABELS[i]}</span> {opt}
            </button>
          )
        })}
      </div>
      {!confirmed && (
        <button className="q-confirm-btn" onClick={handleConfirm} disabled={selected === null}>
          Onayla
        </button>
      )}
    </div>
  )
}

function InputQuestion({ question, onAnswer }) {
  const [value, setValue] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

  const handleConfirm = () => {
    if (!value.trim()) return
    const correct = value.trim().toLowerCase().includes(question.correctAnswer.toLowerCase())
    setIsCorrect(correct)
    setConfirmed(true)
    setTimeout(() => onAnswer({ value, correct }), 800)
  }

  return (
    <div className="q-card">
      <p className="q-text">{question.text}</p>
      <input
        className="q-input"
        type="text"
        placeholder="Cevabını yaz..."
        value={value}
        onChange={e => setValue(e.target.value)}
        disabled={confirmed}
        onKeyDown={e => e.key === 'Enter' && handleConfirm()}
      />
      {confirmed && (
        <p className={`q-feedback ${isCorrect ? 'correct-text' : 'wrong-text'}`}>
          {isCorrect ? '✓ Doğru!' : '✗ Yanlış!'}
        </p>
      )}
      {!confirmed && (
        <button className="q-confirm-btn" onClick={handleConfirm} disabled={!value.trim()}>
          Onayla
        </button>
      )}
    </div>
  )
}

function InputReveal({ question, onAnswer }) {
  const [value, setValue] = useState('')
  const [revealed, setRevealed] = useState(false)

  const handleTick = () => {
    if (!value.trim()) return
    setRevealed(true)
  }

  const handleClose = () => {
    setRevealed(false)
    onAnswer({ value })
  }

  return (
    <div className="q-card">
      <p className="q-text">{question.text}</p>
      <div className="q-input-row">
        <input
          className="q-input"
          type="text"
          placeholder="Cevabını yaz..."
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleTick()}
        />
        <button className="q-tick-btn" onClick={handleTick} disabled={!value.trim()} aria-label="Onayla">
          ✓
        </button>
      </div>
      {revealed && <RevealModal message={question.reveal} onClose={handleClose} />}
    </div>
  )
}

function Summary({ answers, onContinue }) {
  const questions = QUESTIONS.slice(0, -1)
  return (
    <div className="q-card summary-card">
      <div className="summary-heart">♥</div>
      <h3 className="summary-title">Ayşe'nin Cevapları</h3>
      <p className="summary-subtitle">Teste verdiğin cevaplar kayıt altına alındı</p>
      <div className="summary-list">
        {questions.map((q, i) => (
          <div key={q.id} className="summary-item">
            <p className="summary-question">{i + 1}. {q.text}</p>
            <p className="summary-answer">{answers[i] ?? '—'}</p>
          </div>
        ))}
      </div>
      <button className="q-confirm-btn" onClick={onContinue}>
        Sözleşmeye Geç ♥
      </button>
    </div>
  )
}

function Contract() {
  const sigRef = useRef(null)
  const [done, setDone] = useState(false)
  const [signing, setSigning] = useState(false)
  const [pdfUrl, setPdfUrl] = useState(null)
  const [showDinnerAsk, setShowDinnerAsk] = useState(false)

  const handleSign = async () => {
    if (!sigRef.current || sigRef.current.isEmpty()) return
    setSigning(true)

    try {
      const pdfBytes = await fetch('/sozlesme.pdf').then(r => r.arrayBuffer())
      const pdfDoc = await PDFDocument.load(pdfBytes)

      const sigDataUrl = sigRef.current.toDataURL('image/png')
      const sigBytes = await fetch(sigDataUrl).then(r => r.arrayBuffer())
      const sigImage = await pdfDoc.embedPng(sigBytes)

      const pages = pdfDoc.getPages()
      const lastPage = pages[pages.length - 1]
      const { width } = lastPage.getSize()

      const sigW = 160
      const sigH = 55
      lastPage.drawImage(sigImage, {
        x: 400,
        y: 162,
        width: sigW,
        height: sigH,
      })

      const signedBytes = await pdfDoc.save()
      const blob = new Blob([signedBytes], { type: 'application/pdf' })
      setPdfUrl(URL.createObjectURL(blob))
    } catch (e) {
      console.error('PDF imzalanamadı:', e)
    }

    setSigning(false)
    setDone(true)
    setShowDinnerAsk(true)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = pdfUrl
    link.download = '1_yil_sevgili_sozlesmesi_imzali.pdf'
    link.click()
  }

  const clearSig = () => sigRef.current?.clear()

  if (done) {
    return (
      <>
        <div className="q-card contract-done">
          <div className="contract-done-icon">🎉</div>
          <h2 className="contract-done-title">Sözleşme İmzalandı!</h2>
          <p className="contract-done-text">
            1 yıl daha uzatıldı. Seninle geçen her gün bir armağan. ♥
          </p>
          {pdfUrl && (
            <button className="contract-download-btn" onClick={handleDownload}>
              İmzalı Sözleşmeyi İndir
            </button>
          )}
        </div>
        {showDinnerAsk && (
          <ChoiceModal
            message="Birazdan lahmacun yiyelim mi Hayatım"
            onClose={() => setShowDinnerAsk(false)}
          />
        )}
      </>
    )
  }

  return (
    <div className="q-card contract-card">
      <p className="q-text">Son adım — sözleşmeyi imzala</p>
      <div className="contract-pdf-wrap">
        <iframe src="/sozlesme.pdf" title="1. Yıl Sevgili Sözleşmesi" className="contract-pdf" />
      </div>
      <div className="sig-wrap">
        <p className="sig-label">İmzan</p>
        <SignatureCanvas
          ref={sigRef}
          penColor="#ff6b9d"
          canvasProps={{ className: 'sig-canvas' }}
        />
        <div className="sig-actions">
          <button className="sig-clear-btn" onClick={clearSig} disabled={signing}>Temizle</button>
          <button className="sig-sign-btn" onClick={handleSign} disabled={signing}>
            {signing ? 'İşleniyor...' : 'İmzala ♥'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })
  const [specialMsg, setSpecialMsg] = useState(null)
  const [showSummary, setShowSummary] = useState(false)

  const question = QUESTIONS[step]
  const contractStep = QUESTIONS.length - 1

  const handleAnswer = ({ value, correct, showSpecial }) => {
    const updated = [...answers]
    updated[step] = value ?? '-'
    setAnswers(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))

    if (showSpecial) {
      setSpecialMsg(QUESTIONS[step].specialMessage)
    } else if (step === contractStep - 1) {
      setShowSummary(true)
    } else {
      setStep(s => s + 1)
    }
  }

  const handleSpecialClose = () => {
    setSpecialMsg(null)
    if (step === contractStep - 1) {
      setShowSummary(true)
    } else {
      setStep(s => s + 1)
    }
  }

  const handleBack = () => {
    if (step === 0) return
    setStep(s => s - 1)
  }

  if (step >= QUESTIONS.length) return null

  return (
    <section className="section quiz-section" id="quiz">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-icon">💌</span>
          <h2 className="section-title">Beni Ne Kadar Tanıyorsun?</h2>
          <p className="section-subtitle">Kemal sana bir test hazırladı ♥</p>
        </div>

        <div className="quiz-wrap">
          {showSummary ? (
            <Summary
              answers={answers}
              onContinue={() => { setShowSummary(false); setStep(contractStep) }}
            />
          ) : (
            <>
              <div className="quiz-meta">
                <button
                  className="quiz-back-btn"
                  onClick={handleBack}
                  disabled={step === 0}
                  aria-label="Önceki soru"
                >
                  ← Geri
                </button>
                <span className="quiz-step">{step + 1} / {QUESTIONS.length}</span>
              </div>
              <ProgressBar current={step + 1} total={QUESTIONS.length} />

              {question.type === 'multiple-choice' && (
                <MultipleChoice key={step} question={question} onAnswer={handleAnswer} />
              )}
              {question.type === 'input' && (
                <InputQuestion key={step} question={question} onAnswer={handleAnswer} />
              )}
              {question.type === 'input-reveal' && (
                <InputReveal key={step} question={question} onAnswer={handleAnswer} />
              )}
              {question.type === 'contract' && (
                <Contract />
              )}
            </>
          )}
        </div>
      </div>

      {specialMsg && (
        <RevealModal message={specialMsg} onClose={handleSpecialClose} />
      )}
    </section>
  )
}
