//import PI from './Constants.js'

// import PI from "./Constants.js"
// const Constants = require('./Constants');

// console.log("This is first NodeJS App!")
// console.log(`V8 version: ${process.versions.v8}`)
// console.error("FileName:  This is an error: Please fix it!")
// console.log("PI value is: ", Constants)

// const fs = require('fs')
// const http = require('http')
// const EventEmitter = require('events')
// const emitter = new EventEmitter()
// const path = require('path')
// const PORT = 8080

// emitter.on("Message", (message) =>{
//         console.log("I have received an event: ", message)
//         // result.end("Event received: Message:", message)
//     })

// emitter.on("Test", (mesg) => {
//     console.log("Test event: ", mesg)
// })
// console.log(path.basename('C:\\Users\\SkillVersePC\\Documents\\BatchCode\\FullStackApp-PTP\\PTPJan26-react\\html-css\\index1.html'))
// const myServer = http.createServer((requestParam, result) => 
// {
//     // console.log("requestParam: ", requestParam)
//     // result.end('Hello, your server is created now!')
//     // setTimeout(() => {
//     //     emitter.emit("Message", "Hello Event, this is a Trigger")
//     //     result.end("Triggered now")
//     // }, 5000);

//     // setTimeout(() => {
//     //     emitter.emit("Test", "This is a Test event!")
//     // }, 2000);

//     result.end(path.basename('C:\\Users\\SkillVersePC\\Documents\\BatchCode\\FullStackApp-PTP\\PTPJan26-react\\html-css\\index1.html'))

//     // fs.readFile('test.txt', 'utf8', (err, data) => {
//     //     if (err) 
//     //     {
//     //         console.log("--------------")
//     //         throw err;
//     //     }
//     //     console.log("============--============")
//     //     console.log(data)
//     //     result.end(data)
//     //     console.log("============--============")
//     // })

    
// })

// myServer.listen(PORT, () => {
//     console.log('Lucas, your server is running on port '+PORT)
// })



//listener of the event Message


//Triggering the even


// const util =require('util')
// const text=util.format('Hello %s', 'Lucas')
// console.log(text)

// const os=require('os');
// console.log(os.platform());
// console.log(os.freemem());
// console.log(os.arch());
// console.log(os.cpus())
// console.log(os.uptime())

// const crypto= require('crypto');
// const hash= crypto.createHash('sha256');
// const result= hash.update('Hello, Mahima Bhardwaj').digest('hex');
// console.log(result);

//aes 256

// const {add, myText} = require('./myModule')
// console.log("Text from module: ", myText)
// console.log(add(2, 3))

/*
A.B.C
A = Major version
B = Patch
C = Minor fixes / Minor features / Bug fixes

0.0.0 -> 0.0.1 => Bumping up the version
5.4.1 -> 5.3.9 X not allowed

*/

// const http = require('http');
// const PORT = 3000

// const server = http.createServer((request, response)=>
// {
//    response.writeHead(200, {'Content-Type':'Text/plain'});
//    response.end("Hello world");
// })
// console.log("port ",PORT)
// server.listen(PORT, '127.0.0.1');

// console.log('Start');
// setImmediate(() => {
//    console.log('Immediate callback');
// });
// console.log('End');

// setImmediate(() => {
//   console.log("setImmediate is called");
// })
// Promise
//     .resolve("Promise is resolved")
//     .then(console.log)
// setTimeout(() => {
//   console.log("Time function is called");
// }, 0)
// process.nextTick(() => {
//   console.log("Process.nextTick");
// });

// function myFunction() 
// {
//   console.log("Starting a task...");
//   // Simulate a long-running task (blocking)
//   let sum = 0;
//   for (let i = 0; i < 1000000000; i++) 
//   { // A big loop!
//       sum += i;
//   }
//   console.log("Task finished!");
//   return sum;
// }
// console.log("Before the function call");
// let result = myFunction() 
// console.log("After the function call");
// console.log("Result:", result);

// const fs = require('fs')
// const http = require('http')

// http.createServer((req, res) => 
// {
//   console.log("Starrting to read!")
//   const data = fs.readFileSync('test.txt', 'utf8'); // Blocking!
//   console.log("Finished reading!")
//   res.end(data);
// }).listen(3000);
// console.log("Server running at http://localhost:3000/");

// function myFunction() 
// {
//   console.log("Starting a task...");
//   // Non-blocking I/O operation (file read)
//   const fs = require('fs');
//   fs.readFile('test.txt', 'utf8', (err, data) => 
//     {
//       if (err) 
//       {
//           console.error("Error reading file");
//           return;
//       }
//       console.log("Task finished!");
//       console.log("File content:", data);
//     });
//   console.log("Done triggering the file read!")
// }
// console.log("Before the function call");
// myFunction();


