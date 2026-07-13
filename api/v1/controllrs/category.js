// מייבא את חיבור MySQL מהקובץ mysqldb.js
const categoryModel = require('../modoels/category');

module.exports = {

    getAll: async (req, res) => {
        try {
            // find() בלי פרמטרים מחזיר את כל המסמכים בקולקציה
            const data = await categoryModel.find();
            // מדפיס לקונסולה את שם הקולקציה וכמה מוצרים נמצאו
            console.log('collection:', categoryModel.collection.name, 'count:', data.length);
            // שולח תשובה עם סטטוס 200 (הצלחה) ואת הנתונים בפורמט JSON
            return res.status(200).json(data);
        }
        catch (err) {
            // אם משהו השתבש - שולח סטטוס 500 (שגיאת שרת) עם פרטי השגיאה
            res.status(500).json(err);
        }
    },
    // GET /category/:cid - מחזיר קטגוריה אחת לפי cid
    getById: async (req, res) => {
           try {
               // req.params.pid מכיל את המספר שבא אחרי /product/ בURL
               // לדוגמה: GET /product/42 → pid = "42"
               const cid = req.params.cid;
               // find עם תנאי - מחפש מסמכים שבהם השדה pid שווה לערך שקיבלנו
               const data = await categoryModel.find({ cid });
   
               return res.status(200).json(data);
           }
           catch (err) {
               res.status(500).json(err);
           }
       },
    // DELETE /category/:cid - מוחק קטגוריה לפי cid
     delete: async (req, res) => {
        try {
            const cid = req.params.cid;

            // deleteOne מוחק את המסמך הראשון שמתאים לתנאי
            const data = await categoryModel.deleteOne({  cid });

            // מחזיר אישור המחיקה (כמה מסמכים נמחקו)
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },
    // PUT /category/:cid - מעדכן קטגוריה, בונה שאילתה דינמית לפי ה-body
     update: async (req, res) => {
            try {
                const cid = req.params.cid;
                // findOneAndUpdate: מוצא לפי תנאי, מעדכן עם req.body, ומחזיר את המסמך החדש
                const data = await categoryModel.findOneAndUpdate({  cid })
    
                return res.status(200).json(data);
            }
            catch (err) {
                res.status(500).json(err);
            }
        },
    // POST /category - מוסיף קטגוריה חדשה, בונה שאילתת INSERT דינמית
    add: async (req, res) => {
          try {
              // יוצר instance חדש של ה-model עם הנתונים שהגיעו ב-body
              const category = new categoryModel(req.body);
  
              // save() שומר את המסמך ב-MongoDB
              const data = await category.save();
  
              // 201 = Created (נוצר בהצלחה) - שונה מ-200 שזה רק "הצלחה"
              return res.status(201).json(data);
          }
          catch (err) {
              res.status(500).json(err);
          }
      }
};
