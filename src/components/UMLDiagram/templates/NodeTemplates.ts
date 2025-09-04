import * as go from 'gojs';
import { propertyTemplate, methodTemplate } from './ItemTemplates';

export const createNodeTemplate = (): go.Node => {
  return new go.Node('Auto', {
    locationSpot: go.Spot.Center,
    fromSpot: go.Spot.AllSides,
    toSpot: go.Spot.AllSides
  }).add(
    new go.Shape({ fill: 'lightyellow' }),
    new go.Panel('Table', { defaultRowSeparatorStroke: 'black' })
      .add(
        new go.TextBlock({
          row: 0, columnSpan: 2, margin: 3, alignment: go.Spot.Center,
          font: 'bold 12pt sans-serif',
          isMultiline: false, editable: true
        }).bindTwoWay('text', 'name'),
        
        new go.TextBlock('Properties', { row: 1, font: 'italic 10pt sans-serif' })
          .bindObject('visible', 'visible', (v: boolean) => !v, undefined, 'PROPERTIES'),
        new go.Panel('Vertical', {
          name: 'PROPERTIES',
          row: 1,
          margin: 3,
          stretch: go.Stretch.Horizontal,
          defaultAlignment: go.Spot.Left,
          background: 'lightyellow',
          itemTemplate: propertyTemplate
        }).bind('itemArray', 'properties'),
        go.GraphObject.build("PanelExpanderButton", {
          row: 1,
          column: 1,
          alignment: go.Spot.TopRight,
          visible: false
        }, "PROPERTIES").bind('visible', 'properties', (arr: any[]) => arr.length > 0),
        
        new go.TextBlock('Methods', { row: 2, font: 'italic 10pt sans-serif' })
          .bindObject('visible', 'visible', (v: boolean) => !v, undefined, 'METHODS'),
        new go.Panel('Vertical', {
          name: 'METHODS',
          row: 2,
          margin: 3,
          stretch: go.Stretch.Horizontal,
          defaultAlignment: go.Spot.Left,
          background: 'lightyellow',
          itemTemplate: methodTemplate
        }).bind('itemArray', 'methods'),
        go.GraphObject.build("PanelExpanderButton", {
          row: 2,
          column: 1,
          alignment: go.Spot.TopRight,
          visible: false
        }, "METHODS").bind('visible', 'methods', (arr: any[]) => arr.length > 0)
      )
  );
};