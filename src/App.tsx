import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { Footer } from './components/Footer';
import { Navbar, type ThemeOrigin } from './components/Navbar';
import { ResultCard } from './components/ResultCard';
import { decodeJwt, tokenizeJson } from './utils/jwt';

interface ToastItem {
  id: string;
  message: string;
  type: 'Success' | 'Error';
}

function renderJsonContent(value: unknown | null, fallbackText: string) {
  if (value === null) {
    return fallbackText;
  }
  return tokenizeJson(value).map((token, idx) =>
    token.className ? (
      <span key={idx} className={token.className}>
        {token.text}
      </span>
    ) : (
      token.text
    ),
  );
}

export default function App() {
  const [token, setToken] = useState('');
  const [isLightTheme, setIsLightTheme] = useState(
    () => localStorage.getItem('theme') === 'light',
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (isLightTheme) {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    } else {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    }
  }, [isLightTheme]);

  const handleToggleTheme = (nextIsLight: boolean, origin?: ThemeOrigin) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || !origin) {
      setIsLightTheme(nextIsLight);
      return;
    }

    const x = origin.x;
    const y = origin.y;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    root.classList.add('theme-animating');

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setIsLightTheme(nextIsLight);
      });
      if (nextIsLight) {
        root.setAttribute('data-theme', 'light');
      } else {
        root.removeAttribute('data-theme');
      }
    });

    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 420,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    });

    transition.finished.finally(() => {
      root.classList.remove('theme-animating');
    });
  };

  const showToast = (message: string, type: 'Success' | 'Error' = 'Success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const decoded = useMemo(() => decodeJwt(token), [token]);

  const headerText = decoded.isError
    ? 'Invalid Header'
    : decoded.header !== null
      ? JSON.stringify(decoded.header, undefined, 2)
      : '{}';

  const payloadText = decoded.isError
    ? 'Invalid Payload'
    : decoded.payload !== null
      ? JSON.stringify(decoded.payload, undefined, 2)
      : '{}';

  return (
    <>
      <Navbar isLightTheme={isLightTheme} onToggleTheme={handleToggleTheme} />

      <main className="AppContainer">
        <section className="HeroBanner">
          <span className="HeroBadge">JWT DECODE TOOL</span>
          <h1>
            Decode your <span>JWT</span> tokens.
          </h1>
          <p>Inspect the structure of a JSON Web Token directly in your browser.</p>
        </section>

        <section className="TokenSection">
          <div className="SectionHeader">
            <div>
              <h2>Your Token</h2>
              <p>Paste your JWT below to inspect its contents.</p>
            </div>
            <button
              id="clearBtn"
              className="ClearBtn"
              type="button"
              onClick={() => setToken('')}
            >
              Clear
            </button>
          </div>

          <textarea
            id="tokenInput"
            className="TokenInput"
            placeholder="Paste your JWT token here..."
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
        </section>

        <section className="ResultsGrid">
          <ResultCard
            label="01"
            title="Header"
            copyText={headerText}
            onCopyError={(msg) => showToast(msg, 'Error')}
          >
            {renderJsonContent(decoded.header, decoded.isError ? 'Invalid Header' : '{}')}
          </ResultCard>

          <ResultCard
            label="02"
            title="Payload"
            copyText={payloadText}
            onCopyError={(msg) => showToast(msg, 'Error')}
          >
            {renderJsonContent(decoded.payload, decoded.isError ? 'Invalid Payload' : '{}')}
          </ResultCard>

          <ResultCard
            label="03"
            title="Signature"
            copyText={decoded.signature}
            className="SignatureCard"
            onCopyError={(msg) => showToast(msg, 'Error')}
          >
            {decoded.signature}
          </ResultCard>
        </section>
      </main>

      <Footer />

      <div className="ToastContainer">
        {toasts.map((toast) => (
          <div key={toast.id} className={`ToastMessage ${toast.type} Active`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