// const http = require('http');
// const fs = require('fs');
// http.createServer((req, res) => 
// {
//   console.log("Server started, file reading in progress now->")
//   fs.readFile('test.txt', 'utf8', (err, data) => 
//   { // Non-blocking!
//       if (err) 
//       {
//           res.writeHead(500);
//           res.end("Error reading file");
//           return;
//       }
//       res.end(data);
//   })
//   console.log("File reading triggered!")
// }).listen(3000);
// console.log("Server running at http://localhost:3000/");


// arr = ["Skill", "Skill", "pop", "Skill"]
// console.log("calling")
// let value = arr.filter(function (element) 
//   {
//     if (element != "pop")
//       return element
// })
// console.log("called")
// console.log(value)

// const multiplication = (numberOne, numberTwo) => 
// {
//   return new Promise((resolve, reject) => 
//   {
//       setTimeout(() => 
//       {
//         if (numberOne < 0 || numberTwo < 0) 
//         {
//             return reject("Only positive numbers allowed");
//         }
//         resolve(numberOne * numberTwo);
//       }, 1000);
//   });
// };
// multiplication(5, 3)      // Call for positive numbers
//     .then((product) => 
//       {
//         console.log("The product is:", product);
//       })
//     .catch((error) => 
//       {
//         console.log(error);
//       });
// multiplication(5, -3)     // Call for negative numbers
//     .then((product) => 
//       {
//         console.log("The product is:", product);
//       })
//     .catch((error) => 
//       {
//         console.log(error);
//       });

// function resolveLater() 
// {
//     return new Promise((resolve) => 
//     {
//         setTimeout(() => 
//         {
//             resolve('SkillVerse');
//         }, 2000)
//     })
// }
// async function waitForSkilVerse() 
// {
//     console.log('calling')
//     const result = await resolveLater()
//     console.log(result)
// }
// waitForSkilVerse()
// const EventEmitter = require('events')
// class MyEmitter extends EventEmitter 
// {
// }
// const myEmitter = new MyEmitter();

// myEmitter.on("dataReceived",(data) => 
// { // More descriptive event name
//   console.log("Data received:", data);
// });

// myEmitter.emit("dataReceived", 
// {
//   message : "Hello from event emitter!"
// }); // Pass data with the event

// myEmitter.emit("dataReceived", 
// {
//   message : "Another message!"
// })

// Callback function to process user data
// function process(data, callback) 
// {
//    console.log("Processing user data:", data);
//    callback();
// }
// // Function to fetch user data with a callback
// function fetch(callback) 
// {
//    // Simulating an API request
//    const user = { id: 1, name: "Pushkar" };
//    callback(user);
// }
// // Using the callback
// fetch((data) => 
//   {
//    process(data, () => 
//     {
//      console.log("User data processed successfully.");
//     });
//   })

// function fetch(user) {
//    // Simulating an API request
//    return new Promise((resolve, reject) => {
//        if (Object.keys(user).length) {
//            resolve(user);
//        } else {
//            reject("Error fetching user data.");
//        }
//    });
// }
// // Using the Promise
// const user = { id: 1, name: "Pushkar" };
// fetch(user)
//    .then((data) => {
//        console.log("Processing user data:", data);
//        console.log("User data processed successfully.");
//        console.log("----------------------------------")
//    })
//    .catch((error) => {
//        console.error("Error:", error);
//        console.log("----------------------------------")
//    });

// const user1 = {}
// // var user1
// fetch(user1)
//    .then((data) => {
//        console.log("Processing user data:", data);
//        console.log("User data processed successfully.");
//        console.log("----------------------------------")
//    })
//    .catch((error) => {
//        console.error("Error:", error);
//        console.log("----------------------------------")
//    });

// const callback = (resolve) => 
//   {
//        resolve(user);
//    }

// async function fetch() 
// {
//    // Simulating an API request
//    const user = { id: 1, name: "Pushkar" };
//    return new Promise(callback)
// }
// // Function to process user data using Async/Await
// async function process() 
// {
//    try 
//    {
//        const data = await fetch();
//        console.log("Processing user data:", data);
//        console.log("User data processed successfully.");
//    } 
//    catch (error) 
//    {
//        console.error("Error:", error);
//    }
// }
// // Using Async/Await
// process()

