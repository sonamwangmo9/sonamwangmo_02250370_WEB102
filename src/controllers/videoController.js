const prisma = require('../lib/prisma');

exports.createVideo = async (req, res) => {
  const { title, url } = req.body;

  const video = await prisma.video.create({
    data: {
      title,
      url,
      userId: req.user.id
    }
  });

  res.json(video);
};