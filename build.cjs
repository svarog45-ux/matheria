// Rebuild the standalone index.html from the editable template and ordered scripts.
const fs=require('node:fs'),path=require('node:path');const base=__dirname;
let source=fs.readFileSync(path.join(base,'index.template.html'),'utf8');let count=0;
source=source.replace(/<script src="\.\/js\/([a-z0-9-]+\.js)"><\/script>/g,(_,name)=>{count++;return '<script>\n'+fs.readFileSync(path.join(base,'js',name),'utf8')+'\n</script>'});
if(count!==19)throw Error('Expected 19 scripts, got '+count);
source=source.replace('<!-- STYLE74 -->','<style>\n'+fs.readFileSync(path.join(base,'style74.css'),'utf8')+'\n</style>');fs.writeFileSync(path.join(base,'index.html'),source);console.log('index.html rebuilt from 19 source files');
