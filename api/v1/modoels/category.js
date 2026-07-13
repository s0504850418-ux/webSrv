// מייבא את mongoose לעבודה עם MongoDB
const mongoose=require('mongoose');

// מבטל pluralize - mongoose לא יוסיף s לשם הקולקציה אוטומטית
mongoose.pluralize(null);

// מגדיר את מבנה המסמך של משתמש
const categorySchema = mongoose.Schema({
    cid: Number,       // מזהה קטגוריה
    cname: String,     // שם קטגוריה
    cdesc: String      // תיאור קטגוריה
});

// יוצר את ה-Model על בסיס ה-schema
// שם הקולקציה ב-MongoDB יהיה 'category'
const categoryModel =  mongoose.model('category', categorySchema, 'category');

// מייצא את ה-model לשימוש ב-controller
module.exports=categoryModel;