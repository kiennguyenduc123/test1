const Course = require('../../../be/models/course');
const cloudinary = require('../cloudinary');

const uploadToCloudinary = (fileBuffer, folder, publicId) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'image',
        folder: folder,
        public_id: publicId,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

const createCourse = async (req, res) => {
    const {title} = req.body;

    try {
        if(!title || !req.file) {
            return res.status(400).json({message: "Title and image are required."});
        }
        
        console.log("File buffer size:", req.file.buffer.length);


       const uploadResult = await uploadToCloudinary(
            req.file.buffer,
            'courses',
            `${title}-${Date.now()}`
        );


        const newCourse = new Course({
            title,
            imageSrc: uploadResult.secure_url,
        });

        await newCourse.save();
        res.status(201).json({
            message: "Course created successfully",
            course: {
                id: newCourse._id,
                title: newCourse.title,
                imageSrc: newCourse.imageSrc,
                createdAt: newCourse.createdAt,
                updatedAt: newCourse.updatedAt,
            }
        })

    }catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal server error" });
    }
}

const getAllCourses = async (req, res) => {
    try {
        const course = await Course.find();
        res.status(200).json({courses: course});
    }catch (error) {
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

module.exports = {
    createCourse,
    getAllCourses,
};