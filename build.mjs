import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=p=>fs.readFileSync('src/'+p,'utf8');
const code=['ink','canopy','cuts-upper','cuts-middle','cuts-maple','cuts-lower','lens','valley','clouds','platform','train','fox','birds','leaves','boats','weather','sound','stream','scene'].map(n=>read(n+'.js')).join('\n;\n');
new Function(code);
const picture='data:image/jpeg;base64,'+fs.readFileSync('assets/woodland.jpg').toString('base64');
const html=read('book.html').replace('__STYLE__',()=>read('book.css')).replace('__SCRIPTS__',()=>code.replace('__PICTURE__',picture));
fs.writeFileSync('秋日森林.html',html);
console.log('已生成离线画卷',html.length);
const optical=['lens','clouds','studio'].map(n=>read(n+'.js')).join('\n;\n');
new Function(optical);
const studio=read('studio.html').replace('__SCRIPTS__',()=>optical.replace('__PICTURE__',picture));
fs.writeFileSync('微缩取景台.html',studio);
console.log('已生成微缩取景台',studio.length);
const license='\n<!--\n'+fs.readFileSync('LICENSE','utf8')+'\n-->';
const plot=fs.readFileSync('plotter.html','utf8').replace('</script>',()=>`
const base=atob('${picture.split(',')[1]}');
read(new File([Uint8Array.from(base,ch=>ch.charCodeAt(0))],'woodland.jpg',{type:'image/jpeg'}),false);
</script>`)
for(const [name,data] of [['Autumn',html],['Studio',studio],['Plotter',plot]])fs.writeFileSync(name+'.html',data+license)

fs.mkdirSync('docs',{recursive:true})
for(const [source,output] of [['Autumn.html','index.html'],['Studio.html','studio.html'],['Plotter.html','plotter.html'],['LICENSE','LICENSE.txt']]){
 fs.copyFileSync(source,'docs/'+output)
}
fs.writeFileSync('docs/.nojekyll','')
