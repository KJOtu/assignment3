let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model
let Assignment = require('../models/assignment');

/* Read Operation */
// show every assignment in the database
router.get('/',async(req,res,next) => {
    try{
        const Assignmentlist = await Assignment.find();
        res.render('Assignments/list',{
            title:'Assignments',
            Assignmentlist:Assignmentlist
        })
    }
    catch(err){
        console.log(err);
        res.render('Assignments/list',{
            title:'Assignments',
            Assignmentlist:[],
            error:'Error on Server'
        })
    }
})
/* Create Operation */
// show the empty Add form
router.get('/add',async(req,res,next)=>{
    try{
        res.render('Assignments/add',{
            title:'Add Assignment'
        })
    }
    catch(err){
        console.log(err);
        next(err);
    }
})
// save the submitted form as a new assignment, then go back to the list
router.post('/add',async(req,res,next)=>{
    try{
        // req.body holds the form fields, by their name="" attributes
        let newAssignment = new Assignment({
            course:req.body.course,
            title:req.body.title,
            dueDate:req.body.dueDate,
            status:req.body.status,
            notes:req.body.notes
        });
        await newAssignment.save();
        res.redirect('/assignments');
    }
    catch(err){
        console.log(err);
        next(err);
    }
})

/* Update Operation */
// find the assignment by its _id and show it in the Edit form
router.get('/edit/:id',async(req,res,next)=>{
    try{
        // :id in the URL is the assignment's _id
        let id = req.params.id;
        const Assignmentlist = await Assignment.find({_id:id});
        res.render('Assignments/edit',{
            title:'Edit Assignment',
            assignment:Assignmentlist[0]
        })
    }
    catch(err){
        console.log(err);
        next(err);
    }
})
// save the changes to that assignment, then go back to the list
router.post('/edit/:id',async(req,res,next)=>{
    try{
        let id = req.params.id;
        // updateOne is Mongoose's version of the MongoDB update() method (https://mongoosejs.com/docs/api/model.html)
        await Assignment.updateOne({_id:id},{
            course:req.body.course,
            title:req.body.title,
            dueDate:req.body.dueDate,
            status:req.body.status,
            notes:req.body.notes
        });
        res.redirect('/assignments');
    }
    catch(err){
        console.log(err);
        next(err);
    }
})

/* Delete Operation */
// delete the assignment with this _id, then go back to the list
router.get('/delete/:id',async(req,res,next)=>{
    try{
        let id = req.params.id;
        // deleteOne is Mongoose's version of the MongoDB remove() method (https://mongoosejs.com/docs/api/model.html)
        await Assignment.deleteOne({_id:id});
        res.redirect('/assignments');
    }
    catch(err){
        console.log(err);
        next(err);
    }
})

module.exports = router;
