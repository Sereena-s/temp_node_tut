const { readFile, writeFile } = require('fs').promises
// const util = require('util')
// const readFilePromise = util.promisify(readFile)
// const writeFilePromise = util.promisify(writeFile)

const start = async () => {
  try {
    const first = await readFile('./content/first.txt', 'utf8')
    const second = await readFile('./content/second.txt', 'utf8')
    console.log(first, second)
    await writeFile(
      './content/subfolder/test.txt',
      `here is the result: ${first}, ${second}`
    )
  } catch (error) {
    console.log(error)
  }
}

start()

// const getText = (path) => {
//   return new Promise((resolve, reject) => {
//     readFile(path, 'utf8', (err, data) => {
//       if (err) {
//         reject(err) // reject the Promise if there's an error
//       } else {
//         resolve(data) // resolve the Promise with the file content
//       }
//     })
//   })
// }

// Example usage with async/await
// getText('./content/first.txt')
//   .then((result) => console.log(result))
//   .catch((err) => console.log(err))
