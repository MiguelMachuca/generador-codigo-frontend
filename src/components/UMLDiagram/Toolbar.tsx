import React from 'react';
import * as go from 'gojs';

interface ToolbarProps {
  diagramRef: React.RefObject<go.Diagram | null>;
  isDiagramInitialized: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ diagramRef, isDiagramInitialized }) => {
  const handleSelectTool = () => {
    if (diagramRef.current && isDiagramInitialized) {
      diagramRef.current.tool = diagramRef.current.defaultTool;
    }
  };

  const handleLinkTool = (relationshipType: string = '') => {
    if (diagramRef.current && isDiagramInitialized) {
      diagramRef.current.tool = diagramRef.current.linkTool;
      const template = diagramRef.current.linkTemplateMap.get(relationshipType) || 
                       diagramRef.current.linkTemplate;
      diagramRef.current.linkTemplate = template;
    }
  };

  if (!isDiagramInitialized) {
    return (
      <div style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '10px' }}>
        <span>Initializing diagram...</span>
      </div>
    );
  }

  return (
    <div style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '10px' }}>
      <button onClick={handleSelectTool} style={{ marginRight: '10px' }}>
        Select
      </button>
      
      <button onClick={() => handleLinkTool()} style={{ marginRight: '10px' }}>
        Generalization
      </button>
      
      <select 
        onChange={(e) => handleLinkTool(e.target.value)} 
        style={{ marginRight: '10px' }}
        defaultValue=""
      >
        <option value="">Generalization</option>
        <option value="Association">Association</option>
        <option value="Realization">Realization</option>
        <option value="Dependency">Dependency</option>
        <option value="Composition">Composition</option>
        <option value="Aggregation">Aggregation</option>
      </select>
    </div>
  );
};

export default Toolbar;