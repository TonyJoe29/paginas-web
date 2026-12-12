const sharp=require('sharp')
const fs=require('node:fs')
fs.mkdirSync('img',{recursive:true})
async function run(){
 for(const file of fs.readdirSync('originales').filter(f=>f.endsWith('.png'))){
  const input=sharp('originales/'+file)
  for(const w of [200,640,1120,1672]){
    const info=await input.clone().resize(w).webp({quality:w===200?76:84,effort:5}).toFile('img/'+file.replace('.png','-'+w+'.webp'))
    console.log(file,w,info.height,info.size)
  }
 }
}
run()
