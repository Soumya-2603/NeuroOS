import { useState, useRef, useEffect } from "react";

function App() {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [steps, setSteps] = useState([]);
  const [files, setFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [terminalWidth, setTerminalWidth] = useState(340);
  const [isResizing, setIsResizing] = useState(false);
  const terminalRef = useRef(null);
  const resizeRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Resize terminal
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 200 && newWidth < 700) {
        setTerminalWidth(newWidth);
      }
    };
    const handleMouseUp = () => setIsResizing(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const getLogColor = (type) => {
    switch(type) {
      case 'success': return '#3fb950';
      case 'error': return '#f85149';
      case 'plan': return '#d2a8ff';
      case 'code': return '#79c0ff';
      case 'step': return '#e3b341';
      default: return '#8b949e';
    }
  };

  const getLogIcon = (type) => {
    switch(type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'plan': return '🧠';
      case 'code': return '💻';
      case 'step': return '📌';
      default: return '▸';
    }
  };

const handleGenerate = async () => {
    if (!goal || loading) return;
    setLoading(true);
    setLogs([]);
    setSteps([]);
    setFiles([]);

    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal }),
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const processLine = (line) => {
        line = line.trim();
        if (!line.startsWith("data:")) return;
        
        const jsonStr = line.replace(/^data:\s*/, "");
        if (!jsonStr) return;

        try {
          const data = JSON.parse(jsonStr);
          
          if (data.type === "done") {
            const result = JSON.parse(data.message);
            setSteps(result.steps);
            setFiles(result.files);
            setActiveFile(0);
          } else {
            setLogs(prev => [...prev, {
              type: data.type,
              message: data.message,
            }]);
          }
        } catch(e) {
          console.log("Parse error:", e, jsonStr);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        
        lines.forEach(line => {
          if (line.trim()) processLine(line);
        });
      }

      // Process remaining buffer
      if (buffer.trim()) processLine(buffer);

    } catch (error) {
      console.error("Fetch error:", error);
      setLogs(prev => [...prev, {
        type: "error",
        message: "Cannot connect to server! Make sure backend is running.",
      }]);
    }

    setLoading(false);
  };

  return (
    <div style={{
      height: "100vh",
      background: "#0d1117",
      color: "#e6edf3",
      fontFamily: "'Segoe UI', sans-serif",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden"
    }}>

      {/* Navbar */}
      <div style={{
        background: "#161b22",
        borderBottom: "1px solid #30363d",
        padding: "10px 24px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flexShrink: 0
      }}>
        <span style={{ fontSize: "20px" }}>🚀</span>
        <span style={{ fontSize: "18px", fontWeight: "700", color: "#7c3aed" }}>NeuroOS</span>
        <span style={{
          fontSize: "11px",
          background: "#7c3aed22",
          color: "#a78bfa",
          padding: "2px 10px",
          borderRadius: "20px",
          border: "1px solid #7c3aed55"
        }}>Autonomous AI Software Engineer</span>

{files.length > 0 && (
  <button
    onClick={() => setShowPreview(!showPreview)}
    style={{
      marginLeft: "auto",
      padding: "6px 16px",
      fontSize: "12px",
      fontWeight: "600",
      background: showPreview ? "#238636" : "#21262d",
      color: "white",
      border: "1px solid #30363d",
      borderRadius: "6px",
      cursor: "pointer"
    }}
  >
    {showPreview ? "🖥️ Hide Preview" : "🖥️ Show Preview"}
  </button>
)}

{loading && (
  <span style={{
    marginLeft: files.length > 0 ? "12px" : "auto",
    fontSize: "12px",
    color: "#3fb950",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  }}>
    <span style={{
      width: "8px", height: "8px",
      background: "#3fb950",
      borderRadius: "50%",
      display: "inline-block",
      animation: "pulse 1s infinite"
    }}/>
    AI Running...
  </span>
)}

        
          
      </div>

      {/* Input Bar */}
      <div style={{
        padding: "14px 24px",
        background: "#161b22",
        borderBottom: "1px solid #30363d",
        flexShrink: 0
      }}>
        <div style={{ display: "flex", gap: "12px" }}>
          <input
            type="text"
            placeholder="🎯 Describe your project... e.g. Build a todo app with Node.js"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            style={{
              flex: 1,
              padding: "10px 16px",
              fontSize: "14px",
              background: "#0d1117",
              border: "1px solid #30363d",
              borderRadius: "8px",
              color: "#e6edf3",
              outline: "none",
              fontFamily: "monospace"
            }}
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              padding: "10px 24px",
              fontSize: "14px",
              fontWeight: "600",
              background: loading ? "#21262d" : "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: loading ? "#8b949e" : "white",
              border: "1px solid #30363d",
              borderRadius: "8px",
              cursor: loading ? "not-allowed" : "pointer",
              whiteSpace: "nowrap"
            }}
          >
            {loading ? "⏳ Running..." : "⚡ Generate"}
          </button>
        </div>

        {/* Progress Bar */}
        {loading && (
          <div style={{ marginTop: "10px", height: "2px", background: "#30363d", borderRadius: "2px", overflow: "hidden" }}>
            <div style={{
              height: "100%", width: "30%",
              background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
              borderRadius: "2px",
              animation: "slide 1.5s infinite"
            }}/>
          </div>
        )}
      </div>

      {/* Main 3 Panel Layout */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* Left Sidebar — File Tree */}
        <div style={{
          width: "220px",
          flexShrink: 0,
          background: "#161b22",
          borderRight: "1px solid #30363d",
          overflowY: "auto",
          padding: "12px 0"
        }}>
          {steps.length === 0 && files.length === 0 ? (
            <div style={{ padding: "16px", color: "#8b949e", fontSize: "12px" }}>
              <p>🤖 No project yet.</p>
              <p style={{ marginTop: "8px" }}>Type a goal above!</p>
            </div>
          ) : (
            <>
              {steps.length > 0 && (
                <>
                  <p style={{
                    color: "#8b949e", fontSize: "10px", fontWeight: "700",
                    letterSpacing: "1px", padding: "0 12px", marginBottom: "6px"
                  }}>📋 PLAN</p>
                  {steps.map((step, i) => (
                    <div key={i}
                      onClick={() => setActiveFile(i)}
                      style={{
                        padding: "7px 12px",
                        margin: "2px 6px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        background: activeFile === i ? "#7c3aed22" : "transparent",
                        border: activeFile === i ? "1px solid #7c3aed55" : "1px solid transparent",
                      }}>
                      <span style={{ color: "#7c3aed", fontSize: "10px", fontWeight: "700" }}>STEP {i+1}</span>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#8b949e", lineHeight: 1.4, wordBreak: "break-word" }}>
                        {step.substring(0, 55)}...
                      </p>
                    </div>
                  ))}
                </>
              )}

              {files.length > 0 && (
                <>
                  <div style={{ borderTop: "1px solid #30363d", margin: "10px 0" }}/>
                  <p style={{
                    color: "#8b949e", fontSize: "10px", fontWeight: "700",
                    letterSpacing: "1px", padding: "0 12px", marginBottom: "6px"
                  }}>📁 FILES</p>
                  {files.map((file, i) => (
                    <div key={i}
                      onClick={() => setActiveFile(i)}
                      style={{
                        padding: "7px 12px",
                        margin: "2px 6px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        display: "flex", alignItems: "center", gap: "8px",
                        background: activeFile === i ? "#7c3aed22" : "transparent",
                        border: activeFile === i ? "1px solid #7c3aed55" : "1px solid transparent",
                      }}>
                      <span style={{ fontSize: "13px" }}>📄</span>
                      <span style={{ fontSize: "12px", color: "#e6edf3", wordBreak: "break-all" }}>{file.filename}</span>
                    </div>
                  ))}
                </>
              )}
            </>
          )}
        </div>

        {/* Center — Code Viewer */}
