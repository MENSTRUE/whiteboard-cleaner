export interface CleanResponse {
  mode: string;
  binarize: boolean;
  enhance_contrast: boolean;
  orig_width: number;
  orig_height: number;
  latency_ms: number;
  original_image_b64: string;
  cleaned_image_b64: string;
}
