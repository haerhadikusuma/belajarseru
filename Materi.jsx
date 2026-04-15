import React, { useState } from 'react';
import { materiData } from '../data/materiData';

const Materi = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const levels = Object.entries(materiData);

  if (selectedTopic) {
    return (
      <div>
        <button className="back-btn" onClick={() => setSelectedTopic(null)}>
          ← Kembali ke Materi
        </button>

        <div className="materi-content">
          <h2>{selectedTopic.title}</h2>
          <div
            dangerouslySetInnerHTML={{
              __html: selectedTopic.content
                .replace(/## (.+)/g, '<h2>$1</h2>')
                .replace(/### (.+)/g, '<h3>$1</h3>')
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/<div class="highlight-box">([\s\S]*?)<\/div>/g, '<div class="highlight-box">$1</div>')
                .replace(/\\`\\`\\`/g, '')
                .split('\n')
                .map(line => {
                  if (line.startsWith('|')) return null; // skip table rows for now
                  return `<p>${line}</p>`;
                })
                .filter(Boolean)
                .join('\n')
            }}
          />
          <button
            className="btn btn-primary"
            style={{ marginTop: 24 }}
            onClick={() => setSelectedTopic(null)}
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card" style={{ margin: '12px 16px' }}>
        <div className="card-title">📘 Materi TKJ</div>
        <div className="card-text">Pilih level dan topik yang ingin dipelajari</div>
      </div>

      {levels.map(([levelKey, level]) => (
        <div key={levelKey}>
          <div className="level-header" style={{ background: level.color }}>
            {level.title}
          </div>

          {level.topics.map(topic => (
            <div
              key={topic.id}
              className="materi-item"
              onClick={() => setSelectedTopic(topic)}
            >
              <h3>{topic.title}</h3>
              <p>{topic.summary}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Materi;