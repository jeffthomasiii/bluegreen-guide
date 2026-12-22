import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('..'), out=path.resolve('www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
for(const name of fs.readdirSync(root)){
 if(/\.(html|css|js|webmanifest)$/.test(name)&&!['service-worker.js','pwa.js'].includes(name))fs.copyFileSync(path.join(root,name),path.join(out,name));
}
for(const name of ['assets','data','docs','alpha'])fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true});
fs.cpSync('node_modules/leaflet/dist',path.join(out,'leaflet'),{recursive:true});
fs.copyFileSync('native.js',path.join(out,'native.js'));
let html=fs.readFileSync(path.join(out,'index.html'),'utf8');
html=html.replaceAll('https://unpkg.com/leaflet@1.9.4/dist/','leaflet/').replace(/<script src="pwa\.js"><\/script>/,'').replace('<script src="app.js">','<script src="native.js"></script>\n    <script src="app.js">');
fs.writeFileSync(path.join(out,'index.html'),html);
