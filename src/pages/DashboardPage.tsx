export function DashboardPage() {
  return (
    <div className="page-template">
      <h3>Dashboard</h3>
      <p>This sample template shows analytics cards and status summaries.</p>
      <div className="stats-grid">
        <article>
          <h4>Monthly Sales</h4>
          <p>$34,900</p>
        </article>
        <article>
          <h4>Active Users</h4>
          <p>1,280</p>
        </article>
        <article>
          <h4>Open Tasks</h4>
          <p>18</p>
        </article>
      </div>
    </div>
  );
}
