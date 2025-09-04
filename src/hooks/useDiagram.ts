import { useEffect, useRef, useState } from 'react';
import * as go from 'gojs';
import { createNodeTemplate } from '../components/UMLDiagram/templates/NodeTemplates';
import { linkTemplates } from '../components/UMLDiagram/templates/LinkTemplates';
import { nodeData, linkData } from '../components/UMLDiagram/data/sampleData';

export const useDiagram = (containerRef: React.RefObject<HTMLDivElement>) => {
  const diagramRef = useRef<go.Diagram | null>(null);
  const [isDiagramInitialized, setIsDiagramInitialized] = useState(false);

  useEffect(() => {
    if (!containerRef.current || diagramRef.current) return;

    const $ = go.GraphObject.make;
    
    try {
      diagramRef.current = $(go.Diagram, containerRef.current, {
        'undoManager.isEnabled': true,
        'clickCreatingTool.archetypeNodeData': { text: 'New Node' },
        'draggingTool.dragsLink': true,
        'linkingTool.isUnconnectedLinkValid': true,
        layout: $(go.TreeLayout, {
          angle: 90,
          path: go.TreePath.Source,
          setsPortSpot: false,
          setsChildPortSpot: false,
          arrangement: go.TreeArrangement.Horizontal
        })
      });

      // Set up templates
      diagramRef.current.nodeTemplate = createNodeTemplate();
      
      diagramRef.current.linkTemplate = linkTemplates[''];
      Object.entries(linkTemplates).forEach(([key, template]) => {
        if (key) {
          diagramRef.current!.linkTemplateMap.add(key, template);
        }
      });

      // Set up model
      diagramRef.current.model = $(go.GraphLinksModel, {
        copiesArrays: true,
        copiesArrayObjects: true,
        linkCategoryProperty: 'relationship',
        nodeDataArray: nodeData,
        linkDataArray: linkData
      });

      setIsDiagramInitialized(true);

    } catch (error) {
      console.error('Error initializing GoJS diagram:', error);
    }

    return () => {
      if (diagramRef.current) {
        diagramRef.current.div = null;
        diagramRef.current = null;
      }
    };
  }, [containerRef]);

  return { diagramRef, isDiagramInitialized };
};