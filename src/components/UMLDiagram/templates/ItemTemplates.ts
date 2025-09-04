import * as go from 'gojs';

export const convertVisibility = (v: string): string => {
  switch (v) {
    case 'public': return '+';
    case 'private': return '-';
    case 'protected': return '#';
    case 'package': return '~';
    default: return v;
  }
};

export const propertyTemplate = new go.Panel('Horizontal')
  .add(
    new go.TextBlock({ isMultiline: false, editable: false, width: 12 })
      .bind('text', 'visibility', convertVisibility),
    new go.TextBlock({ isMultiline: false, editable: true })
      .bindTwoWay('text', 'name')
      .bind('isUnderline', 'scope', (s: string) => s[0] === 'c'),
    new go.TextBlock('')
      .bind('text', 'type', (t: string) => t ? ': ' : ''),
    new go.TextBlock({ isMultiline: false, editable: true })
      .bindTwoWay('text', 'type'),
    new go.TextBlock({ isMultiline: false, editable: false })
      .bind('text', 'default', (s: string) => s ? ' = ' + s : '')
  );

export const methodTemplate = new go.Panel('Horizontal')
  .add(
    new go.TextBlock({ isMultiline: false, editable: false, width: 12 })
      .bind('text', 'visibility', convertVisibility),
    new go.TextBlock({ isMultiline: false, editable: true })
      .bindTwoWay('text', 'name')
      .bind('isUnderline', 'scope', (s: string) => s[0] === 'c'),
    new go.TextBlock('()')
      .bind('text', 'parameters', (parr: Array<{name: string, type: string}>) => {
        let s = '(';
        for (let i = 0; i < parr.length; i++) {
          const param = parr[i];
          if (i > 0) s += ', ';
          s += param.name + ': ' + param.type;
        }
        return s + ')';
      }),
    new go.TextBlock('')
      .bind('text', 'type', (t: string) => t ? ': ' : ''),
    new go.TextBlock({ isMultiline: false, editable: true })
      .bindTwoWay('text', 'type')
  );