export function SettingsPage() {
  return (
    <div className="page-template settings-page">
      <h3>Settings</h3>
      <p>Template for toggles, preferences, and action buttons.</p>
      <div className="settings-list">
        <label>
          <input type="checkbox" checked readOnly />
          Receive notifications
        </label>
        <label>
          <input type="checkbox" />
          Dark mode
        </label>
        <label>
          <input type="checkbox" />
          Auto updates
        </label>
        <button type="button">Save changes</button>
      </div>
    </div>
  );
}
