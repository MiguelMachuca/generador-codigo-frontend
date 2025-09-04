import * as go from 'gojs';

const linkStyle = () => {
  return { isTreeLink: false, fromEndSegmentLength: 0, toEndSegmentLength: 0 };
};

const isValidMultiplicity = (text: string): boolean => {
  const validPatterns = [
    /^\d+$/,           // 1, 2, 3...
    /^\*$/,            // *
    /^\d+\.\.\*$/,     // 1..*, 2..*
    /^0\.\.\d+$/,      // 0..1, 0..2
    /^\d+\.\.\d+$/     // 1..5, 2..10
  ];
  return validPatterns.some(pattern => pattern.test(text.trim()));
};

const commonMultiplicities = ['1', '*', '0..1', '1..*', '0..*', '1..5', '1..10'];

const makeMultiplicityLabels = () => [
  new go.TextBlock({ 
    segmentIndex: 0, 
    segmentOffset: new go.Point(NaN, NaN), 
    alignmentFocus: go.Spot.TopLeft, 
    stroke: '#555', 
    font: '10px sans-serif',
    editable: true,
    background: 'white',
    margin: 2,
    minSize: new go.Size(20, 16),
    maxSize: new go.Size(40, 20),
    click: (_e: go.InputEvent, obj: go.GraphObject) => {
      const tb = obj as go.TextBlock;
      const diagram = tb.diagram;
      if (!diagram || !diagram.div) return;
      
      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.style.position = 'absolute';
      dropdown.style.background = 'white';
      dropdown.style.border = '1px solid #ccc';
      dropdown.style.borderRadius = '3px';
      dropdown.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
      dropdown.style.zIndex = '1000';
      dropdown.style.maxHeight = '120px';
      dropdown.style.overflowY = 'auto';
      
      commonMultiplicities.forEach(mult => {
        const option = document.createElement('div');
        option.style.padding = '4px 8px';
        option.style.cursor = 'pointer';
        option.style.fontSize = '10px';
        option.textContent = mult;
        option.addEventListener('mouseenter', () => {
          option.style.background = '#f0f0f0';
        });
        option.addEventListener('mouseleave', () => {
          option.style.background = 'white';
        });
        option.addEventListener('click', () => {
          tb.text = mult;
          document.body.removeChild(dropdown);
        });
        dropdown.appendChild(option);
      });
      
      // Position dropdown
      const rect = tb.actualBounds;
      const viewport = diagram.div.getBoundingClientRect();
      dropdown.style.left = (viewport.left + rect.x) + 'px';
      dropdown.style.top = (viewport.top + rect.y + rect.height) + 'px';
      
      document.body.appendChild(dropdown);
      
      // Close on outside click
      const closeDropdown = (e: MouseEvent) => {
        if (!dropdown.contains(e.target as Node)) {
          document.body.removeChild(dropdown);
          document.removeEventListener('click', closeDropdown);
        }
      };
      setTimeout(() => document.addEventListener('click', closeDropdown), 0);
    }
  })
  .bind('text', 'fromMultiplicity')
  .bind('stroke', 'fromMultiplicity', (text: string) => 
    text && !isValidMultiplicity(text) ? '#ff4444' : '#555'
  )
  .bind('background', 'fromMultiplicity', (text: string) => 
    text && !isValidMultiplicity(text) ? '#ffe6e6' : 'white'
  ),
  new go.TextBlock({ 
    segmentIndex: -1, 
    segmentOffset: new go.Point(NaN, NaN), 
    alignmentFocus: go.Spot.TopRight, 
    stroke: '#555', 
    font: '10px sans-serif',
    editable: true,
    background: 'white',
    margin: 2,
    minSize: new go.Size(20, 16),
    maxSize: new go.Size(40, 20),
    click: (_e: go.InputEvent, obj: go.GraphObject) => {
      const tb = obj as go.TextBlock;
      const diagram = tb.diagram;
      if (!diagram || !diagram.div) return;
      
      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.style.position = 'absolute';
      dropdown.style.background = 'white';
      dropdown.style.border = '1px solid #ccc';
      dropdown.style.borderRadius = '3px';
      dropdown.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
      dropdown.style.zIndex = '1000';
      dropdown.style.maxHeight = '120px';
      dropdown.style.overflowY = 'auto';
      
      commonMultiplicities.forEach(mult => {
        const option = document.createElement('div');
        option.style.padding = '4px 8px';
        option.style.cursor = 'pointer';
        option.style.fontSize = '10px';
        option.textContent = mult;
        option.addEventListener('mouseenter', () => {
          option.style.background = '#f0f0f0';
        });
        option.addEventListener('mouseleave', () => {
          option.style.background = 'white';
        });
        option.addEventListener('click', () => {
          tb.text = mult;
          document.body.removeChild(dropdown);
        });
        dropdown.appendChild(option);
      });
      
      // Position dropdown
      const rect = tb.actualBounds;
      const viewport = diagram.div.getBoundingClientRect();
      dropdown.style.left = (viewport.left + rect.x) + 'px';
      dropdown.style.top = (viewport.top + rect.y + rect.height) + 'px';
      
      document.body.appendChild(dropdown);
      
      // Close on outside click
      const closeDropdown = (e: MouseEvent) => {
        if (!dropdown.contains(e.target as Node)) {
          document.body.removeChild(dropdown);
          document.removeEventListener('click', closeDropdown);
        }
      };
      setTimeout(() => document.addEventListener('click', closeDropdown), 0);
    }
  })
  .bind('text', 'toMultiplicity')
  .bind('stroke', 'toMultiplicity', (text: string) => 
    text && !isValidMultiplicity(text) ? '#ff4444' : '#555'
  )
  .bind('background', 'toMultiplicity', (text: string) => 
    text && !isValidMultiplicity(text) ? '#ffe6e6' : 'white'
  )
];

export const linkTemplates = {
  '': new go.Link({ // Default: Inheritance/Generalization
    ...linkStyle(),
    isTreeLink: true
  }).add(
    new go.Shape(),
    new go.Shape({ toArrow: 'Triangle', fill: 'white' })
  ),
  
  'Association': new go.Link(linkStyle())
    .add(new go.Shape(), ...makeMultiplicityLabels()),
  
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