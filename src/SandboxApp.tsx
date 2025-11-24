import { useMemo } from "react";
import { FluentProvider } from "@fluentui/react-provider";
import { webDarkTheme } from "@fluentui/tokens";
import { RendererProvider, createDOMRenderer } from "@griffel/react";
import { CopilotProvider } from "@fluentui-copilot/react-provider";
import { CopilotTheme } from "@fluentui-copilot/react-copilot-theme";
import {
  MorseCode,
  // MorseCodeFallback,
} from "@fluentui-copilot/react-morse-code";
import { LatencyLoader } from "@fluentui-copilot/react-latency";

export const SandboxApp = ({ container }: { container: HTMLElement }) => {
  const renderer = useMemo(
    () => createDOMRenderer(container.ownerDocument),
    [container]
  );

  return (
    <RendererProvider renderer={renderer}>
      <FluentProvider
        theme={webDarkTheme}
        targetDocument={container.ownerDocument}
      >
        <CopilotProvider
          {...CopilotTheme}
          theme={webDarkTheme}
          targetDocument={container.ownerDocument}
        >
          <h2>Sandbox Window</h2>
          <p>This window has a huge object attached to it.</p>
          <p>Sample text content rendered via ReactDOM.createRoot.</p>

          {Array.from({ length: 10 }, (_, i) => (
            <div key={i}>
              <MorseCode />
              {/*<MorseCode />*/}
              {/*<LatencyLoader />*/}
            </div>
          ))}
        </CopilotProvider>
      </FluentProvider>
    </RendererProvider>
  );
};
