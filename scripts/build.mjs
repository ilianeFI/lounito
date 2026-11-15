import {mkdir,copyFile,cp,readdir,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for (const file of await readdir('.')) if(file.endsWith('.html')) await writeFile(`dist/${file}`,(await readFile(file,'utf8')).replace('href="dist/output.css"','href="output.css"'));
for(const dir of ['assets','js']) await cp(dir,`dist/${dir}`,{recursive:true});
for(const file of ['robots.txt','sitemap.xml']) await copyFile(file,`dist/${file}`);
