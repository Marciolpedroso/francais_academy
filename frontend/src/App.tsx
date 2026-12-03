import { useEffect, useState } from "react";

type Theme = "light" | "dark";
type ApiState = "checking" | "online" | "unavailable";

const navigation = [
  ["Dashboard", "Visão geral"],
  ["Academy", "Currículo"],
  ["Training Center", "Prática"],
  ["TEF Exam Center", "Simulados"],
  ["Settings", "Preferências"],
] as const;

function initialTheme(): Theme {
  const saved = window.localStorage.getItem("francais-academy.theme");
  return saved === "dark" ? "dark" : "light";
}

function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [apiState, setApiState] = useState<ApiState>("checking");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("francais-academy.theme", theme);
  }, [theme]);

  useEffect(() => {
    let active = true;

    fetch("/api/v1/health")
      .then((response) => {
        if (!response.ok) throw new Error("health request failed");
        return response.json();
      })
      .then(() => active && setApiState("online"))
      .catch(() => active && setApiState("unavailable"));

    return () => {
      active = false;
    };
  }, []);

  const apiLabel = {
    checking: "Verificando runtime local",
    online: "Runtime local conectado",
    unavailable: "Runtime local indisponível",
  }[apiState];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-mark">FA</span>
          <div>
            <p className="eyebrow">Français</p>
            <h1>Academy</h1>
          </div>
        </div>
        <p className="sidebar-note">Uma base local para estudo deliberado, sem conteúdo fictício.</p>
        <nav aria-label="Navegação principal">
          {navigation.map(([label, hint]) => (
            <button
              className={`nav-item ${activeSection === label ? "active" : ""}`}
              key={label}
              onClick={() => setActiveSection(label)}
              type="button"
            >
              <span>{label}</span>
              <small>{hint}</small>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className={`status-dot ${apiState}`} aria-hidden="true" />
          <span>{apiLabel}</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Foundation / {activeSection}</p>
            <p className="topbar-caption">Estudo local-first, progresso baseado em evidência.</p>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            type="button"
            aria-label={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
          >
            {theme === "light" ? "Tema escuro" : "Tema claro"}
          </button>
        </header>

        <section className="hero-panel" aria-labelledby="page-title">
          <div>
            <p className="eyebrow accent">M1 / FOUNDATION</p>
            <h2 id="page-title">Um lugar calmo para começar.</h2>
            <p className="hero-copy">
              A fundação está pronta. O currículo e as ferramentas serão adicionados em fatias verificáveis, sem transformar tópicos planejados em aulas publicadas.
            </p>
          </div>
          <div className="hero-seal" aria-hidden="true">
            <span>01</span>
            <small>local<br />first</small>
          </div>
        </section>

        <section className="content-grid" aria-label="Estado da fundação">
          <article className="status-card primary-card">
            <div className="card-kicker">Estado da aplicação</div>
            <h3>Shell local disponível</h3>
            <p>O próximo passo será conectar dados reais, mantendo esta interface sem placeholders pedagógicos.</p>
            <span className="card-link">Nenhuma aula publicada nesta etapa</span>
          </article>
          <article className="status-card">
            <div className="card-kicker">Ambiente</div>
            <h3>Offline por padrão</h3>
            <p>O frontend usa assets empacotados localmente e conversa apenas com o backend em localhost.</p>
            <span className="metric">127.0.0.1</span>
          </article>
          <article className="status-card">
            <div className="card-kicker">Próxima fatia</div>
            <h3>Dados e migrações</h3>
            <p>A persistência de domínio será definida e testada na M2, sem antecipar decisões de schema.</p>
            <span className="metric">M2 / queued</span>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
