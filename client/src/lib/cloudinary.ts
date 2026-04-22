/**
 * Cloudinary Integration
 *
 * Firebase Storage の代替として Cloudinary を使用。
 * フロントエンドから直接 Unsigned Upload を行い、
 * 画像の保存・URL取得・変換（リサイズ・フォーマット等）を実現する。
 *
 * 必要な環境変数:
 *   VITE_CLOUDINARY_CLOUD_NAME   — Cloudinary の Cloud Name
 *   VITE_CLOUDINARY_UPLOAD_PRESET — Unsigned Upload Preset 名
 */

// ── Configuration ─────────────────────────────────────────────────

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "";
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "";

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

// ── Types ─────────────────────────────────────────────────────────

export interface CloudinaryUploadResult {
  /** Cloudinary が返す一意の public_id */
  publicId: string;
  /** 元画像の URL（変換なし） */
  secureUrl: string;
  /** 画像幅 (px) */
  width: number;
  /** 画像高さ (px) */
  height: number;
  /** ファイルサイズ (bytes) */
  bytes: number;
  /** MIME タイプ */
  format: string;
  /** 作成日時 */
  createdAt: string;
}

export interface CloudinaryTransformOptions {
  /** 幅 (px) */
  width?: number;
  /** 高さ (px) */
  height?: number;
  /** クロップモード */
  crop?: "fill" | "fit" | "limit" | "thumb" | "scale";
  /** 画質 (1-100 or "auto") */
  quality?: number | "auto";
  /** 出力フォーマット */
  format?: "webp" | "avif" | "jpg" | "png" | "auto";
  /** 重力（顔検出等） */
  gravity?: "auto" | "face" | "center";
}

// ── Upload Function ───────────────────────────────────────────────

/**
 * Cloudinary に画像をアップロードする（Unsigned Upload）。
 *
 * @param file - アップロードする File オブジェクト
 * @param folder - 保存先フォルダ（例: "albums/album-id"）
 * @param onProgress - アップロード進捗コールバック (0-100)
 * @returns CloudinaryUploadResult
 */
export async function uploadImage(
  file: File,
  folder?: string,
  onProgress?: (percent: number) => void
): Promise<CloudinaryUploadResult> {
  if (!isCloudinaryConfigured) {
    throw new Error(
      "Cloudinary が設定されていません。環境変数 VITE_CLOUDINARY_CLOUD_NAME と VITE_CLOUDINARY_UPLOAD_PRESET を設定してください。"
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  if (folder) {
    formData.append("folder", folder);
  }

  // タイムスタンプをファイル名に含めて一意性を確保
  const timestamp = Date.now().toString();
  formData.append("timestamp", timestamp);

  return new Promise<CloudinaryUploadResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", UPLOAD_URL);

    // Progress tracking
    if (onProgress) {
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      });
    }

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve({
            publicId: data.public_id,
            secureUrl: data.secure_url,
            width: data.width,
            height: data.height,
            bytes: data.bytes,
            format: data.format,
            createdAt: data.created_at,
          });
        } catch {
          reject(new Error("Cloudinary レスポンスの解析に失敗しました。"));
        }
      } else {
        let errorMessage = "画像のアップロードに失敗しました。";
        try {
          const errorData = JSON.parse(xhr.responseText);
          if (errorData.error?.message) {
            errorMessage = errorData.error.message;
          }
        } catch {
          // ignore parse error
        }
        reject(new Error(errorMessage));
      }
    });

    xhr.addEventListener("error", () => {
      reject(new Error("ネットワークエラーが発生しました。接続を確認してください。"));
    });

    xhr.addEventListener("abort", () => {
      reject(new Error("アップロードがキャンセルされました。"));
    });

    xhr.send(formData);
  });
}

// ── URL Builder (Transformation) ──────────────────────────────────

/**
 * Cloudinary の Transformation URL を生成する。
 * publicId から最適化された画像 URL を構築。
 *
 * @param publicId - Cloudinary の public_id
 * @param options - 変換オプション
 * @returns 変換済み画像 URL
 */
export function buildImageUrl(
  publicId: string,
  options: CloudinaryTransformOptions = {}
): string {
  if (!CLOUD_NAME) return "";

  const transforms: string[] = [];

  if (options.width) transforms.push(`w_${options.width}`);
  if (options.height) transforms.push(`h_${options.height}`);
  if (options.crop) transforms.push(`c_${options.crop}`);
  if (options.quality) transforms.push(`q_${options.quality}`);
  if (options.format) transforms.push(`f_${options.format}`);
  if (options.gravity) transforms.push(`g_${options.gravity}`);

  const transformStr = transforms.length > 0 ? transforms.join(",") + "/" : "";

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformStr}${publicId}`;
}

/**
 * サムネイル URL を生成するショートカット。
 *
 * @param publicId - Cloudinary の public_id
 * @param size - サムネイルサイズ (px, デフォルト 300)
 * @returns サムネイル URL
 */
export function buildThumbnailUrl(publicId: string, size = 300): string {
  return buildImageUrl(publicId, {
    width: size,
    height: size,
    crop: "fill",
    gravity: "auto",
    quality: "auto",
    format: "webp",
  });
}

/**
 * フルサイズ最適化 URL を生成するショートカット。
 *
 * @param publicId - Cloudinary の public_id
 * @param maxWidth - 最大幅 (px, デフォルト 1600)
 * @returns 最適化済み URL
 */
export function buildOptimizedUrl(publicId: string, maxWidth = 1600): string {
  return buildImageUrl(publicId, {
    width: maxWidth,
    crop: "limit",
    quality: "auto",
    format: "webp",
  });
}

// ── Delete Function (requires signed request — for future backend) ──

/**
 * 注意: Cloudinary の画像削除は Signed Request が必要なため、
 * フロントエンドから直接実行できません。
 * 将来的にバックエンド API を経由して実装する想定です。
 *
 * 現時点では、Cloudinary ダッシュボードから手動削除するか、
 * Auto-delete 設定を利用してください。
 */
export function deleteImage(_publicId: string): Promise<void> {
  console.warn(
    "Cloudinary の画像削除はバックエンド経由で実装する必要があります。"
  );
  return Promise.resolve();
}
