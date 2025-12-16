var express = require("express");
var fs = require("fs");
var bodyParser = require("body-parser");
var app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); 
app.get('/', function (req, res) {
  res.send("Hey, it's my first Express application!");
});
app.get('/about', function (req, res) {
  res.send("This is a basic Express application.");
});
app.get('/users/:userId/books/:bookId', function (req, res) {
  res.send(req.params);
});
app.get('/GetStudents', function (req, res) {
  fs.readFile(__dirname + "/Student.json", 'utf8', function (err, data) {
    if (err) return res.status(500).send("Error reading file");
    res.json({
      status: true,
      Status_Code: 200,
      "requested at": new Date().toLocaleString(),
      requrl: req.url,
      requestMethod: req.method,
      studentdata: JSON.parse(data)
    });
  });
});

app.get('/GetStudentid/:id', (req, res) => {
  fs.readFile(__dirname + "/Student.json", 'utf8', function (err, data) {
    if (err) return res.status(500).send("Error reading file");
    var students = JSON.parse(data);
    var student = students["Student" + req.params.id];

    if (student) {
      res.json(student);
    } else {
      res.json({
        status: false,
        message: "Student not found",
        requestedAt: new Date().toLocaleString(),
        requrl: req.url
      });
    }
  });
});
app.get('/studentinfo', function (req, res) {
  res.sendFile('StudentInfo.html', { root: __dirname });
});
app.post('/submit-data', function (req, res) {
  const name = `${req.body.firstName} ${req.body.lastName}`;
  const age = req.body.myAge;
  const gender = req.body.gender;
  const qualifications = Array.isArray(req.body.Qual)
    ? req.body.Qual.join(', ')
    : req.body.Qual;

  console.log("Received form data:", req.body);
  res.json({
    status: true,
    message: "Form details received successfully",
    data: {
      Name: name,
      Age: age,
      Gender: gender,
      Qualifications: qualifications
    }
  });
});


app.listen(5000, function () {
  console.log("Server is running on port 5000");
});
