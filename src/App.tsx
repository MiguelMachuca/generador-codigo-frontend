import React from 'react';
import UMLDiagram from './components/UMLDiagram/UMLDiagram';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>UML Class Diagram with GoJS and React</h1>
      </header>
      <main>
        <ErrorBoundary fallback={
          <div style={{ padding: '20px' }}>
            <h2>Error loading UML Diagram</h2>
            <p>Please refresh the page or check the console for details.</p>
          </div>
        }>
          <UMLDiagram />
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;