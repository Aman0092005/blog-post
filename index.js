import express from "express";
import axios from "axios"; // in this project no need of axios
import bodyParser from "body-parser";



const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

var oldUsers = [];





app.get("/", (req,res) => {
    res.render("index.ejs");
});




app.post("/personal", (req,res) => {
    //     oldUsers[++i] = {
    //     email: req.body.email,
    //     posts: [
    //         {
    //         postId: dhfbjsdhbfjjdk
    //         title:"The King Kong",
    //         type: "Movie",
    //         content: "The King Kong Movie is very superhit movie and it was released in many parts."
    //         }, 
    //         {title:"The King Kong",
    //         type: "Movie",
    //         content: "The King Kong Movie is very superhit movie and it was released in many parts."}
    //     ]
    // }

    if(!req.body.email)
        res.redirect("/");
    else{
    var found = false;
    var k;
    for( k = 0;k<oldUsers.length;k++)
    {
        if(oldUsers[k].email === req.body.email) 
        {
            found = true
            break;
        }
    }
    
    if(!found) // for new user
    {
        oldUsers.push({
            email: req.body.email,
            posts: []
        });

        res.render("personal.ejs",{found: false, data: req.body.email});
    }
    else{
        res.render("personal.ejs", {user: oldUsers[k], found: true, data: req.body.email});  // for user already exists
    }
    }
});




app.post("/publish", (req,res) => {
    res.render("publish.ejs", {email: req.body.email});
});




app.post("/submit", (req,res) => {
    if(req.body.email)
    {
    var post = {
            postId: req.body.title+req.body.content,                             // saving data from the user that it has new posted 
            title: req.body.title,       
            type: req.body.type,
            content: req.body.content
        }

    var i;
    for( i = 0;i<oldUsers.length;i++)
    {
        if(oldUsers[i].email === req.body.email)
        {
            oldUsers[i].posts.push(post);
            break;
        }
    }
    // console.log(req.body.email.length);
    console.log(req.body.email);
    res.render("personal.ejs", {user: oldUsers[i], found: true, data: req.body.email});
    }
    
    else
        res.redirect("/");
});




app.post("/edit", (req,res) => {     // searching that post to edit
    var i;
    var j;
    var post;
    for(i=0;i<oldUsers.length;i++)
    {
        if(oldUsers[i].email === req.body.email)
        {
            for(j=0;j<oldUsers[i].posts.length;j++)
            {
                if(oldUsers[i].posts[j].postId === req.body.postId)
                {
                    post = oldUsers[i].posts[j];
                    break;
                }
            }
            break;
        }
    }
// console.log(oldUsers[i]);
    res.render("edit.ejs", {data: post, email: req.body.email, postId: req.body.postId});
});




app.post("/updated", (req, res) => {
    var title = req.body.title;
    var type = req.body.type;
    var content = req.body.content;
    var i;
    var j;
    for(i=0;i<oldUsers.length;i++)
    {
        if(oldUsers[i].email === req.body.email)
        {
            for(j=0;j<oldUsers[i].posts.length;j++)
            {
                if(oldUsers[i].posts[j].postId === req.body.postId)
                {
                    if(title)
                        oldUsers[i].posts[j].title = title;
                    if(type)
                        oldUsers[i].posts[j].type = type;
                    if(content)
                        oldUsers[i].posts[j].content = content;
                    
                    break;
                }
            }
            break;
        }
    }
    console.log(oldUsers[i]);
    res.render("personal.ejs", {user: oldUsers[i], found: true, data: req.body.email})
});



app.get("/public", (req,res) => {
    var flag = true;
    if(oldUsers.length === 0)
        flag = false;

    res.render("public.ejs", {users: oldUsers, flag: flag, email:req.query.email});
});



app.get("/personal", (req,res) => {
    if(req.query.email)
    {
        var found = false;
    var k;
    for( k = 0;k<oldUsers.length;k++)
    {
        if(oldUsers[k].email === req.query.email) 
        {
            found = true
            break;
        }
    }
    
    if(!found) // for new user
    {
        res.render("personal.ejs",{found: false, data: req.query.email});
    }
    else{
        res.render("personal.ejs", {user: oldUsers[k], found: true, data: req.query.email});  // for user already exists
    }
    }
    else
        res.redirect("/");
});


app.get("/feedback", (req,res) => {
    res.render("feedback.ejs", {email: req.query.email});
});


app.post("/feedback", (req,res) => {
    res.render("feedback.ejs", {email: req.body.email});
});


app.post("/delete",(req,res) => {
    var i;
    var j;
    for(i=0;i<oldUsers.length;i++)
    {
        if(oldUsers[i].email === req.body.email)
        {
            for(j=0;j<oldUsers[i].posts.length;j++)
            {
                if(oldUsers[i].posts[j].postId === req.body.postId)
                {
                    oldUsers[i].posts.splice(j,1);
                    break;
                }
            }
            break;
        }
    }

    if(oldUsers[i].posts.length === 0)
        res.render("personal.ejs", {found: false, data: req.body.email});
    else
        res.render("personal.ejs", {user: oldUsers[i], found: true, data: req.body.email});

});



app.listen(port, () => {
    console.log(`Listening at Port ${port}`);
});
