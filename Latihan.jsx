import React, { useState } from 'react';
import { soalData } from '../data/soalData';
import { materiData } from '../data/materiData';

const Latihan = () => {
  const [selectedMateri, setSelectedMateri] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  // Build materi list
  const materiList = [];
  for (const [levelKey, level] of Object.entries(materiData)) {
    for (const topic of level.topics) {
      materiList.push({
        id: topic.id,
        title: topic.title,
        level: level.title
      });
    }
  }

  const startQuiz = (materiId) => {
    setSelectedMateri(materiId);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers({});
    setFinished(false);
  };

  const handleAnswer = (optionIndex) => {
    if (showResult) return;

    setSelectedAnswer(optionIndex);
    setShowResult(true);

    const soal = soalData[selectedMateri][currentQuestion];
    const isCorrect = optionIndex === soal.correct;

    if (isCorrect) {
      setScore(s => s + 1);
    }

    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: { selected: optionIndex, correct: isCorrect }
    }));
  };

  const nextQuestion = () => {
    const total = soalData[selectedMateri].length;
    if (currentQuestion + 1 >= total) {
      setFinished(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  if (!selectedMateri) {
    return (
      <div>
        <div className="card" style={{ margin: '12px 16px' }}>
          <div className="card-title">🧪 Latihan Soal</div>
          <div className="card-text">Pilih materi untuk mulai latihan</div>
        </div>

        {materiList.map(m => (
          <div
            key={m.id}
            className="materi-item"
            onClick={() => startQuiz(m.id)}
          >
            <h3>{m.title}</h3>
            <p>{m.level} • {soalData[m.id]?.length || 0} soal</p>
          </div>
        ))}
      </div>
    );
  }

  const soal = soalData[selectedMateri];
  if (!soal) return null;

  if (finished) {
    const percentage = Math.round((score / soal.length) * 100);
    return (
      <div>
        <div className="score-display">
          <div style={{ fontSize: 48, marginBottom: 8 }}>
            {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
          </div>
          <div className="score-number">{percentage}%</div>
          <p style={{ marginTop: 8, color: '#666' }}>
            {score} benar dari {soal.length} soal
          </p>
        </div>

        <div className="card">
          <div className="card-title">📋 Detail Jawaban</div>
          {soal.map((q, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 600 }}>
                {i + 1}. {q.question}
              </p>
              <p style={{ fontSize: 13, color: answers[i]?.correct ? '#27ae60' : '#e74c3c' }}>
                {answers[i]?.correct ? '✅ Benar' : '❌ Salah'} - Jawaban: {q.options[q.correct]}
              </p>
            </div>
          ))}
        </div>

        <div style={{ padding: '0 16px' }}>
          <button className="btn btn-primary" onClick={() => startQuiz(selectedMateri)}>
            🔄 Ulangi Latihan
          </button>
          <button className="btn btn-secondary" onClick={() => setSelectedMateri(null)}>
            ← Pilih Materi Lain
          </button>
        </div>
      </div>
    );
  }

  const currentSoal = soal[currentQuestion];

  return (
    <div>
      <div className="card" style={{ margin: '12px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#666' }}>
            Soal {currentQuestion + 1} / {soal.length}
          </span>
          <span style={{ fontSize: 14, color: '#1a73e8', fontWeight: 600 }}>
            Skor: {score}
          </span>
        </div>
        <div style={{
          height: 4,
          background: '#e0e0e0',
          borderRadius: 2,
          marginTop: 8
        }}>
          <div style={{
            height: 4,
            background: '#1a73e8',
            borderRadius: 2,
            width: `${((currentQuestion + 1) / soal.length) * 100}%`,
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      <div className="quiz-question">
        <h3>{currentSoal.question}</h3>

        {currentSoal.options.map((option, i) => {
          let className = 'quiz-option';
          if (showResult) {
            if (i === currentSoal.correct) className += ' correct';
            else if (i === selectedAnswer) className += ' wrong';
            else className += ' disabled';
          }

          return (
            <button
              key={i}
              className={className}
              onClick={() => handleAnswer(i)}
            >
              <strong>{String.fromCharCode(65 + i)}.</strong> {option}
              {showResult && i === currentSoal.correct && ' ✅'}
              {showResult && i === selectedAnswer && i !== currentSoal.correct && ' ❌'}
            </button>
          );
        })}

        {showResult && (
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={nextQuestion}>
            {currentQuestion + 1 >= soal.length ? 'Lihat Hasil' : 'Soal Berikutnya →'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Latihan;