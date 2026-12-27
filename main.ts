import{readdirSync as r,readFileSync as R,writeFileSync as W}from"fs"
let f=r("/input")[0]
W("/output/"+f.replace(".in",".out"),(R("/input/"+f)+"").replace(/([^\n])([^\n])/gu,"$2$1"))
