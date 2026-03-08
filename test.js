const http = require('http');

const request = (method, path, body = null) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    data: data ? JSON.parse(data) : null
                });
            });
        });

        req.on('error', (e) => reject(e));

        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
};

async function runTests() {
    try {
        console.log("1. GET /books (empty)");
        let res = await request('GET', '/books');
        console.log(res.statusCode, res.data);

        console.log("\n2. POST /books (valid)");
        res = await request('POST', '/books', {
            judul: "Harry Potter",
            penulis: "J.K. Rowling",
            genre: "Fiction",
            tahunTerbit: 1997,
            stok: 10
        });
        console.log(res.statusCode, res.data);
        const bookId = res.data.data.id;

        console.log("\n3. POST /books (invalid genre)");
        res = await request('POST', '/books', {
            judul: "Invalid",
            penulis: "Unknown",
            genre: "Comedy",
            tahunTerbit: 2020,
            stok: 5
        });
        console.log(res.statusCode, res.data);

        console.log("\n4. POST /books (missing attr)");
        res = await request('POST', '/books', {
            judul: "Missing",
            penulis: "Unknown",
            genre: "Fiction",
            tahunTerbit: 2020
        });
        console.log(res.statusCode, res.data);

        console.log("\n5. PUT /books/:id (valid)");
        res = await request('PUT', `/books/${bookId}`, {
            judul: "Harry Potter Updated",
            penulis: "J.K. Rowling",
            genre: "Fiction",
            tahunTerbit: 1997,
            stok: 8
        });
        console.log(res.statusCode, res.data);

        console.log("\n6. DELETE /books/:id (valid)");
        res = await request('DELETE', `/books/${bookId}`);
        console.log(res.statusCode, res.data);

        console.log("\n7. DELETE /books/:id (not found)");
        res = await request('DELETE', `/books/not-found`);
        console.log(res.statusCode, res.data);

        console.log("\n8. GET invalid route");
        res = await request('GET', `/invalidroute`);
        console.log(res.statusCode, res.data);

    } catch (err) {
        console.error(err);
    }
}

runTests();
