import { useState, useEffect } from "react";
import HexToUtf8 from "./tools/HexToUtf8";
import "./index.css";

interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  component: React.ComponentType;
}

const tools: Tool[] = [
  {
    id: "hex-to-utf8",
    name: "Hex ↔ UTF-8",
    description: "Decode hex-encoded bytes to UTF-8 text or encode UTF-8 to hex",
    category: "Text",
    component: HexToUtf8,
  },
];

function getToolFromHash(): string | null {
  const hash = window.location.hash.replace("#", "");
  return hash || null;
}

function Home({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <div>
      <div className="tool-header">
        <h1>Tools</h1>
        <p>A collection of handy developer utilities.</p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className="tool-grid-card"
            onClick={() => onNavigate(tool.id)}
          >
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTool, setActiveTool] = useState<string | null>(getToolFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const onHashChange = () => setActiveTool(getToolFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (id: string | null) => {
    window.location.hash = id ?? "";
    setActiveTool(id);
  };

  const categories = [...new Set(tools.map((t) => t.category))];
  const ActiveComponent = tools.find((t) => t.id === activeTool)?.component;

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <a
            href="#"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              navigate(null);
            }}
          >
            Tools
          </a>
          <div className="nav-links">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      <div className="layout">
        <aside className={`sidebar${sidebarOpen ? "" : " collapsed"}`}>
          {categories.map((cat) => (
            <div className="sidebar-section" key={cat}>
              <div className="sidebar-heading">{cat}</div>
              {tools
                .filter((t) => t.category === cat)
                .map((tool) => (
                  <a
                    key={tool.id}
                    className={`sidebar-link${activeTool === tool.id ? " active" : ""}`}
                    href={`#${tool.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(tool.id);
                    }}
                  >
                    {tool.name}
                  </a>
                ))}
            </div>
          ))}
        </aside>

        <main className="content">
          {ActiveComponent ? (
            <ActiveComponent />
          ) : (
            <Home onNavigate={navigate} />
          )}
        </main>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <span className="footer-text">
            Built by{" "}
            <a
              href="https://andycodes.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              andycodes.dev
            </a>
          </span>
          <span className="footer-separator">·</span>
          <a
            href="https://github.com/AndreasGassmann/tools"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
