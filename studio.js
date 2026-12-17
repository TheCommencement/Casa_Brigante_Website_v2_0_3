
(() => {
  // Mask the connected studio background only. Keep the original product
  // image and give browsers without canvas access a warm CSS fallback.
  const masks = new Map();
  async function maskFor(img) {
    let source = img;
    if (new URL(img.src).origin !== location.origin) {
      source = new Image();
      source.crossOrigin = 'anonymous';
      source.src = img.src;
      await source.decode();
    }
    const w = source.naturalWidth, h = source.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source,0,0);
    const frame = ctx.getImageData(0,0,w,h);
    const pixels = frame.data;
    const queue = new Uint32Array(w*h), seen = new Uint8Array(w*h);
    let start = 0, end = 0;
    const threshold = /white/i.test(img.alt) ? 251 : 218;
    function visit(i) {
      if (seen[i]) return;
      seen[i] = 1;
      const k = i*4;
      const light = Math.min(pixels[k],pixels[k+1],pixels[k+2]);
      if (pixels[k+3] < 20 || light >= threshold) {
        queue[end++] = i;
        pixels[k+3] = 0;
      }
    }
    for(let x=0;x<w;x++){visit(x);visit(w*(h-1)+x)}
    for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
    while(start<end){
      const i = queue[start++], x = i%w;
      if(x) visit(i-1);
      if(x<w-1) visit(i+1);
      if(i>=w) visit(i-w);
      if(i<w*(h-1)) visit(i+w);
    }
    if(end>w*h*.96) return '';
    for(let k=0;k<pixels.length;k+=4) pixels[k]=pixels[k+1]=pixels[k+2]=255;
    ctx.putImageData(frame,0,0);
    return canvas.toDataURL();
  }
  async function apply(img){
    if(!img.naturalWidth) return;
    if(!masks.has(img.src)) masks.set(img.src,maskFor(img).catch(()=>''));
    const mask=await masks.get(img.src);
    if(!mask) return;
    img.style.webkitMaskImage=img.style.maskImage='url('+mask+')';
    img.style.webkitMaskSize=img.style.maskSize='100% 100%';
    img.dataset.studio='ready';
  }
  document.querySelectorAll('img[data-studio]').forEach(img=>{
    if(img.complete) apply(img);
    else img.addEventListener('load',()=>apply(img),{once:true});
  });
})();
