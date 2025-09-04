export interface Property {
  name: string;
  type: string;
  visibility: 'public' | 'private' | 'protected' | 'package';
  default?: string;
}

export interface Parameter {
  name: string;
  type: string;
}

export interface Method {
  name: string;
  parameters: Parameter[];
  type?: string;
  visibility: 'public' | 'private' | 'protected' | 'package';
}

export interface NodeData {
  key: number;
  name: string;
  properties: Property[];
  methods: Method[];
  loc?: string;
}

export interface LinkData {
  from: number;
  to: number;
  relationship?: string;
  fromMultiplicity?: string;
  toMultiplicity?: string;
}
