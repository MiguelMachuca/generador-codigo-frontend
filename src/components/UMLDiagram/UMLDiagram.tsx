import React, { useRef } from 'react';
import { useDiagram } from '../../hooks/useDiagram';
import Toolbar from './Toolbar';

const UMLDiagram: React.FC = () => {
  const diagramContainerRef = useRef<HTMLDivElement>(null);
  const { diagramRef, isDiagramInitialized } = useDiagram(diagramContainerRef);

  return (
    <div>
      <Toolbar diagramRef={diagramRef} isDiagramInitialized={isDiagramInitialized} />
      <div 
        ref={diagramContainerRef} 
        style={{ border: 'solid 1px black', width: '100%', height: '600px' }}
      />
      <div style={{ padding: '1rem' }}>
        <p>
          This sample demonstrates one way of defining a UML (Unified Modeling Language) Class Diagram.
          Note the use of a separate Panel for the properties and one for the methods,
          allowing for an item template for properties and a separate item template for methods.
        </p>
        <p>
          In this example, symbol prefixes indicate the visibility of methods and properties. The three possibilities are:
        </p>
        <ul>
          <li>+ (Public)</li>
          <li>- (Private)</li>
          <li># (Protected)</li>
        </ul>
        <p>
          Additionally, the ~ symbol is used to indicate an item is a package.
        </p>
      </div>
    </div>
  );
};

export default UMLDiagram;