const { readFileSync, writeFileSync } = require('fs')

const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

console.log(first, second)

// node will overwrite the file
// writeFileSync('./content/result-sync.txt', `here is the result: ${first}, ${second}`)

// node will append
writeFileSync(
  './content/result-sync.txt',
  `here is the result: ${first}, ${second}`,
  { flag: 'a' }
)
