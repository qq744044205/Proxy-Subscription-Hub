import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
const result=await build({entryPoints:['src/dashboard.js'],bundle:true,minify:true,write:false})
writeFileSync('src/dashboard.generated.js','export default '+JSON.stringify(result.outputFiles[0].text))
