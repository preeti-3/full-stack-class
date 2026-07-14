// for (let i = 1; i < 100; i += 2) {
//     console.log(i)
// }

const num = [10, 2, 3, 4]

const p = new Promise((resolve, reject) => {
    // Do some async task
    setTimeout(() => {
        if (false) {
            resolve('Successful login');
        } else {
            reject('Login failed');
        }
    }, 2000)
})

p.then((res) => {
    console.log(res)
})
    .catch((err) => {
        console.log(err)
    })



  