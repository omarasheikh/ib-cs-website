export default function HomeworkPage() {
  return (
    <section className="card">
      <h1>Homework</h1>
      <table>
        <thead><tr><th>Week</th><th>Task</th><th>Level</th><th>Due</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Complete binary conversion practice questions.</td><td>SL/HL</td><td>Next lesson</td></tr>
          <tr><td>2</td><td>Write pseudocode for a linear search algorithm.</td><td>SL/HL</td><td>Friday</td></tr>
          <tr><td>3</td><td>Research one real database application and identify entities.</td><td>HL extension available</td><td>Next week</td></tr>
        </tbody>
      </table>
    </section>
  );
}
