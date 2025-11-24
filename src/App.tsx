import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { windowStore } from "./windowStore";

import morseCodePkg from "@fluentui-copilot/react-morse-code/package.json";
import latencyPkg from "@fluentui-copilot/react-latency/package.json";
import houdiniUtilsPkg from "@fluentui-contrib/houdini-utils/package.json";
import {SandboxApp} from "./SandboxApp.tsx";

function App() {
  const [count, setCount] = useState(0);
  const isOdd = count % 2 === 1;

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        {/*<button onClick={windowStore.openWindow} style={{ marginLeft: "1rem" }}>*/}
        {/*  Open Huge Object Window*/}
        {/*</button>*/}
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <h2>Package Versions</h2>
      <ul>
        <li>@fluentui-copilot/react-morse-code: {morseCodePkg.version}</li>
        <li>@fluentui-copilot/react-latency: {latencyPkg.version}</li>
        <li>@fluentui-contrib/houdini-utils: {houdiniUtilsPkg.version}</li>
      </ul>

        {isOdd && <SandboxApp container={document.body} />}
    </>
  );
}

export default App;
