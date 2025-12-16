const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';


mongoose.connect(MONGO_URI, { useUnifiedTopology: true, useNewUrlParser: true });

const db = mongoose.connection;


db.on('error', function (err) {
    console.log("Error occurred during connection: " + err);
});


db.once('connected', function () {
    console.log(`Connected to ${MONGO_URI}`);
});


const PersonSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    Gender: String,
    Salary: Number
});

const person_doc = mongoose.model('modelname', PersonSchema, 'personCollection');

// TASK 1: Add a single document

const doc1 = new person_doc({
    name: 'Jacky',
    age: 36,
    Gender: "Male",
    Salary: 3456
});

doc1.save()
    .then((doc1) => {
        console.log("Single document added:", doc1);
    })
    .catch((err) => {
        console.error(err);
    });

// TASK 2: Insert Many Documents

let manypersons = [
    { name: 'Simon', age: 42, Gender: "Male", Salary: 3456 },
    { name: 'Neesha', age: 23, Gender: "Female", Salary: 1000 },
    { name: 'Mary', age: 27, Gender: "Female", Salary: 5402 },
    { name: 'Mike', age: 40, Gender: "Male", Salary: 4519 }
];

person_doc.insertMany(manypersons)
    .then(function () {
        console.log("Multiple documents inserted");
    })
    .catch(function (error) {
        console.log(error);
    });

// TASK 3: Fetch all documents

person_doc.find({})
    .limit(5)
    .exec()
    .then(docs => {
        console.log("First 5 documents:");
        console.log(docs);
    })
    .catch(err => console.error(err));

// TASK 4: Find with filtering

let givenage = 25;

person_doc.find({ Gender: "Female", age: { $gt: givenage } })
    .exec()
    .then(docs => {
        console.log(`Female employees with age > ${givenage}:`);
        docs.forEach(function (Doc) {
            console.log(Doc.age, Doc.name);
        })
    })
    .catch(err => console.error(err));

// TASK 5: Count total documents

person_doc.countDocuments().exec()
    .then(count => {
        console.log("Total documents Count:", count);
    })
    .catch(err => console.error(err));

// TASK 6: Delete documents (age >= 25)

person_doc.deleteMany({ age: { $gte: 25 } })
    .exec()
    .then(docs => {
        console.log("Deleted documents:", docs);
    })
    .catch(function (error) {
        console.log(error);
    });

    // TASK 7: Update Female salaries to 5555s

person_doc.updateMany({ Gender: "Female" }, { Salary: 5555 })
    .exec()
    .then(docs => {
        console.log("Updated Female documents:", docs);
    })
    .catch(function (error) {
        console.log(error);
    });
