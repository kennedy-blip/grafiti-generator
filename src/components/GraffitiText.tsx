import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';

interface GraffitiTextProps {
  text: string;
  colors: {
    fill: string;
    outline: string;
    highlight: string;
  };
  fontSize?: number;
  style?: 'bubble' | 'cartoon' | 'wild' | '3d';
  animation?: 'none' | 'pulse' | 'bounce' | 'shake';
  dripIntensity?: number;
  texture?: 'spray' | 'smooth' | 'rough' | 'metallic';
}

export interface GraffitiTextHandle {
  download: () => void;
  animate: () => void;
}

export const GraffitiText = forwardRef<GraffitiTextHandle, GraffitiTextProps>(
  ({ 
    text, 
    colors, 
    fontSize = 120, 
    style = 'bubble',
    animation = 'none',
    dripIntensity = 5,
    texture = 'spray'
  }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number | null>(null);
    const frameCount = useRef(0);

    useImperativeHandle(ref, () => ({
      download: () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        // Create a temporary canvas for download
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        if (!tempCtx) return;

        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        
        // Draw white background
        tempCtx.fillStyle = '#ffffff';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        
        // Draw the graffiti
        tempCtx.drawImage(canvas, 0, 0);
        
        const link = document.createElement('a');
        link.download = `${text || 'graffiti'}_${Date.now()}.png`;
        link.href = tempCanvas.toDataURL('image/png');
        link.click();
      },
      animate: () => {
        if (animation === 'none') return;
        frameCount.current = 0;
        const id = requestAnimationFrame(animate);
        animationRef.current = id;
      }
    }));

    const animate = (_timestamp?: number) => {
      frameCount.current += 1;
      if (frameCount.current > 60) {
        animationRef.current = null;
        return;
      }
      
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
      draw();
      
      if (animation !== 'none' && !animationRef.current) {
        const interval = setInterval(() => {
          if (animation === 'pulse' || animation === 'bounce') {
            frameCount.current = 0;
            animate();
          }
        }, animation === 'pulse' ? 2000 : 3000);
        
        return () => clearInterval(interval);
      }
    }, [text, colors, fontSize, style, animation, dripIntensity, texture]);

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas || !text) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = 1200;
      canvas.height = 400;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      
      const x = canvas.width / 2;
      const y = canvas.height / 2;
      
      // Apply animation transforms
      if (animationRef.current && animation !== 'none') {
        applyAnimationTransform(ctx, x, y);
      }
      
      // Set font based on style
      ctx.font = getFont(style, fontSize);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Draw based on style
      switch (style) {
        case 'cartoon':
          drawCartoonStyle(ctx, text, x, y, colors, fontSize);
          break;
        case 'wild':
          drawWildStyle(ctx, text, x, y, colors, fontSize);
          break;
        case '3d':
          draw3DStyle(ctx, text, x, y, colors, fontSize);
          break;
        default:
          drawBubbleStyle(ctx, text, x, y, colors, fontSize);
      }

      // Add spray paint drips
      if (dripIntensity > 0) {
        drawSprayDrips(ctx, text, x, y, fontSize, colors.fill);
      }

      // Add texture
      addTexture(ctx, canvas.width, canvas.height, texture);

      ctx.restore();
    };

    const applyAnimationTransform = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
      const frame = frameCount.current;
      const progress = Math.sin((frame / 60) * Math.PI);
      
      switch (animation) {
        case 'pulse':
          const scale = 1 + progress * 0.1;
          ctx.translate(x, y);
          ctx.scale(scale, scale);
          ctx.translate(-x, -y);
          break;
        case 'bounce':
          const bounce = progress * 15;
          ctx.translate(0, -bounce);
          break;
        case 'shake':
          const shake = Math.sin(frame * 0.5) * 5;
          ctx.translate(shake, 0);
          break;
      }
    };

    const getFont = (style: string, fontSize: number) => {
      const fonts = {
        bubble: `'Comic Sans MS', cursive, sans-serif`,
        cartoon: `'Chalkboard SE', 'Comic Sans MS', cursive, sans-serif`,
        wild: `'Impact', sans-serif`,
        '3d': `'Arial Black', sans-serif`
      };
      return `bold ${fontSize}px ${fonts[style as keyof typeof fonts] || fonts.bubble}`;
    };

    const drawBubbleStyle = (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      colors: any,
      fontSize: number
    ) => {
      // Multiple outlines for depth
      for (let i = 8; i > 0; i--) {
        ctx.strokeStyle = colors.outline;
        ctx.lineWidth = i * 3;
        ctx.strokeText(text, x, y);
      }

      // Gradient fill
      const gradient = createGradient(ctx, x, y, fontSize, colors.fill);
      ctx.fillStyle = gradient;
      ctx.fillText(text, x, y);

      // Highlight
      ctx.fillStyle = colors.highlight;
      ctx.globalAlpha = 0.6;
      ctx.fillText(text, x - 3, y - 3);
      ctx.globalAlpha = 1;
    };

    const drawCartoonStyle = (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      colors: any,
      fontSize: number
    ) => {
      // Thick comic book outline
      ctx.strokeStyle = colors.outline;
      ctx.lineWidth = 12;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, x, y);

      // Main fill
      const gradient = createGradient(ctx, x, y, fontSize, colors.fill);
      ctx.fillStyle = gradient;
      ctx.fillText(text, x, y);

      // Cartoon highlight (top-left)
      ctx.fillStyle = colors.highlight;
      ctx.globalAlpha = 0.7;
      ctx.fillText(text, x - 4, y - 4);
      ctx.globalAlpha = 1;

      // Add cartoon shadow (bottom-right)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillText(text, x + 5, y + 5);

      // Reset to draw main text again
      ctx.fillStyle = gradient;
      ctx.fillText(text, x, y);
    };

    const drawWildStyle = (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      colors: any,
      fontSize: number
    ) => {
      // Jagged wildstyle outline
      ctx.strokeStyle = colors.outline;
      ctx.lineWidth = 15;
      ctx.lineJoin = 'miter';
      
      // Add some randomness to position for wild effect
      for (let i = 0; i < 3; i++) {
        const offsetX = (Math.random() - 0.5) * 5;
        const offsetY = (Math.random() - 0.5) * 5;
        ctx.strokeText(text, x + offsetX, y + offsetY);
      }

      // Neon-like fill
      const gradient = ctx.createLinearGradient(x - 300, y, x + 300, y);
      gradient.addColorStop(0, colors.fill);
      gradient.addColorStop(0.5, adjustBrightness(colors.fill, 40));
      gradient.addColorStop(1, colors.fill);
      
      ctx.fillStyle = gradient;
      ctx.fillText(text, x, y);

      // Glow effect
      ctx.shadowColor = colors.fill;
      ctx.shadowBlur = 20;
      ctx.fillText(text, x, y);
      ctx.shadowBlur = 0;
    };

    const draw3DStyle = (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      colors: any,
      fontSize: number
    ) => {
      // 3D extrusion
      const depth = 8;
      for (let i = depth; i > 0; i--) {
        ctx.fillStyle = adjustBrightness(colors.outline, -i * 5);
        ctx.fillText(text, x + i * 2, y + i * 2);
      }

      // Main face
      const gradient = createGradient(ctx, x, y, fontSize, colors.fill);
      ctx.fillStyle = gradient;
      ctx.fillText(text, x, y);

      // Outline
      ctx.strokeStyle = colors.outline;
      ctx.lineWidth = 5;
      ctx.strokeText(text, x, y);

      // Highlight for 3D effect
      ctx.fillStyle = colors.highlight;
      ctx.globalAlpha = 0.5;
      ctx.fillText(text, x - 2, y - 2);
      ctx.globalAlpha = 1;
    };

    const createGradient = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
      const gradient = ctx.createLinearGradient(x - 200, y - size/2, x + 200, y + size/2);
      gradient.addColorStop(0, adjustBrightness(color, 20));
      gradient.addColorStop(0.5, color);
      gradient.addColorStop(1, adjustBrightness(color, -20));
      return gradient;
    };

    const adjustBrightness = (color: string, percent: number): string => {
      const num = parseInt(color.replace("#", ""), 16);
      const amt = Math.round(2.55 * percent);
      const R = (num >> 16) + amt;
      const G = (num >> 8 & 0x00FF) + amt;
      const B = (num & 0x0000FF) + amt;
      return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    };

    const drawSprayDrips = (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      fontSize: number,
      color: string
    ) => {
      const metrics = ctx.measureText(text);
      const textWidth = metrics.width;
      const dripCount = Math.floor(text.length * (dripIntensity / 2));
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';

      for (let i = 0; i < dripCount; i++) {
        const dripX = x - textWidth / 2 + Math.random() * textWidth;
        const startY = y + fontSize / 2 + Math.random() * 10;
        const dripLength = Math.random() * 40 + 20;
        
        ctx.beginPath();
        ctx.moveTo(dripX, startY);
        ctx.lineTo(dripX + (Math.random() - 0.5) * 6, startY + dripLength);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(dripX + (Math.random() - 0.5) * 6, startY + dripLength + 3, 4, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const addTexture = (
      ctx: CanvasRenderingContext2D, 
      width: number, 
      height: number,
      texture: string
    ) => {
      ctx.save();
      
      switch (texture) {
        case 'smooth':
          ctx.globalAlpha = 0.05;
          break;
        case 'rough':
          ctx.globalAlpha = 0.15;
          break;
        case 'metallic':
          addMetallicTexture(ctx, width, height);
          ctx.restore();
          return;
        default:
          ctx.globalAlpha = 0.1;
      }
      
      for (let i = 0; i < 150; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = Math.random() * 4 + 1;
        
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = Math.random() > 0.5 ? '#000000' : '#ffffff';
        ctx.fill();
      }
      
      ctx.restore();
    };

    const addMetallicTexture = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      gradient.addColorStop(0.5, 'rgba(200, 200, 200, 0.1)');
      gradient.addColorStop(1, 'rgba(100, 100, 100, 0.3)');
      
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    };

    return (
      <canvas
        ref={canvasRef}
        className={`w-full max-w-6xl h-auto bg-transparent ${
          animation !== 'none' ? 'animate-' + animation : ''
        }`}
        style={{ 
          imageRendering: 'crisp-edges',
          filter: texture === 'metallic' ? 'brightness(1.1) contrast(1.2)' : 'none'
        }}
      />
    );
  }
);

GraffitiText.displayName = 'GraffitiText';