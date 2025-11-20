import { createRoot, Root } from "react-dom/client";
import { SandboxApp } from "./SandboxApp";

let externalWindow: Window | null = null;
let container: HTMLElement | null = null;
let root: Root | null = null;

export const windowStore = {
  openWindow() {
    if (externalWindow && !externalWindow.closed) {
      externalWindow.focus();
      return;
    }

    externalWindow = window.open(
      "",
      "",
      "width=600,height=400,left=200,top=200"
    );

    if (externalWindow) {
      const div = externalWindow.document.createElement("div");
      externalWindow.document.body.appendChild(div);
      container = div;

      // Allocate a lot of memory
      const hugeData = new Array(1_000_000).fill(
        "Some huge string content to take up memory space"
      );
      // Attach to window so it's retained
      (externalWindow as any).hugeObject = hugeData;
      console.log("Huge object assigned to new window");

      root = createRoot(container);
      root.render(<SandboxApp container={container} />);

      externalWindow.onbeforeunload = () => {
        if (root) {
          root.unmount();
          root = null;
        }
        container = null;
        externalWindow = null;
      };
    }
  },
};
