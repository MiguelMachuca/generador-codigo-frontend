import type { NodeData, LinkData } from '../types/diagramTypes';

export const nodeData: NodeData[] = [
  {
    key: 1,
    name: 'BankAccount',
    properties: [
      { name: 'owner', type: 'String', visibility: 'public' },
      { name: 'balance', type: 'Currency', visibility: 'public', default: '0' }
    ],
    methods: [
      { name: 'deposit', parameters: [{ name: 'amount', type: 'Currency' }], visibility: 'public' },
      { name: 'withdraw', parameters: [{ name: 'amount', type: 'Currency' }], visibility: 'public' }
    ]
  },
  {
    key: 11,
    name: 'Person',
    properties: [
      { name: 'name', type: 'String', visibility: 'public' },
      { name: 'birth', type: 'Date', visibility: 'protected' }
    ],
    methods: [
      { name: 'getCurrentAge', type: 'int', visibility: 'public' }
    ]
  },
  {
    key: 12,
    name: 'Student',
    properties: [
      { name: 'classes', type: 'List<Course>', visibility: 'public' }
    ],
    methods: [
      { name: 'attend', parameters: [{ name: 'class', type: 'Course' }], visibility: 'private' },
      { name: 'sleep', visibility: 'private' }
    ]
  },
  {
    key: 13,
    name: 'Professor',
    properties: [
      { name: 'classes', type: 'List<Course>', visibility: 'public' }
    ],
    methods: [
      { name: 'teach', parameters: [{ name: 'class', type: 'Course' }], visibility: 'private' }
    ]
  },
  {
    key: 14,
    name: 'Course',
    properties: [
      { name: 'name', type: 'String', visibility: 'public' },
      { name: 'description', type: 'String', visibility: 'public' },
      { name: 'professor', type: 'Professor', visibility: 'public' },
      { name: 'location', type: 'String', visibility: 'public' },
      { name: 'times', type: 'List<Time>', visibility: 'public' },
      { name: 'prerequisites', type: 'List<Course>', visibility: 'public' },
      { name: 'students', type: 'List<Student>', visibility: 'public' }
    ],
    methods: []
  }
];

export const linkData: LinkData[] = [
  { from: 12, to: 11 },
  { from: 13, to: 11 },
  { from: 14, to: 13, relationship: 'Association' },

    // Nuevas relaciones que puedes agregar:
  { from: 14, to: 12, relationship: 'Association' }, // Course → Student (asociación)
  { from: 1, to: 11, relationship: 'Dependency' }, // BankAccount → Person (dependencia)
  { from: 13, to: 14, relationship: 'Composition' }, // Professor → Course (composición)
  { from: 12, to: 14, relationship: 'Aggregation' } // Student → Course (agregación)
];