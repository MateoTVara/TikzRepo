import { Editor as MonacoEditor } from "@monaco-editor/react";

// Styles
import styles from "./Editor.module.css";

const Editor = () => {
  return (
    <main className={styles.main}>
      <div className={styles.monacoEditor}>
        <MonacoEditor
          language="markdown"
          defaultValue="% Start typing your TikZ code here..."
          theme="vs-dark"
          height="100%"
          options={{
            lineNumbers: "on",
            lineNumbersMinChars: 3,
            fontSize: 8
          }}
        />
      </div>

      <button className={styles.renderBtn}>
        Render
      </button>

      <div className={styles.iframeWrapper}>

      </div>
    </main>
  );
};

export default Editor;