import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>🧠 Mental Health Support System</h1>
        <p>Empowering students to take care of their mental wellbeing 💚</p>
      </header>

      <main className="main">
        <section className="card">
          <h2>Self-Assessment</h2>
          <p>Take quick mood checkups and track your progress over time.</p>
          <button>Start Assessment</button>
        </section>

        <section className="card">
          <h2>AI Chat Support</h2>
          <p>Chat with our mental wellness assistant for instant support.</p>
          <button>Open Chat</button>
        </section>

        <section className="card">
          <h2>Resources</h2>
          <p>Explore articles, coping strategies, and professional contacts.</p>
          <button>View Resources</button>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Mental Health Support Platform | Built with React ⚛️</p>
      </footer>
    </div>
  );
}

export default App;
