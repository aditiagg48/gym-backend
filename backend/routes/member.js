const express = require('express');
const router = express.Router();
const Member = require('../models/member');

const bcrypt =
require('bcrypt');

const Admin =
require('../models/admin');


router.post('/admin/login',
  async(req, res) => {
  
    try {
  
      const admin =
        await Admin.findOne({
          email:
          req.body.email
        });
  
      if (!admin) {
        return res.status(400)
        .json({
          message:
          'Admin not found'
        });
      }
  
      const isMatch =
        await bcrypt.compare(
          req.body.password,
          admin.password
        );
  
      if (!isMatch) {
        return res.status(400)
        .json({
          message:
          'Wrong password'
        });
      }
  
      res.json({
        message:
        'Login successful'
      });
  
    } catch(error) {
  
      res.status(500).json({
        message:
        error.message
      });
    }
  });



router.post('/admin/add',
async(req, res) => {

  try {

    const hashedPassword =
      await bcrypt.hash(
        req.body.password,
        10
      );

    const admin =
      new Admin({
        email:
          req.body.email,

        password:
          hashedPassword
      });

    await admin.save();

    res.json({
      message:
      'Admin created'
    });

  } catch(error) {

    res.status(500).json({
      message:
      error.message
    });
  }
});



router.post('/add', async (req, res) => {
  try {
    console.log(req.body);
    const member =
      new Member(req.body);

    await member.save();

    res.json({
      message:
        'Member saved successfully'
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
});
router.get('/get', async(req, res) => {
  console.log('GET route hit');
  try {
     const members = await Member.find();
     console.log(members);

     res.json(members);
  } 
  catch(error) {
    console.log(error);
     res.status(500).json({
        message: error.message
     });
  }
});

router.post(
  '/admin/change-password',
  
  async(req, res) => {
  
    try {
  
      const {
        email,
        oldPassword,
        newPassword
      } = req.body;
  
      const admin =
        await Admin.findOne({
          email
        });
  
      if (!admin) {
        return res.status(404)
        .json({
          message:
          'Admin not found'
        });
      }
  
      const isMatch =
        await bcrypt.compare(
          oldPassword,
          admin.password
        );
  
      if (!isMatch) {
        return res.status(400)
        .json({
          message:
          'Old password incorrect'
        });
      }
  
      const hashedPassword =
        await bcrypt.hash(
          newPassword,
          10
        );
  
      admin.password =
        hashedPassword;
  
      await admin.save();
  
      res.json({
        message:
        'Password changed successfully'
      });
  
    } catch(error) {
  
      console.log(error);
  
      res.status(500)
      .json({
        message:
        error.message
      });
    }
  });

  router.delete(
    '/delete/:id',
  
    async(req, res) => {
  
      try {
  
        const member =
          await Member.findByIdAndDelete(
            req.params.id
          );
  
        if (!member) {
          return res.status(404)
          .json({
            message:
            'Member not found'
          });
        }
  
        res.json({
          message:
          'Member deleted successfully'
        });
  
      } catch(error) {
  
        console.log(error);
  
        res.status(500)
        .json({
          message:
          error.message
        });
      }
  });

module.exports = router;