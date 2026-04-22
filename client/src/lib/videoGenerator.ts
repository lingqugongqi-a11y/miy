/**
 * GIF generation utility for timelapse - Optimized for performance
 * iOS 互換性を確保するため、WebM ではなく GIF 形式を使用
 */

declare global {
  interface Window {
    GIF: any;
  }
}

export interface VideoGeneratorOptions {
  photos: string[]; // Array of photo URLs
  fps?: number; // Frames per second (default: 1)
  duration?: number; // Duration per photo in seconds (default: 1)
}

// Compress image to reduce GIF size and generation time
async function compressImage(url: string, maxWidth: number = 360, maxHeight: number = 640): Promise<HTMLCanvasElement> {
  const img = await loadImage(url);
  
  const canvas = document.createElement("canvas");
  let width = img.width;
  let height = img.height;

  // Calculate scaled dimensions
  const scale = Math.min(maxWidth / width, maxHeight / height);
  if (scale < 1) {
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to get canvas context");
  }

  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

export async function generateVideoFromPhotos(options: VideoGeneratorOptions): Promise<Blob> {
  const { photos, fps = 1, duration = 1 } = options;

  if (photos.length === 0) {
    throw new Error("No photos provided for video generation");
  }

  // Limit to max 30 frames to prevent performance issues
  const maxFrames = 30;
  const framesToUse = photos.slice(0, maxFrames);
  
  // Compress first photo to get dimensions
  const firstCompressed = await compressImage(framesToUse[0]);
  const width = firstCompressed.width;
  const height = firstCompressed.height;

  // Dynamically load gif.js library
  if (!window.GIF) {
    await loadGifLibrary();
  }

  return new Promise((resolve, reject) => {
    // Set timeout to prevent infinite waiting
    const timeoutId = setTimeout(() => {
      reject(new Error("GIF generation timeout - please try with fewer photos"));
    }, 60000); // 60 second timeout

    try {
      const gif = new window.GIF({
        workers: 1,
        quality: 30, // Lower quality for faster generation
        width,
        height,
        workerScript: "https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js",
      });

      // Add each photo to GIF
      (async () => {
        try {
          for (const photoUrl of framesToUse) {
            // Compress image first
            const compressedCanvas = await compressImage(photoUrl, width, height);

            // Add frame to GIF (duration per photo in milliseconds)
            gif.addFrame(compressedCanvas, { delay: duration * 1000 });
          }

          // Finish GIF
          gif.on("finished", function (blob: Blob) {
            clearTimeout(timeoutId);
            resolve(blob);
          });

          gif.on("error", function (error: Error) {
            clearTimeout(timeoutId);
            reject(error);
          });

          gif.render();
        } catch (error) {
          clearTimeout(timeoutId);
          reject(error);
        }
      })();
    } catch (error) {
      clearTimeout(timeoutId);
      reject(error);
    }
  });
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

function loadGifLibrary(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load gif.js library"));
    document.head.appendChild(script);
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
