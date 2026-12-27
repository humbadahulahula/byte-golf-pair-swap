import fs from"fs"
let n=fs.readdirSync("/input")[0]
fs.writeFileSync("/output/"+n.replace(".in",".out"),(fs.readFileSync("/input/"+n)+"").replace(/(.)(.)/gu,"$2$1"))
