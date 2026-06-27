const { createReadStream } = require('fs')

// highWaterMark = size of each chunk that the stream reads.
// default is 64kb
// last buffer =remaining data

const stream = createReadStream('./content/big.txt', {
  highWaterMark: 90000,
  encoding: 'utf8',
})

stream.on('data', (result) => {
  console.log(result)
})

stream.on('error', (err) => {
  console.log(err)
})
const {createReadStream} = require('fs')

// highWaterMark = size of each chunk that the stream reads.
// default is 64kb
// last buffer =remaining data



