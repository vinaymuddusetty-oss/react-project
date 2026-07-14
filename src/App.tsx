import { useMemo, useState } from 'react';
import TemplateCard from './components/TemplateCard';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import './App.css';

const templates = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Overview of app metrics and quick actions.',
    component: <DashboardPage />
  },
  {
    id: 'profile',
    title: 'Profile',
    description: 'User profile card with editable details.',
    component: <ProfilePage />
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Application preferences and toggles.',
    component: <SettingsPage />
  }
];

function App() {
  const [activeId, setActiveId] = useState(templates[0].id);

  const activeTemplate = useMemo(
    () => templates.find((template) => template.id === activeId) ?? templates[0],
    [activeId]
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Sample Templates</h1>
        <p>Select a template to preview a sample page.</p>
        <div className="cards">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              title={template.title}
              description={template.description}
              active={activeId === template.id}
              onClick={() => setActiveId(template.id)}
            />
          ))}
        </div>
      </aside>
      <main className="main-panel">
        <div className="panel-header">
          <h2>{activeTemplate.title}</h2>
          <p>{activeTemplate.description}</p>
        </div>
        <section className="panel-content">{activeTemplate.component}</section>
      </main>
    </div>
  );
}

export default App;
