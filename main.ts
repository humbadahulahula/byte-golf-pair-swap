import{readdirSync as D,readFileSync as F,writeFileSync as G}from"fs"
let n=D("/input")[0]
G("/output/"+n.replace(".in",".out"),(F("/input/"+n)+"").replace(/([^\n])([^\n])/gu,"$2$1"))
