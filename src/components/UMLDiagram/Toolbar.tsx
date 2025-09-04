import React, { useState } from 'react';
import * as go from 'gojs';

interface ToolbarProps {
  diagramRef: React.RefObject<go.Diagram | null>;
  isDiagramInitialized: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ diagramRef, isDiagramInitialized }) => {
  const [templateKey, setTemplateKey] = useState<string>('');

  const buildTemplateData = (key: string): any => {
    switch (key) {
      case 'Entidad':
        return {
          name: 'Entidad',
          properties: [
            { name: 'id', type: 'UUID', visibility: 'public' },
            { name: 'createdAt', type: 'Date', visibility: 'protected' },
            { name: 'updatedAt', type: 'Date', visibility: 'protected' }
          ],
          methods: []
        };
      case 'Servicio':
        return {
          name: 'Servicio',
          properties: [],
          methods: [
            { name: 'create', parameters: [{ name: 'payload', type: 'any' }], visibility: 'public' },
            { name: 'update', parameters: [{ name: 'id', type: 'UUID' }, { name: 'payload', type: 'any' }], visibility: 'public' },
            { name: 'delete', parameters: [{ name: 'id', type: 'UUID' }], visibility: 'public' }
          ]
        };
      case 'DTO':
        return {
          name: 'DTO',
          properties: [
            { name: 'data', type: 'any', visibility: 'public' }
          ],
          methods: []
        };
      default:
        return {
          name: 'NuevaClase',
          properties: [],
          methods: []
        };
    }
  };

  const handleAddClass = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const diagram = diagramRef.current;
    const point = diagram.lastInput ? diagram.lastInput.documentPoint : new go.Point(0, 0);
    const model = diagram.model as go.GraphLinksModel;
    const nextKey = Date.now();
    const base = buildTemplateData('');
    const newNodeData: any = { key: nextKey, ...base, loc: go.Point.stringify(point) };
    diagram.startTransaction('add class');
    model.addNodeData(newNodeData);
    const part = diagram.findPartForKey(nextKey);
    if (part) diagram.select(part);
    diagram.commitTransaction('add class');
  };

  const handleAddTemplate = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const diagram = diagramRef.current;
    const point = diagram.lastInput ? diagram.lastInput.documentPoint : new go.Point(0, 0);
    const model = diagram.model as go.GraphLinksModel;
    const nextKey = Date.now();
    const base = buildTemplateData(templateKey);
    const newNodeData: any = { key: nextKey, ...base, loc: go.Point.stringify(point) };
    diagram.startTransaction('add class template');
    model.addNodeData(newNodeData);
    const part = diagram.findPartForKey(nextKey);
    if (part) diagram.select(part);
    diagram.commitTransaction('add class template');
  };
  const handleSelectTool = () => {
    if (diagramRef.current && isDiagramInitialized) {
      diagramRef.current.toolManager.linkingTool.isEnabled = false;
      diagramRef.current.currentTool = diagramRef.current.toolManager;
    }
  };

  const handleLinkTool = (relationshipType: string = '') => {
    if (diagramRef.current && isDiagramInitialized) {
      const linkingTool = diagramRef.current.toolManager.linkingTool as go.LinkingTool;
      linkingTool.isEnabled = true;
      diagramRef.current.currentTool = linkingTool;
      linkingTool.archetypeLinkData = relationshipType ? { relationship: relationshipType } : {};
    }
  };

  const handleUndo = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const um = diagramRef.current.undoManager;
    if (um.canUndo()) um.undo();
  };

  const handleRedo = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const um = diagramRef.current.undoManager;
    if (um.canRedo()) um.redo();
  };

  const handleDelete = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const cmd = diagramRef.current.commandHandler;
    if (cmd.canDeleteSelection()) cmd.deleteSelection();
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
      <button onClick={handleUndo} style={{ marginRight: '10px' }}>
        Deshacer
      </button>
      <button onClick={handleRedo} style={{ marginRight: '10px' }}>
        Rehacer
      </button>
      <button onClick={handleDelete} style={{ marginRight: '10px' }}>
        Borrar
      </button>
      <button onClick={handleAddClass} style={{ marginRight: '10px' }}>
        Agregar clase
      </button>
      <select
        value={templateKey}
        onChange={(e) => setTemplateKey(e.target.value)}
        style={{ marginRight: '10px' }}
      >
        <option value="">Plantilla: Vacía</option>
        <option value="Entidad">Plantilla: Entidad</option>
        <option value="Servicio">Plantilla: Servicio</option>
        <option value="DTO">Plantilla: DTO</option>
      </select>
      <button onClick={handleAddTemplate} style={{ marginRight: '10px' }} disabled={!templateKey}>
        Agregar plantilla
      </button>

    
    </div>
  );
};

export default Toolbar;