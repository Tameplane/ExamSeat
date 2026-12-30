import React, { useRef, useState } from 'react';

function DropZone({ title, hint, fileInfo, sampleName, sampleMeta, onSelectFile, onUseSample }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const readFileText = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      onSelectFile({
        name: file.name,
        meta: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        text: typeof reader.result === 'string' ? reader.result : '',
      });
    };
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) readFileText(file);
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) readFileText(file);
  };

  return (
    <div
      className={`upload-box ${dragOver ? 'drag-over' : ''} ${fileInfo ? 'uploaded' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <div className="upload-box-top">
        <div className="upload-icon" aria-hidden="true">
          {fileInfo ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          )}
        </div>
        <div>
          <div className="upload-label">{title}</div>
          <div className="upload-hint">{hint}</div>
        </div>
      </div>
      <div className="upload-file-meta">
        {fileInfo ? (
          <>
            <span className="upload-file-name" title={fileInfo.name}>
              {fileInfo.name}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>{fileInfo.meta}</span>
          </>
        ) : (
          <>
            <span style={{ color: 'var(--text-dim)' }}>No file selected</span>
            <button
              type="button"
              className="upload-sample-btn"
              onClick={(e) => {
                e.stopPropagation();
                onUseSample({ name: sampleName, meta: sampleMeta });
              }}
            >
              Load sample
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function UploadControls({
  studentFile,
  roomFile,
  invigilatorFile,
  onStudentFileChange,
  onRoomFileChange,
  onInvigilatorFileChange,
  bufferGap,
  onBufferGapChange,
  preventSameBranch,
  onPreventSameBranchChange,
  onGenerate,
  planVersion,
  allocatedCount,
  bufferCount,
}) {
  return (
    <aside className="panel-card" aria-label="Step 1: Data Ingestion and Controls">
      <div className="panel-header">
        <div>
          <span className="step-tag">Step 1</span>
          <h2 className="panel-title">Upload &amp; Seating Rules</h2>
          <p className="panel-desc">Upload CSV files and set spacing options.</p>
        </div>
      </div>

      <DropZone
        title="Student Registrations"
        hint="Drop CSV / Excel (.csv, .xlsx)"
        fileInfo={studentFile}
        sampleName="students_sem6_2026.xlsx"
        sampleMeta="1,420 rows"
        onSelectFile={onStudentFileChange}
        onUseSample={onStudentFileChange}
      />

      <DropZone
        title="Room Capacity Matrix"
        hint="Drop CSV / Excel (.csv, .xlsx)"
        fileInfo={roomFile}
        sampleName="exam_halls_matrix.csv"
        sampleMeta="18 rooms"
        onSelectFile={onRoomFileChange}
        onUseSample={onRoomFileChange}
      />

      <DropZone
        title="Invigilators List"
        hint="Drop CSV (EmpID, Name, Dept, Role)"
        fileInfo={invigilatorFile}
        sampleName="invigilators.csv"
        sampleMeta="8 faculty"
        onSelectFile={onInvigilatorFileChange}
        onUseSample={onInvigilatorFileChange}
      />

      <div className="control-divider" />

      <div className="field-group">
        <label className="field-label" htmlFor="buffer-gap-select">
          <span>Buffer Seat Gap</span>
          <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
            {bufferCount} buffer
          </span>
        </label>
        <select
          id="buffer-gap-select"
          className="styled-select"
          value={bufferGap}
          onChange={(e) => onBufferGapChange(e.target.value)}
        >
          <option value="0">No Buffer (Full Capacity)</option>
          <option value="1">1-Seat Staggered Gap</option>
          <option value="2">Alternating Checkerboard</option>
        </select>
      </div>

      <div className="toggle-row">
        <div>
          <div className="toggle-title">Prevent Same-Branch Neighbors</div>
          <div className="toggle-sub">Checks front, back, left &amp; right seats</div>
        </div>
        <button
          type="button"
          className={`switch-btn ${preventSameBranch ? 'on' : ''}`}
          role="switch"
          aria-checked={preventSameBranch}
          aria-label="Prevent Same-Branch Neighbors"
          onClick={() => onPreventSameBranchChange(!preventSameBranch)}
        >
          <span className="switch-knob" />
        </button>
      </div>

      <button type="button" className="btn-primary-cyan" onClick={onGenerate}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        Generate Seating Plan
      </button>

      <div className="control-meta-row">
        <span>Active plan v{planVersion}.0</span>
        <span>{allocatedCount} seats filled in room</span>
      </div>
    </aside>
  );
}
