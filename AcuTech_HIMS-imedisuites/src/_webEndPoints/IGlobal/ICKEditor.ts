// Define interfaces for CKEditor document model

interface Position {
  root: string;
  path: number[];
  stickiness: string;
}

interface Node {
  name: string;
  children?: Node[];
  data?: string;
}

interface InsertOperation {
  baseVersion: number;
  position: Position;
  nodes: Node[];
  shouldReceiveAttributes: boolean;
  __className: string;
}

interface Operation {
  type: string;
  position: Position;
  name: string;
  attributes: Record<string, any>;
  length: number;
}

interface Change {
  type: string;
  position: Position;
  name: string;
  attributes: Record<string, any>;
  length: number;
}

interface Document {
  model: any; // Replace with the actual type for engine.model.Model
  history: {
    _operations: InsertOperation[];
    _undoPairs: Record<string, any>;
    _undoneOperations: Record<string, any>;
    _baseVersionToOperationIndex: Record<string, any>;
    _version: number;
    _gaps: Record<string, any>;
  };
  selection: any; // Replace with the actual type for engine.model.DocumentSelection
  roots: {
    _items: string[];
    _itemMap: Record<string, any>;
    _idProperty: string;
    _bindToExternalToInternalMap: Record<string, any>;
    _bindToInternalToExternalMap: Record<string, any>;
    _skippedIndexesFromExternal: any[];
  };
  differ: {
    _changesInElement: Record<string, any>;
    _elementSnapshots: Record<string, any>;
    _changedMarkers: Record<string, any>;
    _changedRoots: Record<string, any>;
    _changeCount: number;
    _cachedChanges: any;
    _cachedChangesWithGraveyard: Change[];
    _refreshedItems: Record<string, any>;
    _markerCollection: {
      _markers: Record<string, any>;
    };
  };
  isReadOnly: boolean;
  _postFixers: Record<string, any>;
  _hasSelectionChangedFromTheLastChangeBlock: boolean;
}

interface Schema {
  _sourceDefinitions: Record<string, any>;
  _attributeProperties: Record<string, any>;
  _compiledDefinitions: Record<string, any>;
}

interface CKEditorDocument {
  markers: {
    _markers: Record<string, any>;
  };
  document: Document;
  schema: Schema;
  _pendingChanges: any[];
  _currentWriter: any; // Replace with the actual type for the writer
}
