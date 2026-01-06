import { useEffect, useRef } from "react";

export default function useClipboard() {
  const clipboard = useRef<any>();
  const copyIconCode = useRef<any>();

  useEffect(() => {
    (async () => {
      const ClipboardJS = (await import("clipboard")).default;

      const btnHtml = '<button type="button" class="btn btn-sm btn-white rounded-pill btn-clipboard">Copy</button>';
      document.querySelectorAll(".code-wrapper-inner").forEach(function (element) {
        element.insertAdjacentHTML("beforebegin", btnHtml);
      });

      clipboard.current = new ClipboardJS(".btn-clipboard", {
        target: function (trigger: Element) {
          return trigger.nextElementSibling as Element;
        }
      });

      clipboard.current.on("success", (event: any) => {
        event.trigger.textContent = "Copied!";
        event.clearSelection();
        setTimeout(function () {
          event.trigger.textContent = "Copy";
        }, 2000);
      });

      copyIconCode.current = new ClipboardJS(".btn-copy-icon");

      copyIconCode.current.on("success", function (event: any) {
        event.clearSelection();
        event.trigger.textContent = "Copied!";
        setTimeout(function () {
          event.trigger.textContent = "Copy";
        }, 2300);
      });
    })();

    return () => {
      clipboard.current?.destroy();
      copyIconCode.current?.destroy();
    };
  }, []);
}
