import { chromium } from 'playwright';

export function launch() {
  return chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
}

export function verifyFrame() {
  const canvas = document.querySelector('canvas');
  const gl = canvas.getContext('webgl');
  const pixels = new Uint8Array(canvas.width * canvas.height * 4);
  gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  if (gl.getError() || gl.isContextLost()) throw new Error('WebGL render failed');
  const colors = new Set();
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3]) colors.add((pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]);
    if (colors.size >= 4) return;
  }
  throw new Error('Expected a populated scene, got a blank or flat frame');
}
