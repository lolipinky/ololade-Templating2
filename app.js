const express = require("express");
const path = require('path');
const app = express();
const users = require('./data/users.json');


app.set('view engine', 'ejs')

app.use(express.static('public'));



// const users = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/users.json'), 'utf-8'));


app.get('/', (req,res) => {
    res.render('index', {
        title: 'Home Page',
        message: 'Chat et Chat🗨️'
    })
})

app.get("/profile", (req, res) => {
    res.render("about", {
        profile: users[0]
    });
});



app.get("/friends", (req, res) => {
    res.render("friends", {
        searchFriends: {
            friend1: users[1].name,
            friend1Img: users[1].image,
            friend2: users[2].name,
            friend2Img: users[2].image,
            friend3: users[3].name,
            friend3Img: users[3].image,
            friend4: users[4].name,
            friend4Img: users[4].image,
            friend5: users[5].name,
            friend5Img: users[5].image
        }
    });
});

app.get("/friendprofile", (req, res) => {
    const friends = users.slice(1); 
    res.render("friendprofile", { friends });
});


app.get("/profile/:id", (req, res) => {
    const id = parseInt(req.params.id);

    // prevent invalid ids
    if (isNaN(id) || id < 0 || id >= users.length) {
        return res.status(404).send("Profile not found");
    }

    res.render("friendprofile", {
        profile: users[id]
    });
});




app.listen(3000, () =>{
    console.log('app is listening on port 3000')
})