let mongoose = require('mongoose');

// what each assignment document looks like
let assignmentModel = mongoose.Schema({
    course: String,
    title: String,
    dueDate: String,
    status: String,
    notes: String
},
{
    collection:"assignments"
});
module.exports=mongoose.model('Assignment',assignmentModel);
