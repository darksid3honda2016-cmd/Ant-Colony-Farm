// Copies the web game into app/ for the PC build, swapping the three.js CDN link for a bundled offline copy.
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8')
  .replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="three.min.js"></script>')
  .replace('Ant Farm Simulator · version ${VERSION} · December 2026</p>','Ant Farm Simulator · PC Edition · version ${VERSION} · December 2026. Press F11 for full screen.</p>');
fs.writeFileSync(path.join(__dirname,'app','index.html'),src);
fs.copyFileSync(require.resolve('three/build/three.min.js'),path.join(__dirname,'app','three.min.js'));
console.log('PC app files prepared.');
