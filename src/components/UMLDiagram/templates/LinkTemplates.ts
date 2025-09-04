import * as go from 'gojs';

const linkStyle = () => {
  return { isTreeLink: false, fromEndSegmentLength: 0, toEndSegmentLength: 0 };
};

export const linkTemplates = {
  '': new go.Link({ // Default: Inheritance/Generalization
    ...linkStyle(),
    isTreeLink: true
  }).add(
    new go.Shape(),
    new go.Shape({ toArrow: 'Triangle', fill: 'white' })
  ),
  
  'Association': new go.Link(linkStyle())
    .add(new go.Shape()),
  
  'Realization': new go.Link(linkStyle())
    .add(
      new go.Shape({ strokeDashArray: [3, 2] }),
      new go.Shape({ toArrow: 'Triangle', fill: 'white' })
    ),
  
  'Dependency': new go.Link(linkStyle())
    .add(
      new go.Shape({ strokeDashArray: [3, 2] }),
      new go.Shape({ toArrow: 'OpenTriangle' })
    ),
  
  'Composition': new go.Link(linkStyle())
    .add(
      new go.Shape(),
      new go.Shape({ fromArrow: 'StretchedDiamond', scale: 1.3 }),
      new go.Shape({ toArrow: 'OpenTriangle' })
    ),
  
  'Aggregation': new go.Link(linkStyle())
    .add(
      new go.Shape(),
      new go.Shape({ fromArrow: 'StretchedDiamond', fill: 'white', scale: 1.3 }),
      new go.Shape({ toArrow: 'OpenTriangle' })
    )
};