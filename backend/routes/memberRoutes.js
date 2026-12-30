
const express = require('express');
const router = express.Router();

const {
    getAllMembers,
    getMemberById,
    addMember,
    updateMember,
    deleteMember
} = require('../controllers/memberController');

// GET all members
router.get('/', getAllMembers);

// GET member by ID
router.get('/:id', getMemberById);

// ADD member
router.post('/', addMember);

// UPDATE member
router.put('/:id', updateMember);

// DELETE member
router.delete('/:id', deleteMember);

module.exports = router;
