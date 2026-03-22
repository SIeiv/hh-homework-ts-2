export type ImageFormat = "png" | "jpeg" | "webp";

export interface Options {
  scale?: number;
  backgroundColor?: string | null;
  quality?: number;
  format?: ImageFormat;
  useCORS?: boolean;
  width?: number;
  height?: number;
  offset?: {
    x: number;
    y: number;
  };
  onClone?: () => void;
}

declare const DomShot: {
  capture(element: HTMLElement, options?: Options): Promise<string>;

  download(
    element: HTMLElement,
    filename: string,
    options?: Options,
  ): Promise<void>;

  getSupportedFormats(): ImageFormat[];

  version: string;
};

export default DomShot;