<div style={{ flex: 1, overflow: "auto", padding: "20px", minWidth: 0 }}>
  {files[activeFile] ? (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
        <span>📄</span>
        <span style={{ fontWeight: "600", color: "#e6edf3", fontSize: "14px" }}>
          {files[activeFile].filename}
        </span>
        <span style={{
          fontSize: "11px", background: "#238636",
          color: "#fff", padding: "2px 8px", borderRadius: "20px"
        }}>Generated ✓</span>

        {/* Preview Toggle Button */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          style={{
            marginLeft: "auto",
            padding: "4px 14px",
            fontSize: "12px",
            fontWeight: "600",
            background: showPreview ? "#238636" : "#21262d",
            color: "white",
            border: "1px solid #30363d",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          {showPreview ? "📄 Show Code" : "🖥️ Show Preview"}
        </button>
      </div>

      {/* Code or Preview */}
      {showPreview ? (
        <div style={{
          border: "1px solid #30363d",
          borderRadius: "10px",
          overflow: "hidden"
        }}>
          <div style={{
            background: "#161b22",
            padding: "8px 16px",
            borderBottom: "1px solid #30363d",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ color: "#f85149", fontSize: "11px" }}>●</span>
            <span style={{ color: "#e3b341", fontSize: "11px" }}>●</span>
            <span style={{ color: "#3fb950", fontSize: "11px" }}>●</span>
            <span style={{ color: "#8b949e", fontSize: "12px", marginLeft: "8px" }}>
              🖥️ Live Preview — {files[activeFile].filename}
            </span>
          </div>
          <iframe
            title="preview"
            src={`http://localhost:5000/preview/${files[activeFile].filename}`}
            style={{
              width: "100%",
              height: "calc(100vh - 300px)",
              border: "none",
              background: "white"
            }}
          />
        </div>
      ) : (
        <pre style={{
          background: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "10px",
          padding: "20px",
          fontSize: "13px",
          lineHeight: "1.8",
          color: "#e6edf3",
          overflow: "auto",
          margin: 0,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word"
        }}>
          <code>{files[activeFile].code}</code>
        </pre>
      )}
    </>
  ) : (
    <div style={{
      height: "100%", display: "flex",
      flexDirection: "column", alignItems: "center",
      justifyContent: "center", color: "#8b949e"
    }}>
      <div style={{ fontSize: "56px", marginBottom: "16px" }}>🤖</div>
      <h2 style={{ color: "#e6edf3", marginBottom: "8px", fontSize: "20px" }}>Ready to build anything</h2>
      <p style={{ fontSize: "13px" }}>Type your project idea and hit Generate</p>
    </div>
  )}
</div>

        {/* Resize Handle */}
        <div
          ref={resizeRef}
          onMouseDown={() => setIsResizing(true)}
          style={{
            width: "4px",
            background: isResizing ? "#7c3aed" : "#30363d",
            cursor: "col-resize",
            flexShrink: 0,
            transition: "background 0.2s"
          }}
        />

        {/* Right — Terminal (Resizable) */}
        <div style={{
          width: `${terminalWidth}px`,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          minWidth: "200px",
          maxWidth: "700px"
        }}>
          {/* Terminal Header */}
          <div style={{
            padding: "8px 16px",
            background: "#161b22",
            borderBottom: "1px solid #30363d",
            display: "flex", alignItems: "center", gap: "6px",
            flexShrink: 0
          }}>
            <span style={{ color: "#f85149", fontSize: "11px" }}>●</span>
            <span style={{ color: "#e3b341", fontSize: "11px" }}>●</span>
            <span style={{ color: "#3fb950", fontSize: "11px" }}>●</span>
            <span style={{ color: "#8b949e", fontSize: "11px", marginLeft: "8px" }}>
              Terminal — NeuroOS Output
            </span>
            <span style={{ marginLeft: "auto", fontSize: "10px", color: "#8b949e" }}>
              ← drag to resize
            </span>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalRef}
            style={{
              flex: 1,
              background: "#0d1117",
              padding: "14px",
              overflowY: "auto",
              fontFamily: "monospace",
              fontSize: "12px",
              lineHeight: "1.8"
            }}
          >
            {logs.length === 0 ? (
              <div style={{ color: "#8b949e" }}>
                <p>$ neuro-os --ready</p>
                <p style={{ marginTop: "4px", color: "#3fb950" }}>▸ Waiting for your project goal...</p>
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} style={{
                  color: getLogColor(log.type),
                  paddingLeft: "10px",
                  marginBottom: "4px",
                  borderLeft: `2px solid ${getLogColor(log.type)}`,
                  wordBreak: "break-word"
                }}>
                  {getLogIcon(log.type)} {log.message}
                </div>
              ))
            )}
            {loading && (
              <div style={{ color: "#3fb950", paddingLeft: "10px" }}>
                ▋
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes slide { 0%{transform:translateX(-100%)} 100%{transform:translateX(400%)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #7c3aed; }
      `}</style>
    </div>
  );
}

export default App;