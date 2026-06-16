const router = require('express').Router();
const multer = require('multer');
const pdfParse = require('pdf-parse');
const Policy = require('../models/Policy');
const auth = require('../middleware/authMiddleware');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', auth, upload.single('pdf'), async (req, res) => {
  const fs = require('fs');
  const buffer = fs.readFileSync(req.file.path);
  const data = await pdfParse(buffer);

  const policy = await Policy.create({
    userId:   req.user.id,
    fileName: req.file.originalname,
    rawText:  data.text,
    status:   'uploaded',
  });

  fs.unlinkSync(req.file.path);
  res.json({ message: 'PDF uploaded', policyId: policy._id });
});

router.get('/my-policies', auth, async (req, res) => {
  const policies = await Policy.find({ userId: req.user.id }).select('-rawText');
  res.json(policies);
});

module.exports = router;