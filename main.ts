import fs from"fs"
process.stdout.end((fs.readFileSync(0)+"").replace(/(.)(.)/gu,"$2$1"))
