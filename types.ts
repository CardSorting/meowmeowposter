
export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
  analysisText?: string;
  logicGraph?: {
    nodes: { id: string; label: string; type: string }[];
    links: { source: string; target: string; relationship: string }[];
  };
}

export interface ApiError {
  message: string;
  code?: string;
}
