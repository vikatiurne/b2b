export interface SanityReference {
  _ref: string;
  _type: 'reference';
}

export interface SanityImageAsset {
  _id: string;
  _type: 'sanity.imageAsset';
  url: string;
  metadata: {
    dimensions: {
      width: number;
      height: number;
      aspectRatio: number;
    };
    lqip?: string;  
    palette?: {
      dominant: { background: string; foreground: string };
    };
  };
}

export interface SanityImageCrop {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface SanityImageHotspot {
  x: number;
  y: number;
  height: number;
  width: number;
}

export interface SanityImage {
  _type: 'image';
  asset: SanityReference | SanityImageAsset;
  alt?: string;
  caption?: string;
  crop?: SanityImageCrop;
  hotspot?: SanityImageHotspot;
}