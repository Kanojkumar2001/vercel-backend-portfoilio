const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    technologies: [String],
    link: String,
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    jobTitle: String,
    company: String,
    location: String,
    employmentType: String,
    startDate: String,
    endDate: String,
    isCurrent: Boolean,
    description: String,
    technologies: [String],
    achievements: String,
  },
  { _id: false }
);

const certificateSchema = new mongoose.Schema(
  {
    title: String,
    issuer: String,
    date: String,
    description: String,
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    tenth: {
      school: String,
      year: String,
      percentage: String,
    },
    twelfth: {
      school: String,
      year: String,
      percentage: String,
    },
    btech: {
      college: String,
      branch: String,
      year: String,
      cgpa: String,
    },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, index: true },
    name: String,
    email: String,
    phone: String,
    bio: String,
    profilePic: String,
    skills: [String],
    education: educationSchema,
    projects: [projectSchema],
    experiences: [experienceSchema],
    certificates: [certificateSchema],
    social: {
      github: String,
      linkedin: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Profile || mongoose.model('Profile', profileSchema);