// getUser(userId, (err, user) => 
// {
//     if (err) 
//       return handleError(err);
//     getOrders(user.id, (err, orders) => 
//     {
//         if (err) return handleError(err);
//         processOrders(orders, (err) => 
//         {
//             if (err) return handleError(err);
//             console.log('All done!');
//         });
//     });
// });
// const fs = require('fs')
// const readStream = fs.createReadStream(__dirname+'/test.txt', 'utf-8');
// const writeStream = fs.createWriteStream(__dirname+'/result.txt');
// readStream.on('data', (chunk) =>
// {
//    console.log('New data received')
//    console.log(chunk)
//     writeStream.write(chunk)
// })
// readStream.on('end', () => {
//   console.log("=============================")
//   console.log("Read stream is completed now!")
// })

// writeStream.on('finish', ()=>{
//     console.log("=============================")
//     console.log("Write stream is completed now!")
//     console.log("=============================")
//   })

// const readStream = fs.createReadStream(__dirname+'/test.txt', 'utf-8');
// const writeStream = fs.createWriteStream(__dirname+'/write-me.txt')
// readStream.pipe(writeStream)
// const http = require('http')
// const fs = require('fs')
// const server = http.createServer((request, response)=>
// {
//     console.log("URL parmas:", request.url)
//     if(request.url === '/home')
//     {
//         response.writeHead(200, {'Content-Type':'text/html'})
//         fs.createReadStream(__dirname + '/home.html', 'utf-8').pipe(response)
//     }
//     else if(request.url === '/profile')
//     {
//         response.writeHead(200, {'Content-Type':'text/html'})
//         fs.createReadStream(__dirname + '/profile.html', 'utf-8').pipe(response)
//     }
//     else if(request.url === '/login')
//     {
//         response.writeHead(200, {'Content-Type':'text/html'})
//         fs.createReadStream(__dirname + '/login.html', 'utf-8').pipe(response)
//     }
//     else
//     {
//         response.writeHead(200, {'Content-Type':'text/html'})
//         fs.createReadStream(__dirname + '/test.html', 'utf-8').pipe(response)
//     }
// })
// server.listen(3000, '127.0.0.1')

// const http = require('http')
// const url = require('url')
// http.createServer((req, res) => {
//     const q = url.parse(req.url, true).query
//     console.log("Q: ", q)
//     console.log("Q: ", q.json)
//     let contentType = 'text/html'
//     if (q.json === 'true') 
//     {
//         contentType = 'application/json'
//     }
//     res.writeHead(200, { 'Content-Type': contentType })
//     if (contentType === 'text/html') 
//     {
//         res.write('<html><body><h1>Hello, World!</h1></body></html>');
//     } 
//     else 
//     {
//         res.write(JSON.stringify({ message: 'Hello, World!' }));
//     }
//     res.end();
// }).listen(3000, () => 
// {
//     console.log('Server running at http://localhost:3000/');
// })

// const http = require('http')
// const url = require('url')
// http.createServer(function (req, res) 
// {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     var q = url.parse(req.url, true).query; 
//     // Parse the query string
//     var txt = q.year + " " + q.month; 
//     // Get year and month from query string
//     res.end(txt); // Display the result
// }).listen(3000, () => {
//     console.log('Server running at http://localhost:3000/');
// });

const express = require('express')
const app = express()
const PORT = 3000
const url = require('url')

// app.get('/test/abc', (req, res) => 
// {
//     res.send('Hello, World!')
// })

// app.get('/abc', (req, res) => 
// {
//     res.send('ABC called!')
// })

// app.get('/html', (req, res) => 
// {
//     res.send('<h1>Hello, SkillVerse!</h1><p>This is your simple Express server.</p>')
// })

app.post('/product', (request, result)=>{
    result.send("Testing the post request")
})

