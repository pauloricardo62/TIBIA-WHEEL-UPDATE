/* 
 * This file is part of Tibia Wheel.
 * Copyright (c) 2022 Maciej Sopyło
 * 
 * Tibia Wheel is free software: you can redistribute it and/or modify  
 * it under the terms of the GNU General Public License as published by  
 * the Free Software Foundation, version 3.
 *
 * Tibia Wheel is distributed in the hope that it will be useful, but 
 * WITHOUT ANY WARRANTY; without even the implied warranty of 
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU 
 * General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License 
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */

const colorsFill = [
  '#b12a3d',
  '#b129a9',
  '#29a178',
  '#7b9b26',
];

const colorsAvailable = [
  '#7a2430',
  '#7a2374',
  '#236f55',
  '#576b21',
];

registerPaint('sliceFill', class {
  static get contextOptions() {
    return {
      alpha: true,
    };
  }

  static get inputProperties() {
    return new Array(36).fill('').map((_, i) => `--perk-${i}-progress`);
  }

  slicesPerRadius = [
    4,
    8,
    12,
    8,
    4,
  ];

  angleToQuad(angle: number): number {
    // add 1e-11 to remove division error
    const q = angle / Math.PI + 1e-11;
    if (q >= 1.5) return 0;
    if (q < 0.5) return 1;
    if (q < 1) return 2;
    return 3;
  }

  paint(ctx: CanvasRenderingContext2D, size: any, props: any) {
    const c = size.width / 2;
    let i = 36;
    const drawSlice = (start: number, end: number, r: number) => {
      i--;
      const progress = Number(props.get(`--perk-${i}-progress`));

      if (progress < 0) {
        return;
      }

      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.fillStyle = colorsAvailable[this.angleToQuad(start)];
      ctx.moveTo(c, c);
      ctx.arc(c, c, r * 52 + 50, start, end);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.fillStyle = colorsFill[this.angleToQuad(start)];
      ctx.moveTo(c, c);
      ctx.arc(c, c, r * 52 + (50 * progress), start, end);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 1.0;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.moveTo(c, c);
      ctx.arc(c, c, r * 52, start - 0.25, end + 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }

    for (let r = 4; r >= 0; r--) {
      const slice = Math.PI * 2 / this.slicesPerRadius[r];
      for (let a = Math.PI * 2 - slice; a >= -1e-11; a -= slice) {
        drawSlice(a, a + slice, r);
      }
    }
  }
});

registerPaint('revelationBalls', class {
  static get contextOptions() {
    return { alpha: true };
  }

  static get inputProperties() {
    return [ '--angle', '--color', '--progress' ];
  }

  paint(ctx: CanvasRenderingContext2D, geometry: any, props: any) {
    const angle = Number(props.get('--angle')) * Math.PI;
    const color = Number(props.get('--color'));
    const progress = Number(props.get('--progress'));
    ctx.save();
    ctx.translate(geometry.width / 2, geometry.height / 2);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.75;

    ctx.fillStyle = colorsFill[color];
    ctx.fillRect(-38, -12, 8, 8);
    ctx.fillRect(-26, -26, 8, 8);
    ctx.fillRect(-12, -38, 8, 8);

    ctx.fillStyle = colorsAvailable[color];
    ctx.arc(-48, -48, 23, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
    const percentage = Math.PI * 2 * progress;
    ctx.fillStyle = colorsFill[color];
    ctx.beginPath();
    ctx.moveTo(-48, -48);
    
    ctx.arc(-48, -48, 23, -angle - Math.PI / 2, percentage - angle - Math.PI / 2);
    ctx.moveTo(-48, -48);
    ctx.fill();

    ctx.restore();
  }
});