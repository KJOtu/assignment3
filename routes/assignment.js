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

/* Update Operation */

/* Delete Operation */

module.exports = router;