let productArray = [
    {
        id: 1,
        title: "Product title 1",
        description: "alweuf awhegdf liajkwdbl iawejbfhljakhwbev ljwheb aljwghb",
        price: 1200
    },
    {
        id: 2,
        title: "Product title 2",
        description: "alweuf awhegdf liajkwdbl iawejbfhljakhwbev ljwheb aljwghb",
        price: 2200
    },
    {
        id: 3,
        title: "Product title 3",
        description: "alweuf awhegdf liajkwdbl iawejbfhljakhwbev ljwheb aljwghb",
        price: 120
    },
    {
        id: 4,
        title: "Product title 4",
        description: "alweuf awhegdf liajkwdbl iawejbfhljakhwbev ljwheb aljwghb",
        price: 100
    },
    {
        id: 5,
        title: "Product title 5",
        description: "alweuf awhegdf liajkwdbl iawejbfhljakhwbev ljwheb aljwghb",
        price: 3200
    }
]
//Query parameters
app.get('/product', (request, result)=>{
    let query = url.parse(request.url, true).query
    console.log(query.id)
    if(query.id)
    {
        var tempProductArray = productArray.filter((product) =>{
            if(product.id == query.id)
                return true
            else
                return false
        })
    }
    else
        var tempProductArray = productArray
    result.writeHead(200, { 'Content-Type': 'application/json' })
    result.write(JSON.stringify(tempProductArray))
    result.end()

})
//Rout Parameters
app.get('/product/:productID/:userID', (req, res) => {
    // res.send(`User ID: ${req.params.productID}`);
    // let query = url.parse(request.url, true).query
    console.log("ProductID: ",req.params.productID)
    console.log("UserID: ",req.params.userID)
    if(req.params.productID)
    {
        var tempProductArray = productArray.filter((product) =>{
            if(product.id == req.params.productID)
                return true
            else
                return false
        })
    }
    else
        var tempProductArray = productArray
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.write(JSON.stringify(tempProductArray))
    res.end()
});

app.get('/user/:userId', (req, res) => {
    res.send();
});

// app.get('/user/:userID', (req, res)=>{
//     res.send("Success!")
// })

app.listen(PORT, () => 
{
    console.log(`Server is listening at http://localhost:${PORT}`)
})

/*
CRUD
C - Create
R - Retrive
U - Update
D - Delete

/user/12 - 
    Add     - POST
    Retrive - GET
    Update  - PATCH/PUT
    Delete  - DELETE
*/

let userList = []

// app.route('/user')
//     .get((req, res) => {
//         res.writeHead(200, {'Content-Type': 'application/json'})
//         res.write(JSON.stringify({
//             status: true,
//             message: "User fetched successfully!",
//             data: userList
//         }))
//         res.end()
//         // res.send('Get User')
//     })
//     .post((req, res) => {
//         console.log("Params:", req.body)
//         console.log("Params:", req.query)//=> URL Params
//         // console.log("Params:", req.body.a)
//         let obj = {
//             id: userList.length + 1,
//             name: "Adtya",
//             address: "Indore"
//         }
//         userList.push(obj)
//         res.writeHead(200, {'Content-Type': 'application/json'})
//         res.write(JSON.stringify({
//             status: true,
//             message: "User created successfully",
//         }))
//         res.end()
//         // res.send('Create User')
//     })
//     .put((req, res) => {
//         res.send('Update User')
//     })
//     .delete((req, res) => {
//         res.send('Delete User')
//     });

// 1. Middleware to parse incoming JSON payloads (application/json)
app.use(express.json());
// 2. Middleware to parse URL-encoded form data (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

app.get('/user', (req, res) => {
    res.writeHead(200, {'Content-Type': 'application/json'})
    res.write(JSON.stringify({
        status: true,
        message: "User fetched successfully!",
        data: userList
    }))
    res.end()
})

app.post('/user', (req, res) => {
    console.log("Body Params:", req.body)
    if(req.body.name && req.body.address)
    {
        let obj = {
            id: userList.length + 1,
            name: req.body.name,
            address: req.body.address
        }
        userList.push(obj)
        res.writeHead(200, {'Content-Type': 'application/json'})
        res.write(JSON.stringify({
            status: true,
            message: "User created successfully",
        }))
    }
    else
    {
        res.writeHead(500, {'Content-Type': 'application/json'})
        res.write(JSON.stringify({
            status: false,
            message: "Name and Address are necessary to create a User Profile!",
        }))
    }
    res.end()
})

app.put('/user/:userID', (req, res)=>{
    if(req.params.userID)
    {
        if(req.body.name && req.body.address)
        {//Best case
            let userObj = userList.filter((user) => user.id == req.params.userID)
            if(userObj[0])
            {
                console.log("userObj: ", userObj[0])
                userObj[0].name = req.body.name
                userObj[0].address = req.body.address
                res.writeHead(200, {'Content-Type': 'application/json'})
                res.write(JSON.stringify({
                    status: true,
                    message: "User updated successfully",
                }))
            }
            else
            {
                res.writeHead(404, {'Content-Type': 'application/json'})
                res.write(JSON.stringify({
                    status: false,
                    message: "User not found!",
                }))
            }
            res.end()
        }
    }
})

/*
{
    "id": 1,        => Unique key 
    "name": "Adtya",    => Data
    "address": "Indore" => Data
}
*/