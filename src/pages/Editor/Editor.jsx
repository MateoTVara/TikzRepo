// React
import { Editor as MonacoEditor } from "@monaco-editor/react";
import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

// Data
import graphics from "../../assets/data/data.js";

// Styles
import styles from "./Editor.module.css";



const Editor = () => {
  const [searchParams] = useSearchParams();
  const [initialCode, setInitialCode] = useState("% Start typing your TikZ code here...");
  const [iframeKey, setIframeKey] = useState(0);
  const [isAutoRenderEnabled, setIsAutoRenderEnabled] = useState(false);

  const monacoEditorRef = useRef(null);
  const debounceTimerRef = useRef(null);





  useEffect(() => {
    const graphicId = searchParams.get("id");
    
    if (graphicId) {
      const graphic = graphics.find(g => g.id === graphicId);
      
      if (graphic) {
        setInitialCode(graphic.tikz.trim());
      } else {
        setInitialCode("% Graphic not found");
      }
    }
  }, [searchParams]);





  const renderIframe = () => {
    const code = monacoEditorRef.current?.getValue() || initialCode;
    localStorage.setItem("tikz-code", code);
    
    // Force iframe reload by changing key
    setIframeKey(prev => prev + 1);
  };





  const onEditorMount = (editor) => {
    monacoEditorRef.current = editor;
    
    // Set the initial code when editor mounts
    if (initialCode !== "% Start typing your TikZ code here...") {
      editor.setValue(initialCode);
    }
    
    // Render immediately on mount
    renderIframe();
  };

  const onEditorChange = (value) => {
    // Store the code in localStorage for the iframe
    localStorage.setItem("tikz-code", value || "");
    
    // Live render with debounce
    if (isAutoRenderEnabled) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(() => {
        renderIframe();
      }, 600);
    }
  };

  const onRenderBtnClick = () => {
    renderIframe();
  };

  const onAutoRenderInputChange = e => {
    setIsAutoRenderEnabled(e.target.checked);
    if (e.target.checked) {
      renderIframe();
    }
  }





  return (
    <main className={styles.main}>
      <div className={styles.monacoEditor}>
        <MonacoEditor
          language="markdown"
          defaultValue={initialCode}
          theme="vs-dark"
          height="100%"
          options={{
            lineNumbers: "on",
            lineNumbersMinChars: 3,
            fontSize: 8,
            minimap: { enabled: false },
            automaticLayout: true
          }}
          onMount={onEditorMount}
          onChange={onEditorChange}
        />
      </div>

      <div className={styles.controls}>
        <div className={styles.autoRender}>
          <input
            id="autoRender"
            type="checkbox"
            checked={isAutoRenderEnabled}
            onChange={onAutoRenderInputChange}
          />
          <label
            className={isAutoRenderEnabled ? styles.enabled : ''}
            htmlFor="autoRender"
          >
            Auto Render
          </label>
        </div>
        <button
          className={styles.renderBtn}
          onClick={onRenderBtnClick}
        >
          Render
        </button>
      </div>

      <div className={styles.iframeWrapper}>
          <iframe 
            key={iframeKey}
            src={'/renderer-editor.html'} 
          />
      </div>
    </main>
  );
};

export default Editor;