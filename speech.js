// Recognition is optional. Only the editable text field is shared with the
// exercise. No recording is kept by this app and no answer is auto-submitted.
(() => {
  const messages = {
    uk: {
      start: "Диктувати польською",
      stop: "Зупинити",
      cancel: "Скасувати",
      privacy:
        "Браузер може надіслати звук службі розпізнавання. Застосунок не зберігає аудіо.",
      listening: "Слухаю польською…",
      finishing: "Завершую розпізнавання…",
      done: "Переглянь текст і виправ його перед перевіркою.",
      canceled: "Диктування скасовано. Текст збережено в полі.",
      denied: "Немає доступу до мікрофона або служби розпізнавання.",
      failed: "Не вдалося розпізнати мовлення.",
      fallback: "Введи текст або скористайся мікрофоном польської клавіатури.",
    },
    pl: {
      start: "Dyktuj po polsku",
      stop: "Zatrzymaj",
      cancel: "Anuluj",
      privacy:
        "Przeglądarka może przesłać dźwięk do usługi rozpoznawania mowy. Aplikacja nie zapisuje nagrań.",
      listening: "Słucham po polsku…",
      finishing: "Kończę rozpoznawanie…",
      done: "Przejrzyj tekst i popraw go przed sprawdzeniem.",
      canceled: "Dyktowanie anulowane. Tekst pozostał w polu.",
      denied: "Brak dostępu do mikrofonu lub usługi rozpoznawania mowy.",
      failed: "Nie udało się rozpoznać mowy.",
      fallback: "Wpisz tekst lub użyj mikrofonu na polskiej klawiaturze.",
    },
    en: {
      start: "Dictate in Polish",
      stop: "Stop",
      cancel: "Cancel",
      privacy:
        "Your browser may send audio to a speech recognition service. This app does not save recordings.",
      listening: "Listening in Polish…",
      finishing: "Finishing transcription…",
      done: "Review and edit your text before checking it.",
      canceled: "Dictation canceled. Your draft is still in the field.",
      denied: "No access to the microphone or speech recognition service.",
      failed: "Could not recognize speech.",
      fallback: "Type or use the microphone on your Polish keyboard.",
    },
  };

  function attach(textarea, button, status, locale = "uk") {
    const copy = messages[locale] || messages.uk;
    const Recognition =
      globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
    textarea.lang = "pl";
    status.setAttribute("role", "status");
    status.classList.add("speech-status");
    status.hidden = false;
    button.type = "button";
    button.classList.add("speech-button");
    button.hidden = !Recognition;
    status.textContent = Recognition ? copy.privacy : copy.fallback;
    if (!Recognition)
      return () => {
        status.hidden = true;
      };

    const cancel = button.ownerDocument.createElement("button");
    cancel.type = "button";
    cancel.classList.add("speech-cancel");
    cancel.textContent = copy.cancel;
    button.after(cancel);
    let active = null;
    let timer;

    function reset(message) {
      clearTimeout(timer);
      active = null;
      cancel.hidden = true;
      button.disabled = false;
      button.textContent = copy.start;
      button.setAttribute("aria-pressed", "false");
      status.textContent = message;
    }
    reset(copy.privacy);

    // Invalidate the session before aborting. Safari may dispatch an error
    // followed by an end event even after switching to another exercise.
    function discard(message) {
      const session = active;
      reset(message);
      try {
        session?.abort();
      } catch {
        /* Already closed. */
      }
    }
    function cancelDraft() {
      if (active) discard(copy.canceled);
    }

    function onClick() {
      if (active) {
        button.disabled = true;
        status.textContent = copy.finishing;
        clearTimeout(timer);
        timer = setTimeout(
          () => discard(copy.failed + " " + copy.fallback),
          8000,
        );
        try {
          active.stop();
        } catch {
          discard(copy.failed + " " + copy.fallback);
        }
        return;
      }

      const draft = textarea.value;
      const start = textarea.selectionStart ?? draft.length;
      const end = textarea.selectionEnd ?? start;
      try {
        const session = new Recognition();
        active = session;
        session.lang = "pl-PL";
        session.continuous = false;
        session.interimResults = false;
        cancel.hidden = false;
        button.textContent = copy.stop;
        button.setAttribute("aria-pressed", "true");
        status.textContent = copy.listening;

        session.onresult = (event) => {
          if (active !== session) return;
          if (
            textarea.value !== draft ||
            textarea.disabled ||
            textarea.readOnly
          ) {
            discard(copy.canceled);
            return;
          }
          const words = Array.from(event.results)
            .filter((result) => result.isFinal !== false)
            .map((result) => result[0]?.transcript?.trim())
            .filter(Boolean)
            .join(" ");
          if (!words) return;

          const left = draft.slice(0, start);
          const right = draft.slice(end);
          const before = left && !/\s$/.test(left) ? " " : "";
          const after = right && !/^[\s.,;:!?]/.test(right) ? " " : "";
          reset(copy.done);
          textarea.setRangeText(before + words + after, start, end, "end");
          textarea.dispatchEvent(new Event("input", { bubbles: true }));
        };
        session.onerror = (event) => {
          if (active !== session) return;
          const denied = [
            "not-allowed",
            "service-not-allowed",
            "audio-capture",
          ].includes(event.error);
          reset((denied ? copy.denied : copy.failed) + " " + copy.fallback);
        };
        session.onend = () => {
          if (active === session) reset(copy.failed + " " + copy.fallback);
        };
        timer = setTimeout(
          () => discard(copy.failed + " " + copy.fallback),
          45000,
        );
        session.start();
      } catch {
        discard(copy.failed + " " + copy.fallback);
      }
    }

    button.addEventListener("click", onClick);
    cancel.addEventListener("click", cancelDraft);
    textarea.addEventListener("input", cancelDraft);
    globalThis.addEventListener("pagehide", cancelDraft);
    return () => {
      discard("");
      button.removeEventListener("click", onClick);
      cancel.removeEventListener("click", cancelDraft);
      textarea.removeEventListener("input", cancelDraft);
      globalThis.removeEventListener("pagehide", cancelDraft);
      cancel.remove();
      status.hidden = true;
      button.hidden = true;
    };
  }
  globalThis.SpeechInput = { attach };
})();
