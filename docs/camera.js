// Pure-Canvas local webcam motion & zone detector (zero server upload, zero CDN dependency)
class CameraMotionEngine {
  constructor(videoEl, motionCanvasEl) {
    this.video = videoEl;
    this.canvas = motionCanvasEl;
    this.ctx = motionCanvasEl.getContext("2d", { willReadFrequently: true });
    this.w = motionCanvasEl.width;
    this.h = motionCanvasEl.height;
    this.prevFrame = null;
    this.stream = null;
    this.active = false;
    this.error = null;
    this.sensitivity = 1.2;
    this.lastMetrics = this._emptyMetrics();
  }

  _emptyMetrics() {
    return {
      overall: 0,
      left: 0,
      right: 0,
      topLeft: 0,
      topRight: 0,
      top: 0,
      center: 0,
      centroidX: 0,
      centroidY: 0,
      ready: false,
    };
  }

  setSensitivity(val) {
    this.sensitivity = Number(val) || 1.2;
  }

  async start() {
    if (this.active && this.stream) return true;
    this.error = null;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.error = "当前浏览器不支持摄像头 API，已切换键鼠体验模式";
      return false;
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
        audio: false,
      });
      this.video.srcObject = this.stream;
      await this.video.play();
      this.prevFrame = null;
      this.active = true;
      return true;
    } catch (err) {
      if (err.name === "NotAllowedError") {
        this.error = "摄像头权限被拒绝，你可以点击右上角重试，或直接用键鼠体验";
      } else if (err.name === "NotFoundError") {
        this.error = "未检测到摄像头设备，已提供键鼠体验模式";
      } else {
        this.error = `摄像头启动失败（${err.name || "未知错误"}），可先用键鼠体验`;
      }
      this.active = false;
      return false;
    }
  }

  stop() {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.video.srcObject = null;
    this.prevFrame = null;
    this.active = false;
  }

  // Returns normalized motion energy per zone (0..1+)
  sample() {
    if (!this.active || this.video.readyState < 2) {
      this.lastMetrics = this._emptyMetrics();
      return this.lastMetrics;
    }

    const w = this.w;
    const h = this.h;

    // Draw mirrored frame into tiny canvas
    this.ctx.save();
    this.ctx.scale(-1, 1);
    this.ctx.drawImage(this.video, -w, 0, w, h);
    this.ctx.restore();

    const data = this.ctx.getImageData(0, 0, w, h).data;
    if (!this.prevFrame) {
      this.prevFrame = new Uint8ClampedArray(data);
      this.lastMetrics = { ...this._emptyMetrics(), ready: true };
      return this.lastMetrics;
    }

    const prev = this.prevFrame;
    const thresh = 22 / this.sensitivity; // pixel luma delta threshold

    let sumAll = 0, cntAll = 0;
    let sumL = 0, cntL = 0;
    let sumR = 0, cntR = 0;
    let sumTL = 0, cntTL = 0;
    let sumTR = 0, cntTR = 0;
    let sumT = 0, cntT = 0;
    let sumC = 0, cntC = 0;
    let weightedX = 0, weightedY = 0, weightSum = 0;

    // Sample every 2nd pixel for effortless 60fps
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const i = (y * w + x) * 4;
        const luma = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        const prevLuma = prev[i] * 0.299 + prev[i + 1] * 0.587 + prev[i + 2] * 0.114;
        const diff = Math.abs(luma - prevLuma);
        const activeVal = diff > thresh ? Math.min(1, (diff - thresh) / 55) : 0;

        sumAll += activeVal;
        cntAll++;

        if (activeVal > 0.08) {
          weightedX += (x / w) * activeVal;
          weightedY += (y / h) * activeVal;
          weightSum += activeVal;
        }

        // Left & Right punch zones
        if (x < w * 0.42 && y > h * 0.18 && y < h * 0.9) {
          sumL += activeVal; cntL++;
        }
        if (x > w * 0.58 && y > h * 0.18 && y < h * 0.9) {
          sumR += activeVal; cntR++;
        }
        // Upper zones for stretching / hands up
        if (y < h * 0.38) {
          sumT += activeVal; cntT++;
          if (x < w * 0.5) { sumTL += activeVal; cntTL++; }
          else { sumTR += activeVal; cntTR++; }
        }
        // Center face/head zone
        if (x > w * 0.3 && x < w * 0.7 && y > h * 0.18 && y < h * 0.68) {
          sumC += activeVal; cntC++;
        }
      }
    }

    // Update previous frame with mild smoothing to reduce sensor flicker
    this.prevFrame.set(data);

    const scale = 3.2 * this.sensitivity;
    const norm = (s, c) => (c > 0 ? Math.min(1.5, (s / c) * scale) : 0);

    this.lastMetrics = {
      overall: norm(sumAll, cntAll),
      left: norm(sumL, cntL),
      right: norm(sumR, cntR),
      topLeft: norm(sumTL, cntTL),
      topRight: norm(sumTR, cntTR),
      top: norm(sumT, cntT),
      center: norm(sumC, cntC),
      centroidX: weightSum > 0.5 ? (weightedX / weightSum) * 2 - 1 : 0,
      centroidY: weightSum > 0.5 ? (weightedY / weightSum) * 2 - 1 : 0,
      ready: true,
    };
    return this.lastMetrics;
  }

  // Draw mirrored live video onto display canvas, or stylized fallback backdrop
  drawVideo(targetCtx, width, height) {
    if (this.active && this.video.readyState >= 2) {
      targetCtx.save();
      targetCtx.scale(-1, 1);
      targetCtx.drawImage(this.video, -width, 0, width, height);
      targetCtx.restore();
      return true;
    }
    // Stylized fallback dark studio background when no camera
    const grad = targetCtx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#151926");
    grad.addColorStop(1, "#0d1018");
    targetCtx.fillStyle = grad;
    targetCtx.fillRect(0, 0, width, height);

    // Subtle grid
    targetCtx.strokeStyle = "rgba(255,255,255,0.045)";
    targetCtx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      targetCtx.beginPath(); targetCtx.moveTo(x, 0); targetCtx.lineTo(x, height); targetCtx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      targetCtx.beginPath(); targetCtx.moveTo(0, y); targetCtx.lineTo(width, y); targetCtx.stroke();
    }

    targetCtx.fillStyle = "rgba(255,255,255,0.38)";
    targetCtx.font = "600 14px -apple-system, PingFang SC, sans-serif";
    targetCtx.textAlign = "center";
    targetCtx.fillText("键鼠体验模式（右上角可随时开启摄像头体感）", width / 2, height - 22);
    return false;
  }
}

window.CameraMotionEngine = CameraMotionEngine;
