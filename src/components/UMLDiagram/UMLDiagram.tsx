import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as go from 'gojs';
import { useDiagram } from '../../hooks/useDiagram';
import Toolbar from './Toolbar';

const UMLDiagram: React.FC = () => {
  const diagramContainerRef = useRef<HTMLDivElement>(null);
  const { diagramRef, isDiagramInitialized } = useDiagram(diagramContainerRef);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<number[]>([]);
  const [relType, setRelType] = useState<string>('');

  useEffect(() => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    const diagram = diagramRef.current as go.Diagram;

    const onChanged = () => {
      const nodes: number[] = [];
      diagram.selection.each((part: go.Part) => {
        if (part instanceof go.Node && part.data && typeof (part.data as any).key === 'number') {
          nodes.push((part.data as any).key as number);
        }
      });
      setSelectedNodeKeys(nodes.slice(0, 2));
    };

    diagram.addDiagramListener('ChangedSelection', onChanged);
    // initialize selection state
    onChanged();
    return () => {
      diagram.removeDiagramListener('ChangedSelection', onChanged);
    };
  }, [diagramRef, isDiagramInitialized]);

  const canShowPopover = useMemo(() => selectedNodeKeys.length === 2, [selectedNodeKeys]);

  const handleCreateRelation = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    if (selectedNodeKeys.length !== 2) return;
    if (relType === 'MN_INTERMEDIATE') {
      handleCreateManyToMany();
      return;
    }
    const [fromKey, toKey] = selectedNodeKeys;
    const diagram = diagramRef.current as go.Diagram;
    const model = diagram.model as go.GraphLinksModel;
    diagram.startTransaction('add relation from popover');
    const linkData: any = { from: fromKey, to: toKey };
    if (relType) linkData.relationship = relType;
    model.addLinkData(linkData);
    diagram.commitTransaction('add relation from popover');
  };

  const handleCreateManyToMany = () => {
    if (!diagramRef.current || !isDiagramInitialized) return;
    if (selectedNodeKeys.length !== 2) return;
    const [aKey, bKey] = selectedNodeKeys;
    const diagram = diagramRef.current as go.Diagram;
    const model = diagram.model as go.GraphLinksModel;
    const aNode = diagram.findNodeForKey(aKey);
    const bNode = diagram.findNodeForKey(bKey);
    if (!aNode || !bNode) return;

    const aName = (aNode.data as any).name || 'A';
    const bName = (bNode.data as any).name || 'B';

    const mid = new go.Point(
      (aNode.location.x + bNode.location.x) / 2,
      (aNode.location.y + bNode.location.y) / 2
    );

    const joinKey = Date.now();
    const joinNodeData: any = {
      key: joinKey,
      name: `${aName}${bName}`,
      properties: [
        { name: `${aName.charAt(0).toLowerCase()}${aName.slice(1)}Id`, type: 'UUID', visibility: 'public' },
        { name: `${bName.charAt(0).toLowerCase()}${bName.slice(1)}Id`, type: 'UUID', visibility: 'public' }
      ],
      methods: [],
      loc: go.Point.stringify(mid)
    };

    const linkA: any = {
      from: aKey,
      to: joinKey,
      relationship: 'Association',
      fromMultiplicity: '1',
      toMultiplicity: '0..*'
    };
    const linkB: any = {
      from: bKey,
      to: joinKey,
      relationship: 'Association',
      fromMultiplicity: '1',
      toMultiplicity: '0..*'
    };

    diagram.startTransaction('add many-to-many with join');
    model.addNodeData(joinNodeData);
    model.addLinkData(linkA);
    model.addLinkData(linkB);
    diagram.commitTransaction('add many-to-many with join');
  };

  return (
    <div>
      <Toolbar diagramRef={diagramRef} isDiagramInitialized={isDiagramInitialized} />
      <div 
        ref={diagramContainerRef} 
        style={{ border: 'solid 1px black', width: '100%', height: '600px' }}
      />
      {canShowPopover && (
        <div style={{ position: 'absolute', top: 60, right: 20, background: 'white', border: '1px solid #ccc', padding: '8px', borderRadius: 6, boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }}>
          <div style={{ marginBottom: 6 }}>Crear relación entre seleccionados</div>
          <select value={relType} onChange={(e) => setRelType(e.target.value)} style={{ marginRight: 8 }}>
            <option value="">Generalization</option>
            <option value="Association">Association</option>
            <option value="Realization">Realization</option>
            <option value="Dependency">Dependency</option>
            <option value="Composition">Composition</option>
            <option value="Aggregation">Aggregation</option>
            <option value="MN_INTERMEDIATE">M:N con intermedia</option>
          </select>
          <button onClick={handleCreateRelation}>Crear</button>
        </div>
      )}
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