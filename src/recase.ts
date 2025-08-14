export interface RecaseOptions {
  exclusions?: {
    fieldName: string;
    preserveChildren?: boolean;
  }[];
  preserveInitialUnderscore?: boolean;
}

export function toSnakeCaseCopy<T extends Record<string, any>>(obj: T, options: RecaseOptions = {}): T {
  return obj;
}