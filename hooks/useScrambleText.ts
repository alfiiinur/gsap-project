import { useEffect } from "react"; // <-- 1. Ubah impor ini

export function useScrambleText(ref: React.RefObject<HTMLElement>) {
  // 2. Ganti useState menjadi useEffect
  useEffect(() => {
    if (!ref.current) return;

    const text = ref.current;
    const originalText = text.innerText;
    const chars = "!<>-_\\/[]{}—=+*^?#________";
    const duration = 2; // seconds
    const totalFrames = 60 * duration;
    let frame = 0;

    // Variabel untuk menyimpan ID animasi
    let animationFrameId: number;

    const scramble = () => {
      const progress = frame / totalFrames;
      const revealCount = Math.floor(originalText.length * progress);

      const output = originalText.split("").map((char, i) => {
        if (i < revealCount) return originalText[i];
        return chars[Math.floor(Math.random() * chars.length)];
      });

      // Pastikan text.current masih ada
      if (text) {
        text.innerText = output.join("");
      }

      frame++;

      if (frame <= totalFrames) {
        // Simpan ID untuk pembatalan
        animationFrameId = requestAnimationFrame(scramble);
      } else {
        if (text) {
          text.innerText = originalText;
        }
      }
    };

    scramble();

    // 3. (PENTING) Tambahkan fungsi cleanup
    // Ini akan membatalkan animasi jika komponen unmount
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [ref]); // Array dependensi ini sudah benar untuk useEffect
}
