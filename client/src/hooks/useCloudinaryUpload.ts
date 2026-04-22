/**
 * useCloudinaryUpload — Cloudinary 画像アップロード用カスタムフック
 *
 * アップロード状態（進捗・ローディング・エラー）を管理し、
 * Toast 通知と連携してユーザーにフィードバックを提供する。
 */
import { useState, useCallback } from "react";
import {
  uploadImage,
  isCloudinaryConfigured,
  type CloudinaryUploadResult,
} from "@/lib/cloudinary";
import { toast } from "sonner";

interface UseCloudinaryUploadOptions {
  /** 保存先フォルダ（例: "albums/album-id"） */
  folder?: string;
  /** アップロード成功時のコールバック */
  onSuccess?: (result: CloudinaryUploadResult) => void;
  /** アップロード失敗時のコールバック */
  onError?: (error: Error) => void;
  /** 最大ファイルサイズ (bytes, デフォルト 10MB) */
  maxFileSize?: number;
  /** 許可する MIME タイプ */
  acceptedTypes?: string[];
}

interface UseCloudinaryUploadReturn {
  /** アップロード実行関数 */
  upload: (file: File) => Promise<CloudinaryUploadResult | null>;
  /** 複数ファイルのアップロード実行関数 */
  uploadMultiple: (files: File[]) => Promise<CloudinaryUploadResult[]>;
  /** アップロード中かどうか */
  isUploading: boolean;
  /** アップロード進捗 (0-100) */
  progress: number;
  /** 最後のエラー */
  error: Error | null;
  /** Cloudinary が設定済みかどうか */
  isConfigured: boolean;
  /** 状態をリセット */
  reset: () => void;
}

const DEFAULT_MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const DEFAULT_ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

export function useCloudinaryUpload(
  options: UseCloudinaryUploadOptions = {}
): UseCloudinaryUploadReturn {
  const {
    folder,
    onSuccess,
    onError,
    maxFileSize = DEFAULT_MAX_FILE_SIZE,
    acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  } = options;

  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Error | null>(null);

  const reset = useCallback(() => {
    setIsUploading(false);
    setProgress(0);
    setError(null);
  }, []);

  const validateFile = useCallback(
    (file: File): string | null => {
      if (!acceptedTypes.includes(file.type)) {
        return `対応していないファイル形式です（${file.type}）。JPEG、PNG、WebP、HEIC に対応しています。`;
      }
      if (file.size > maxFileSize) {
        const maxMB = Math.round(maxFileSize / (1024 * 1024));
        return `ファイルサイズが大きすぎます（上限: ${maxMB}MB）。`;
      }
      return null;
    },
    [acceptedTypes, maxFileSize]
  );

  const upload = useCallback(
    async (file: File): Promise<CloudinaryUploadResult | null> => {
      if (!isCloudinaryConfigured) {
        const err = new Error(
          "Cloudinary が設定されていません。環境変数を確認してください。"
        );
        setError(err);
        toast.error(err.message);
        onError?.(err);
        return null;
      }

      // Validate
      const validationError = validateFile(file);
      if (validationError) {
        const err = new Error(validationError);
        setError(err);
        toast.error(validationError);
        onError?.(err);
        return null;
      }

      setIsUploading(true);
      setProgress(0);
      setError(null);

      try {
        const result = await uploadImage(file, folder, (percent) => {
          setProgress(percent);
        });

        setProgress(100);
        toast.success("画像をアップロードしました。");
        onSuccess?.(result);
        return result;
      } catch (err) {
        const uploadError =
          err instanceof Error ? err : new Error("アップロードに失敗しました。");
        setError(uploadError);
        toast.error(uploadError.message);
        onError?.(uploadError);
        return null;
      } finally {
        setIsUploading(false);
      }
    },
    [folder, onSuccess, onError, validateFile]
  );

  const uploadMultiple = useCallback(
    async (files: File[]): Promise<CloudinaryUploadResult[]> => {
      const results: CloudinaryUploadResult[] = [];

      for (const file of files) {
        const result = await upload(file);
        if (result) {
          results.push(result);
        }
      }

      if (results.length > 0 && results.length === files.length) {
        toast.success(`${results.length}枚の画像をアップロードしました。`);
      } else if (results.length > 0) {
        toast.warning(
          `${files.length}枚中${results.length}枚のアップロードに成功しました。`
        );
      }

      return results;
    },
    [upload]
  );

  return {
    upload,
    uploadMultiple,
    isUploading,
    progress,
    error,
    isConfigured: isCloudinaryConfigured,
    reset,
  };
}
