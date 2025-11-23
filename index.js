const http = require("http")
const { read_file, write_file } = require("./file-manager/file-manager")
const uuid = require("uuid")
const options = { "content-type": "application/json", "Accses-Control-Allow-Origin": "*" }
const app = http.createServer((req, res) => {
    const reqID = req.url.split("/")[req.url.split("/").length - 1]
    //get
    if (req.method === "GET" && req.url === "/get_all_products") {
        try {
            const fileData = read_file("product.json")
            res.writeHead(200, options)
            res.end(JSON.stringify(fileData))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    // animal
    if (req.method === "GET" && req.url === `/animal.json/${reqID}`) {
        try {
            const fileData = read_file("product.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "Product not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    if (req.method === "POST" && req.url === "/add_animal") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("animal.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("animal.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new animal"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    // animal

    // car
     if (req.method === "GET" && req.url === `/car.json/${reqID}`) {
        try {
            const fileData = read_file("car.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "car not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
     if (req.method === "POST" && req.url === "/add_car") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("car.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("car.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new car"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
  //car

  //country
    if (req.method === "GET" && req.url === `/country.json/${reqID}`) {
        try {
            const fileData = read_file("country.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "country not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
     if (req.method === "POST" && req.url === "/add_country") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("country.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("country.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new country"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    //country

    //fruit
    if (req.method === "GET" && req.url === `/fruit.json/${reqID}`) {
        try {
            const fileData = read_file("fruit.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "fruit not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
     if (req.method === "POST" && req.url === "/add_fruit") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("fruit.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("fruit.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new fruit"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }

    //jobs
if (req.method === "GET" && req.url === `/jobs.json/${reqID}`) {
        try {
            const fileData = read_file("jobs.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "jobs not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
     if (req.method === "POST" && req.url === "/add_jobs") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("jobs.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("jobs.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new jobs"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
//jobs

//cities
if (req.method === "GET" && req.url === `/cities.json/${reqID}`) {
        try {
            const fileData = read_file("cities.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "cities not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
     if (req.method === "POST" && req.url === "/add_cities") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("cities.json")

                fileData.push({
                    id: uuid.v4(),
                    ...data
                })

                write_file("cities.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new cities"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    //cities

    //getOne
    if (req.method === "GET" && req.url === `/get_one_product/${reqID}`) {
        try {
            const fileData = read_file("product.json")

            const foundedProduct = fileData.find((product) => product.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "Product not found"
                }))
            }


            res.writeHead(200, options)
            res.end(JSON.stringify(foundedProduct))
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }
    // post
    if (req.method === "POST" && req.url === "/add_product") {
        try {
            req.on("data", (a) => {
                const data = JSON.parse(a)
                const { title, price, desc } = data
                const fileData = read_file("product.json")

                fileData.push({
                    id: uuid.v4(),
                    title,
                    price,
                    desc
                })

                write_file("product.json", fileData)
                res.writeHead(201, options)
                res.end(JSON.stringify({
                    message: "Added new product"
                }))
            })
        } catch (error) {
            res.writeHead(500, options)
            res.end(JSON.stringify({
                message: error.message
            }))
        }
    }

    //put
    if (req.method === "PUT" && req.url === `/update_product/${reqID}`) {
        req.on(`data`, (chunk) => {
            const data = JSON.parse(chunk)
            const { title, price, desc } = data
            const fileData = read_file("product.json")
            const foundedProduct = fileData.find((item) => item.id === reqID)
            if (!foundedProduct) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    message: "Product not found"
                }))
            }
            fileData.forEach((item) => {
                if (item.id === reqID) {
                    item.title = title ? title : item.title
                    item.title = price ? price : item.price
                    item.title = desc ? desc : item.desc
                }
            })
            write_file("product.json", fileData)
            res.writeHead(200, options)
            res.end(JSON.stringify({
                message: "Updated product"
            }))
        })
    }

    //delete
    if (req.method === "DELETE" && req.url === `/delete_product/` + req) {
        const fileData = read_file("product.json")

        const foundedProduct = fileData.find((a) => a.id === reqID)
        if (!foundedProduct) {
            res.writeHead(404, options)
            res.end(JSON.stringify({
                message: "Product not found"
            }))
        }
        fileData.forEach((b, index) => {
            if (b.id === reqID) {
                fileData.splice(index, 1)
            }
        })
        write_file("product.json", fileData)
        res.writeHead(200, options)
        res.end(JSON.stringify({
            message: "Deleted product"
        }))
    }
})

app.listen(5000, () => {
    console.log("Server is running");
})