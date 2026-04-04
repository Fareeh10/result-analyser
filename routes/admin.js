const express = require('express');
const router = express.Router();

router.get('/adminpage', (req, res) => {
    // const { password } = req.query;
    // if (password === process.env.ADMIN_PASSWORD) {
    //     res.render('adminPage');
    // } else {
    //     res.status(401).send('Unauthorized');
    // }

    res.render('adminPage');
});

module.exports = router;