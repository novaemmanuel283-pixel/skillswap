const User = require('../models/user');

// @desc Get logged-in user's own profile
const getMe = async (req, res) => {
  res.json(req.user);
};

// @desc Update logged-in user's profile
const updateProfile = async (req, res) => {
  try {
    console.log('BODY:', req.body);
    console.log('FILE:', req.file);

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = req.body.name || user.name;
    user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;

    if (req.body.skillsToTeach) {
      user.skillsToTeach = req.body.skillsToTeach;
    }
    if (req.body.skillsToLearn) {
      user.skillsToLearn = req.body.skillsToLearn;
    }

    if (req.file) {
      user.profilePicture = req.file.path;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      bio: updatedUser.bio,
      skillsToTeach: updatedUser.skillsToTeach,
      skillsToLearn: updatedUser.skillsToLearn,
      profilePicture: updatedUser.profilePicture,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Get any user's public profile by ID
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      '-password -verificationToken -verificationTokenExpires -resetPasswordToken -resetPasswordExpires'
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Search/filter users by skill
const searchUsers = async (req, res) => {
  try {
    const { skill, role } = req.query;
    const filter = {};

    if (skill) {
      filter.skillsToTeach = { $regex: skill, $options: 'i' };
    }
    if (role) {
      filter.role = role;
    }

    const users = await User.find(filter).select(
      '-password -verificationToken -verificationTokenExpires -resetPasswordToken -resetPasswordExpires'
    );

    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Get recommended matches for logged-in user
const getMatches = async (req, res) => {
  try {
    const currentUser = req.user;

    const potentialMatches = await User.find({
      _id: { $ne: currentUser._id },
      skillsToTeach: { $in: currentUser.skillsToLearn },
    }).select(
      '-password -verificationToken -verificationTokenExpires -resetPasswordToken -resetPasswordExpires'
    );

    const scoredMatches = potentialMatches.map((user) => {
      const overlap = user.skillsToTeach.filter((skill) =>
        currentUser.skillsToLearn.includes(skill)
      );
      return {
        user,
        matchScore: overlap.length,
        matchingSkills: overlap,
      };
    });

    scoredMatches.sort((a, b) => b.matchScore - a.matchScore);

    res.json(scoredMatches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMe,
  updateProfile,
  getUserProfile,
  searchUsers,
  getMatches,
};