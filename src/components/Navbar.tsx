import { useRef } from 'react';

export interface ThemeOrigin {
  x: number;
  y: number;
}

interface NavbarProps {
  isLightTheme: boolean;
  onToggleTheme: (isLight: boolean, origin?: ThemeOrigin) => void;
}

/** Top navigation bar with brand logo and light/dark theme switch. */
export function Navbar({ isLightTheme, onToggleTheme }: NavbarProps) {
  const switchRef = useRef<HTMLDivElement>(null);

  const handleChange = (checked: boolean) => {
    const rect = switchRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;
    onToggleTheme(checked, origin);
  };

  return (
    <header className="NavBar">
      <a href="#" className="BrandLogo">
        <span className="BrandLogoIcon">◆</span>
        <span className="BrandLogoText">
          Token<span>Lab</span>
        </span>
      </a>

      <div className="NavActions">
        <label className="ThemeSwitchButton" htmlFor="switch">
          <div ref={switchRef} className="ThemeSwitchOuter">
            <input
              id="switch"
              type="checkbox"
              checked={isLightTheme}
              onChange={(e) => handleChange(e.target.checked)}
            />
            <div className="ThemeSwitchTrack">
              <span className="ThemeSwitchToggle" />
              <span className="ThemeIcon MoonIcon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              </span>
              <span className="ThemeIcon SunIcon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              </span>
            </div>
          </div>
        </label>
      </div>
    </header>
  );
}
