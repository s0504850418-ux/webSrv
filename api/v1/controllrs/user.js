// מייבא את ה-model של user מ-Mongoose (MongoDB)
const userModel = require('../modoels/user');

// bcrypt - ספרייה להצפנת סיסמאות. לעולם לא שומרים סיסמה כטקסט רגיל ב-DB
const bcrypt = require('bcrypt');

// jsonwebtoken - ספרייה ליצירת ובדיקת JWT tokens לאוטנטיקציה
const jwt = require('jsonwebtoken');

module.exports = {

    // GET /user - מחזיר את כל המשתמשים מ-MongoDB
    getAll: async (req, res) => {
        try {
            // find() בלי פרמטרים = תחזיר הכל
            const data = await userModel.find();
            console.log('collection:', userModel.collection.name, 'count:', data.length);
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },
    // GET /user/:uid - מחזיר משתמש לפי uid
    getById: async (req, res) => {
        try {
            // שולף את ה-uid מהURL
            const uid = req.params.uid;

            // מחפש ב-MongoDB משתמש שה-uid שלו מתאים
            const data = await userModel.find({ uid });
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },
    // DELETE /user/:uid - מוחק משתמש (מוגן ב-JWT)
    delete: async (req, res) => {
        try {
            const uid = req.params.uid;

            // מוחק מסמך אחד שמתאים ל-uid
            const data = await userModel.deleteOne({ uid });
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },
    // PUT /user/:uid - מעדכן משתמש (מוגן ב-JWT)
    update: async (req, res) => {
        const uid = req.params.uid;
        const data = req.body;
        if (data.pass != undefined) {
            const hashpass = await bcrypt.hash(data.pass, 10);
            const updateuser = await userModel.updateOne({ uid }, { data });
            return res.status(200).json(updateuser);
        }
    },
    // POST /user - מוסיף משתמש חדש (מוגן ב-JWT)
    // add: async (req, res) => {
    //     try {
    //         const arrUsers = await userModel.find({ email: req.body.email });
    //         if (arrUsers.length == 0) {
    //             req.body.pass = bcrypt.hashSync(req.body.pass, 10);
    //             const data = await userModel.insertOne(req.body);
    //             return res.status(201).json(data);
    //         }
    //         else {
    //             return res.status(200).json({ msg: 'User Already Exist' });
    //         }
    //     }
    //     catch (err) {
    //         res.status(500).json(err);
    //     }
    // },

    add: async (req, res) => {// פונקציה שמטפלת בבקשת POST ליצירת משתמש חדש
        const data = req.body;
        const arrUsers = await userModel.find({ email: req.body.email });
        if (arrUsers.length > 0) {
            return res.status(200).json({ msg: 'User Already Exist' });
        }
        const hashpass = await bcrypt.hash(data.pass, 10);
        data.pass = hashpass;
        let newuser = await userModel.insertOne(data)
        return res.status(201).json(newuser);
    },

    // login: async (req, res) => {
    //     try {
    //         const data = await userModel.findOne({ email: req.body.email });// מחפש משתמש לפי אימייל

    //         if (data == null) {// אם לא נמצא משתמש כזה, מחזיר סטטוס false
    //             return res.status(200).json({ status: false, error: null, data: [] });// מחזיר סטטוס 200 כדי לא לחשוף מידע על קיום המשתמש
    //         }
    //         bcrypt.compare(req.body.pass, data.pass, (err, same) => {// משווה בין הסיסמה שהתקבלה מהלקוח לבין הסיסמה המוצפנת ב-DB
    //             if (same == true) {// אם הסיסמאות תואמות, מחזיר סטטוס true ומייצר JWT token
    //                 const token = jwt.sign(//
    //                     { uid: data.uid, email: data.email }, process.env.PRIVATE_KEY, { expiresIn: '1h' });
    //                 return res.status(200).json({ status: true, error: null, data: data, token });
    //             }
    //             else {
    //                 return res.status(200).json({ status: false, error: null, data: [] });
    //             }
    //         });
    //     }
    //     catch (err) {
    //         res.status(500).json(err);
    //     }
    // }
    login: async (req, res) => {// פונקציה שמטפלת בבקשת POST ל-login

        const data = req.body;// לוקח את הנתונים מהבקשה (email ו-pass)
        let users = await userModel.find({ email: data.email });// מחפש משתמש לפי האימייל שהתקבל בבקשה
        if (users.length == 0) {// אם לא נמצא משתמש כזה, מחזיר הודעה מתאימה
            return res.status(200).json({ msg: 'User Not Found' });
        }
        let user = users[0];//
        let status = await bcrypt.compare(data.pass, user.pass);// משווה בין הסיסמה שהתקבלה מהלקוח לבין הסיסמה המוצפנת ב-DB
        if (status == false) {
            return res.status(200).json({ msg: 'User Not Found' });
        }
        const token = jwt.sign({uid: user.uid, email: user.email}, process.env.PRIVATE_KEY, { expiresIn: '1h' });
        return res.status(200).json({ status: true, error: null, data: data, token });

    }









}
