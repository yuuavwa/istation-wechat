
const fontSize = 16;
const color = 'red';
const lineWidth = 2;

export const drawBoxes = (ctx, detectedObjects) => {
  if (!ctx || !detectedObjects) {
    return false;
  }

  const minScore = 0.3

  ctx.font = fontSize;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;

  detectedObjects.forEach(detectedObject => {
    if (detectedObject.score >= minScore) {
      // ctx.strokeRect(100,100,100,100);
      ctx.strokeRect(...(detectedObject.bbox));
      // console.log(ctx);
      ctx.fillStyle = color;
      ctx.fillText(detectedObject['class'], detectedObject.bbox[0], detectedObject.bbox[1] - 5);
    }
  });

  // ctx.draw();
  return true;
};